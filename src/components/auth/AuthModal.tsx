import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { signInWithGoogle, signInWithOtp } from "../../lib/supabase";

export type AuthMode = "login" | "signup";

interface AuthModalProps {
  mode: AuthMode;
  onClose: () => void;
  onSwitchMode: (mode: AuthMode) => void;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AuthModal({ mode, onClose, onSwitchMode }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState<"email" | "google" | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const isSignup = mode === "signup";

  const handleGoogleAuth = async () => {
    setLoading("google");
    setMessage(null);

    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Failed to sign in with Google", error);
      setMessage("We couldn't connect to Google. Please try again.");
      setLoading(null);
    }
  };

  const handleEmailAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter an email address.");
      return;
    }

    setLoading("email");
    setMessage(null);

    try {
      await signInWithOtp(email.trim(), {
        shouldCreateUser: isSignup,
      });

      setMessage(
        isSignup
          ? "Check your inbox for a link to finish creating your account."
          : "A magic link has been sent. Check your inbox to continue."
      );
      setEmail("");
    } catch (error) {
      console.error("Failed to authenticate with email", error);
      setMessage(
        isSignup
          ? "We couldn't start sign up. Please try again."
          : "We couldn't send the sign-in link. Please try again."
      );
    } finally {
      setLoading(null);
    }
  };

  const isSuccessMessage =
    message?.includes("inbox") ||
    message?.includes("Check") ||
    message?.includes("sent");

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-zinc-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="eyebrow">{isSignup ? "CREATE ACCOUNT" : "WELCOME BACK"}</div>
            <h3 className="mt-3 text-xl font-semibold text-zinc-50">
              {isSignup ? "Sign up for StartX" : "Log in to StartX"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {isSignup
                ? "Create an account with Google or email to submit ideas and join the community."
                : "Log in with Google or email to continue where you left off."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-white/10 p-2 text-zinc-400 transition-colors hover:text-white"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <motion.button
          whileHover={{ y: -1, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading !== null}
          className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <GoogleIcon />
          {loading === "google"
            ? "Connecting..."
            : isSignup
              ? "Sign up with Google"
              : "Continue with Google"}
        </motion.button>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs uppercase tracking-wider text-zinc-500">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-4">
          <label className="block text-sm font-medium text-zinc-300">Email address</label>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <Mail size={16} className="text-zinc-500" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-600"
            />
          </div>
          <motion.button
            whileHover={{ y: -1, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading !== null}
            className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading === "email"
              ? "Sending link..."
              : isSignup
                ? "Sign up with email"
                : "Log in with email"}
          </motion.button>
        </form>

        {message && (
          <div
            className={`mt-4 rounded-2xl border px-3 py-3 text-sm ${
              isSuccessMessage
                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-200"
                : "border-amber-400/20 bg-amber-500/10 text-amber-200"
            }`}
          >
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-zinc-500">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMessage(null);
              setEmail("");
              onSwitchMode(isSignup ? "login" : "signup");
            }}
            className="font-medium text-violet-300 transition-colors hover:text-violet-200"
          >
            {isSignup ? "Log in" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
