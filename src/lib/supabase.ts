import { createClient } from "@supabase/supabase-js";
import { reviewIdeas as fallbackIdeas, type ReviewIdea } from "../data/reviewIdeas";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface SupabaseIdeaRecord {
  id: string;
  title: string;
  problem: string;
  solution: string;
  target_audience: string;
  current_stage: string;
  review_mode: string;
  tagline?: string | null;
  founder_questions?: string[] | null;
  created_at?: string;
  user_id?: string | null;
  member_id?: number | null;
}

export interface CreateIdeaInput {
  title: string;
  problem: string;
  solution: string;
  targetAudience: string;
  currentStage: string;
  reviewMode: string;
  founderQuestions?: string[];
  userId?: string;
  memberId?: number;
}

export interface CreateReviewInput {
  ideaId: string;
  answers: Record<string, string>;
  userId?: string;
  memberId?: number;
}

export interface UserProfile {
  id: string;
  email: string | null;
  member_id: number;
}

const STORAGE_KEY = "reality-check-ideas";
const REVIEWS_STORAGE_KEY = "reality-check-reviews";
const SELF_REVIEW_STORAGE_KEY = "reality-check-self-submitted-ideas";

const readLocalIdeas = (): ReviewIdea[] => {
  if (typeof window === "undefined") return fallbackIdeas;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return fallbackIdeas;

    const parsed = JSON.parse(stored) as ReviewIdea[];
    return parsed.length ? parsed : fallbackIdeas;
  } catch {
    return fallbackIdeas;
  }
};

const writeLocalIdeas = (ideas: ReviewIdea[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
};

export const getSelfSubmittedIdeaIds = (): string[] => {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(SELF_REVIEW_STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const rememberSelfSubmittedIdea = (ideaId: string) => {
  if (typeof window === "undefined") return;

  const nextIds = Array.from(
    new Set([String(ideaId), ...getSelfSubmittedIdeaIds()])
  );

  window.localStorage.setItem(SELF_REVIEW_STORAGE_KEY, JSON.stringify(nextIds));
};

export const isIdeaSelfSubmitted = (ideaId?: string | null) => {
  if (!ideaId) return false;
  return getSelfSubmittedIdeaIds().includes(String(ideaId));
};

const toReviewIdea = (record: SupabaseIdeaRecord): ReviewIdea => ({
  id: record.id,
  title: record.title,
  tagline: record.tagline ?? "Submitted via Reality Check",
  reviewMode: record.review_mode,
  problem: record.problem,
  solution: record.solution,
  targetAudience: record.target_audience,
  currentStage: record.current_stage,
  founderQuestions: record.founder_questions ?? [],
  userId: record.user_id ?? null,
  memberId: record.member_id ?? null,
});

export async function getCurrentUser() {
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.warn("No authenticated user:", error.message);
    return null;
  }

  return user;
}

export async function ensureUserProfile(user: { id: string; email?: string | null } | null) {
  if (!supabase || !user) {
    return null;
  }

  const { data: existingProfile, error: existingError } = await supabase
    .from("profiles")
    .select("id, email, member_id")
    .eq("id", user.id)
    .maybeSingle();

  if (existingError && existingError.code !== "PGRST116") {
    throw existingError;
  }

  if (existingProfile) {
    return existingProfile as UserProfile;
  }

  const { data, error } = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      email: user.email ?? null,
    })
    .select("id, email, member_id")
    .single();

  if (error) {
    throw error;
  }

  return data as UserProfile;
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  const currentUser = await getCurrentUser();
  return ensureUserProfile(currentUser);
}

export async function signInWithOtp(
  email: string,
  options?: { shouldCreateUser?: boolean }
) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo:
        typeof window !== "undefined" ? window.location.origin : undefined,
      shouldCreateUser: options?.shouldCreateUser ?? true,
    },
  });

  if (error) {
    throw error;
  }
}

export async function signInWithGoogle() {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo:
        typeof window !== "undefined" ? window.location.origin : undefined,
    },
  });

  if (error) {
    throw error;
  }

  // signInWithOAuth returns a URL that the browser must be redirected to.
  // If the Google provider is not enabled in the Supabase dashboard, the
  // API returns a 400 "Unsupported provider: provider is not enabled" error
  // which is thrown above. Once the provider is enabled, data.url will be
  // set and we redirect the user to complete the OAuth flow.
  if (data?.url && typeof window !== "undefined") {
    window.location.assign(data.url);
  } else if (!data?.url) {
    throw new Error("Google sign-in redirect URL was not returned.");
  }
}

export async function signOutUser() {
  if (!supabase) {
    return;
  }

  await supabase.auth.signOut();
}

export function subscribeToAuthChanges(callback: (user: { id: string; email?: string | null } | null) => void) {
  if (!supabase) {
    return () => undefined;
  }

  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null);
  });

  return () => subscription.unsubscribe();
}

export async function getIdeas(): Promise<ReviewIdea[]> {
  if (!supabase) {
    return readLocalIdeas();
  }

  const { data, error } = await supabase
    .from("ideas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load ideas from Supabase:", error);
    return readLocalIdeas();
  }

  return (data ?? []).map(toReviewIdea);
}

export async function getIdeaById(id: string): Promise<ReviewIdea | null> {
  const fallbackIdea = readLocalIdeas().find((idea) => String(idea.id) === id) ?? null;

  if (!supabase || !id || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return fallbackIdea;
  }

  const { data, error } = await supabase
    .from("ideas")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116" || error.code === "22P02") {
      return fallbackIdea;
    }

    console.error("Failed to load idea from Supabase:", error);
    return fallbackIdea;
  }

  return data ? toReviewIdea(data as SupabaseIdeaRecord) : fallbackIdea;
}

export async function createIdea(input: CreateIdeaInput): Promise<ReviewIdea> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    throw new Error("Please sign in to submit an idea.");
  }

  const profile = await ensureUserProfile(currentUser);

  const ideaPayload = {
    title: input.title.trim(),
    problem: input.problem.trim(),
    solution: input.solution.trim(),
    target_audience: input.targetAudience.trim(),
    current_stage: input.currentStage.trim(),
    review_mode: input.reviewMode.trim(),
    tagline: `${input.reviewMode.trim()} feedback request`,
    founder_questions: input.founderQuestions ?? [],
    user_id: input.userId ?? currentUser?.id ?? null,
    member_id: input.memberId ?? profile?.member_id ?? null,
  };

  if (!supabase) {
    const nextIdea: ReviewIdea = {
      id: `local-${Date.now()}`,
      title: ideaPayload.title,
      tagline: ideaPayload.tagline,
      reviewMode: ideaPayload.review_mode,
      problem: ideaPayload.problem,
      solution: ideaPayload.solution,
      targetAudience: ideaPayload.target_audience,
      currentStage: ideaPayload.current_stage,
      founderQuestions: ideaPayload.founder_questions,
    };

    const existing = readLocalIdeas();
    writeLocalIdeas([nextIdea, ...existing]);
    rememberSelfSubmittedIdea(nextIdea.id);
    return nextIdea;
  }

  const { data, error } = await supabase
    .from("ideas")
    .insert(ideaPayload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  rememberSelfSubmittedIdea((data as SupabaseIdeaRecord).id);
  return toReviewIdea(data as SupabaseIdeaRecord);
}

const readLocalReviews = (): CreateReviewInput[] => {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored) as CreateReviewInput[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeLocalReviews = (reviews: CreateReviewInput[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
};

export async function createReview(input: CreateReviewInput): Promise<void> {
  if (!supabase) {
    writeLocalReviews([...readLocalReviews(), input]);
    return;
  }

  const currentUser = await getCurrentUser();
  const profile = currentUser ? await ensureUserProfile(currentUser) : null;

  const { error } = await supabase.from("reviews").insert({
    idea_id: input.ideaId,
    answers: input.answers,
    user_id: input.userId ?? currentUser?.id ?? null,
    member_id: input.memberId ?? profile?.member_id ?? null,
  });

  if (error) {
    throw error;
  }
}
