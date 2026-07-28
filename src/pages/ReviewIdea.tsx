import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { createReview, getCurrentUser, getCurrentUserProfile, getIdeaById, isIdeaSelfSubmitted, subscribeToAuthChanges } from "../lib/supabase";
import type { ReviewIdea } from "../data/reviewIdeas";

function ReviewIdea() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const answersRef = useRef<Record<string, string>>({});
  const [reviewStarted, setReviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [idea, setIdea] = useState<ReviewIdea | null>(null);
  const [currentUser, setCurrentUser] = useState<{ id: string; email?: string | null } | null>(null);
  const [currentProfile, setCurrentProfile] = useState<{ id: string; email: string | null; member_id: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const defaultReviewQuestions = [
    {
      title: "Problem Severity",
      subtitle: "Rate how big of a problem the idea solves.",
      type: "rating",
    },
    {
      title: "Are you satisfied with the solution to the problem?",
      type: "yesno",
    },
    {
      title: "Did you find this idea interesting?",
      type: "yesno",
    },
    {
      title: "Would you recommend this product to others?",
      type: "yesno",
    },
    {
      title: "If you were an investor, would you invest in this idea?",
      type: "yesno",
    },
  ];

  const isOwnIdea = Boolean(
  currentUser?.id &&
  idea?.userId &&
  currentUser.id === idea.userId
);

  const handleAnswer = (questionTitle: string, value: string) => {
    if (isOwnIdea) return;

    setAnswers((prevAnswers) => {
      const nextAnswers = {
        ...prevAnswers,
        [questionTitle]: value,
      };

      answersRef.current = nextAnswers;
      return nextAnswers;
    });
  };

  useEffect(() => {
    let isMounted = true;

    const loadAuth = async () => {
      const user = await getCurrentUser();
      const profile = user ? await getCurrentUserProfile() : null;

      if (isMounted) {
        setCurrentUser(user);
        setCurrentProfile(profile);
      }
    };

    const unsubscribe = subscribeToAuthChanges(async (user) => {
      if (!isMounted) {
        return;
      }

      setCurrentUser(user);

      if (user) {
        const profile = await getCurrentUserProfile();
        if (isMounted) {
          setCurrentProfile(profile);
        }
      } else {
        setCurrentProfile(null);
      }
    });

    const loadIdea = async () => {
      setLoading(true);
      const nextIdea = await getIdeaById(id ?? "");

      if (isMounted) {
        setIdea(nextIdea);
        setLoading(false);
      }
    };

    loadAuth();
    loadIdea();

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold">Loading review request...</h1>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold">Idea not found.</h1>
      </div>
    );
  }

  const optionalFounderQuestions = [
    "What do you like most about this idea?",
    "What is the next most important thing you think the founder should do?",
  ];

  const normalizeFounderQuestion = (question: string) => {
    if (question === "What problem do you think this solves best?") {
      return "What do you like most about this idea?";
    }

    if (
      question ===
      "What is the most important thing the founder should validate next?"
    ) {
      return "What is the next most important thing you think the founder should do?";
    }

    return question;
  };

  const isRemovedFounderQuestion = (question: string) =>
    /expect to use it first|use it first|who would you expect|attack this business model|stop this from working|real world/i.test(question);

  const formatQuestionTitle = (question: string) =>
    optionalFounderQuestions.includes(question)
      ? `${question} (optional)`
      : question;

  const displayedFounderQuestions = Array.from(
    new Set(
      [
        ...optionalFounderQuestions,
        ...idea.founderQuestions.map(normalizeFounderQuestion),
      ]
        .filter(Boolean)
        .filter((question) => !isRemovedFounderQuestion(question))
    )
  );

  const coreQuestions = [
    ...defaultReviewQuestions,
    ...displayedFounderQuestions.map((question) => ({
      title: formatQuestionTitle(question),
      type: "textarea" as const,
      subtitle: "Share your thoughts on this question.",
    })),
  ];

  const handleSubmitReview = async () => {
    if (!idea || isOwnIdea) {
      return;
    }

    setIsSubmittingReview(true);
    setSubmitMessage(null);

    try {
      await createReview({
        ideaId: idea.id,
        answers: answersRef.current,
        userId: currentUser?.id,
        memberId: currentProfile?.member_id,
      });

      setSubmitMessage("Your review was submitted successfully.");
    } catch (error) {
      console.error("Failed to submit review", error);
      setSubmitMessage("We couldn't save your review right now. Please try again.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative max-w-6xl mx-auto px-6 pt-28 pb-20"
      >

        {/* Ambient Background */}

        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

          <div className="absolute left-[-10rem] top-0 h-[30rem] w-[30rem] rounded-full bg-indigo-500/8 blur-[150px]" />

          <div className="absolute right-[-8rem] top-40 h-[24rem] w-[24rem] rounded-full bg-white/[0.03] blur-[120px]" />

        </div>

        {/* Back */}

        <button
          onClick={() => navigate("/")}
          className="secondary-button mb-10 flex items-center gap-2 px-5 py-3"
        >
          <ArrowLeft size={17} />
          Back to Community
        </button>

        {/* Hero */}

        <section className="surface rounded-[34px] p-10">

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

            <div className="flex-1">

              <div className="eyebrow">

                REVIEW REQUEST

              </div>

              <h1 className="mt-4 text-5xl font-extrabold tracking-tight">

                {idea.title}

              </h1>

              <p className="mt-5 max-w-2xl text-[17px] leading-8 text-zinc-500">

                {idea.tagline}

              </p>

            </div>

            <div>

              <span className="badge-modern">

                {idea.reviewMode}

              </span>

            </div>

          </div>

        </section>

        {/* Founder's Pitch */}

        <section className="surface mt-8 rounded-[34px] p-10">

          <div className="mb-10">

            <div className="eyebrow">

              FOUNDER'S PITCH

            </div>

            <h2 className="mt-3 text-3xl font-bold">

              Understand the idea first.

            </h2>

            <p className="mt-3 text-zinc-500">

              Read everything carefully before giving your feedback.

            </p>

          </div>

          <div className="space-y-10">

            <div>

              <h3 className="text-lg font-semibold">

                Problem

              </h3>

              <p className="mt-4 leading-8 text-zinc-400">

                {idea.problem}

              </p>

            </div>

            <div className="section-divider"/>

            <div>

              <h3 className="text-lg font-semibold">

                Solution

              </h3>

              <p className="mt-4 leading-8 text-zinc-400">

                {idea.solution}

              </p>

            </div>

            <div className="section-divider"/>

            <div>

              <h3 className="text-lg font-semibold">

                Target Audience

              </h3>

              <p className="mt-4 leading-8 text-zinc-400">

                {idea.targetAudience}

              </p>

            </div>

            <div className="section-divider"/>

            <div>

              <h3 className="text-lg font-semibold">

                Current Stage

              </h3>

              <div className="mt-4">

                <span className="badge-modern">

                  {idea.currentStage}

                </span>

              </div>

            </div>

          </div>

        </section>

              {isOwnIdea ? (
                <section className="surface mt-8 rounded-[34px] border border-amber-400/20 bg-amber-500/10 p-10">
                  <div className="eyebrow">SELF REVIEW BLOCKED</div>
                  <h2 className="mt-3 text-3xl font-bold">You cannot review your own idea.</h2>
                  <p className="mt-3 text-zinc-400">
                    This keeps the feedback loop fair and helps the community stay honest.
                  </p>
                </section>
              ) : (
                <>
                  {!reviewStarted ? (

                  <section className="surface mt-8 rounded-[34px] p-10">

                  <div className="eyebrow">

                  STEP 1

                  </div>

                  <h2 className="mt-3 text-3xl font-bold">

                   Core questions

                  </h2>

                  <p className="mt-3 text-zinc-500">

                  Before answering the Reality Check questions,
                  understand exactly what the founder is asking.

                  </p>

                  <div className="mt-10 space-y-8">

                  {coreQuestions.map((question, index) => (

                  <div
                  key={index}
                  className="surface rounded-[24px] p-6"
                  >

                  <div className="font-semibold">

                  {question.title}

                  </div>

                  {question.subtitle && (
                    <p className="mt-2 text-sm text-zinc-500">
                      {question.subtitle}
                    </p>
                  )}

                  {question.type === "rating" ? (
                    <div className="mt-5 grid grid-cols-5 gap-3">
                      {[1, 2, 3, 4, 5].map((option) => {
                        const selected = answers[question.title] === String(option);

                        return (
                          <motion.button
                            key={option}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            type="button"
                            disabled={isOwnIdea}
                            onClick={() => handleAnswer(question.title, String(option))}
                            className={`surface surface-hover rounded-[20px] p-4 text-center transition-all ${
                              selected ? "border border-white/30 bg-white/10" : ""
                            } ${isOwnIdea ? "cursor-not-allowed opacity-60" : ""}`}
                          >
                            <div className="text-lg font-bold">{option}</div>
                          </motion.button>
                        );
                      })}
                    </div>
                  ) : question.type === "yesno" ? (
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {['Yes', 'No'].map((option) => {
                        const selected = answers[question.title] === option;

                        return (
                          <motion.button
                            key={option}
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            type="button"
                            onClick={() => handleAnswer(question.title, option)}
                            className={`surface surface-hover rounded-[20px] p-4 text-center transition-all ${
                              selected ? "border border-white/30 bg-white/10" : ""
                            }`}
                          >
                            <div className="text-lg font-bold">{option}</div>
                          </motion.button>
                        );
                      })}
                    </div>
                  ) : (
                    <textarea

                    rows={4}

                    placeholder="Share your thoughts..."

                    value={answers[question.title] ?? ""}
                    onChange={(event) => handleAnswer(question.title, event.target.value)}

                    className="input-modern mt-5 w-full resize-none px-5 py-4"

                    ></textarea>
                  )}

                  </div>

                  ))}

                  </div>

                  <div className="mt-10 flex justify-end">

                  <motion.button

                  whileHover={{y:-2}}

                  whileTap={{scale:.98}}

                  onClick={()=>setReviewStarted(true)}

                  className="primary-button px-8 py-4"

                  >

                  Continue →

                  </motion.button>

                  </div>

                  </section>

                  ) : (

                  <section className="surface mt-8 rounded-[34px] p-10">

                  <div className="mb-8">

                  <div className="eyebrow">

                  STEP 2

                  </div>

                  <h2 className="mt-3 text-3xl font-bold">

                  Reality Check Review

                  </h2>

                  <p className="mt-3 text-zinc-500">

                  Question {currentQuestion+1} of {coreQuestions.length}
                  <div className="mt-2 text-sm text-zinc-600">

                    Take your time. Thoughtful feedback is more valuable than quick feedback.

                  </div>

                  </p>

                  <div className="mt-6 flex items-center gap-3">

                    {coreQuestions.map((_, index) => (

                      <div
                        key={index}
                        className={`

                          h-2

                          flex-1

                          rounded-full

                          transition-all

                          duration-500

                          ${
                            index < currentQuestion + 1
                              ? "bg-white"
                              : "bg-white/10"
                          }

                        `}
                      />

                    ))}

                  </div>

                  </div>

                  <div className="min-h-[240px]">

                  <h3 className="text-2xl font-semibold">

                  {coreQuestions[currentQuestion].title}

                  </h3>

                  {coreQuestions[currentQuestion].subtitle && (
                    <p className="mt-3 text-sm leading-7 text-zinc-500">
                      {coreQuestions[currentQuestion].subtitle}
                    </p>
                  )}

                  {coreQuestions[currentQuestion].type === "rating" ? (

            <div className="mt-8 grid grid-cols-5 gap-3">

              {[1, 2, 3, 4, 5].map((option) => {
                const selected = answers[coreQuestions[currentQuestion].title] === String(option);

                return (
                  <motion.button
                    key={option}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: .98 }}
                    onClick={() => handleAnswer(coreQuestions[currentQuestion].title, String(option))}
                    className={`surface surface-hover rounded-[24px] p-6 text-center transition-all ${
                      selected ? "border border-white/30 bg-white/10" : ""
                    }`}
                  >
                    <div className="text-xl font-bold">

                      {option}

                    </div>

                  </motion.button>
                );
              })}

            </div>

) : coreQuestions[currentQuestion].type === "yesno" ? (

            <div className="mt-8 grid grid-cols-2 gap-5">

              {["Yes", "No"].map((option) => {
                const selected = answers[coreQuestions[currentQuestion].title] === option;

                return (
                  <motion.button
                    key={option}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: .98 }}
                    onClick={() => handleAnswer(coreQuestions[currentQuestion].title, option)}
                    className={`surface surface-hover rounded-[26px] p-10 text-center transition-all ${
                      selected ? "border border-white/30 bg-white/10" : ""
                    }`}
                  >
                    <div className="text-2xl font-bold">

                      {option}

                    </div>

                  </motion.button>
                );
              })}

            </div>

          ) : (
            <textarea
              rows={5}
              value={answers[coreQuestions[currentQuestion].title] ?? ""}
              onChange={(event) => handleAnswer(coreQuestions[currentQuestion].title, event.target.value)}
              placeholder="Share your thoughts..."
              className="input-modern mt-8 w-full resize-none px-5 py-4"
            />
          )}

          </div>

          <div className="mt-12 flex items-center justify-between">

            <button

              disabled={currentQuestion===0}

              onClick={()=>
                setCurrentQuestion(prev=>prev-1)
              }

              className={`

                secondary-button

                px-6

                py-3

                ${currentQuestion===0 ? "opacity-40 cursor-not-allowed" : ""}

              `}

            >

              ← Previous

            </button>

            {currentQuestion===coreQuestions.length-1 ? (

              <motion.button

                whileHover={{ y:-2 }}

                whileTap={{ scale:.98 }}

                className="primary-button px-8 py-3"

                onClick={handleSubmitReview}
                disabled={isSubmittingReview}

                >

                {isSubmittingReview ? "Submitting..." : "Submit Review"}

                </motion.button>

            ) : (

              <motion.button

                whileHover={{ y:-2 }}

                whileTap={{ scale:.98 }}

                onClick={()=>
                  setCurrentQuestion(prev=>prev+1)
                }

                className="primary-button px-8 py-3"

              >

                Continue →

              </motion.button>

            )}

          </div>

          </section>

          )}

                  {submitMessage && (
                    <section className="surface mt-8 rounded-[34px] p-6">
                      <p className={`text-sm ${submitMessage.includes("success") ? "text-emerald-300" : "text-amber-300"}`}>
                        {submitMessage}
                      </p>
                    </section>
                  )}

                  {/* Submit */}

                  <section className="surface mt-8 rounded-[34px] p-10">

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <div className="eyebrow">

                  FINISH REVIEW

                </div>

                <h2 className="mt-3 text-3xl font-bold">

                  Your feedback can genuinely change this startup.

                </h2>

                <p className="mt-4 max-w-xl leading-7 text-zinc-500">

                  Reviews are anonymous. The founder only sees your feedback,
                  not your identity. Be brutally honest but constructive.

                </p>

              </div>

              <div className="flex flex-col items-stretch gap-4 lg:w-[320px]">

                <motion.button
                    whileHover={{
                        y:-2
                      }}
                    whileTap={{
                        scale:.98
                      }}
                      onClick={handleSubmitReview}
                      disabled={isSubmittingReview}
                      className="primary-button w-full py-4 text-base disabled:cursor-not-allowed disabled:opacity-70"

                    >

                      {isSubmittingReview ? "Submitting..." : "Submit Reality Check"}

                </motion.button>

                <p className="text-center text-sm text-zinc-600">

                  Takes less than 2 minutes.

                </p>

              </div>

            </div>

                  </section>
                </>
              )}

      </motion.div>
      );

}

export default ReviewIdea;