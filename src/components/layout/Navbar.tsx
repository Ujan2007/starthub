import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import AuthModal, { type AuthMode } from "../auth/AuthModal";
import { getCurrentUserProfile, signOutUser, subscribeToAuthChanges } from "../../lib/supabase";

const NAV_LINKS = [
  { name: "Dashboard", path: "/" },
  { name: "StartX Intel", path: "/report" },
  { name: "Reality Check", path: "/" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);
  const [memberId, setMemberId] = useState<number | null>(null);

  const openAuthModal = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  useEffect(() => {
    let isMounted = true;

    const handleOpenAuthModal = (event: Event) => {
      const customEvent = event as CustomEvent<{ mode?: AuthMode }>;
      openAuthModal(customEvent.detail?.mode ?? "signup");
    };

    window.addEventListener("open-auth-modal", handleOpenAuthModal);

    const loadProfile = async () => {
      const profile = await getCurrentUserProfile();
      if (isMounted) {
        setCurrentEmail(profile?.email ?? null);
        setMemberId(profile?.member_id ?? null);
      }
    };

    loadProfile();

    const unsubscribe = subscribeToAuthChanges(async (user) => {
      if (!isMounted) {
        return;
      }

      if (!user) {
        setCurrentEmail(null);
        setMemberId(null);
        return;
      }

      const profile = await getCurrentUserProfile();
      setCurrentEmail(profile?.email ?? user.email ?? null);
      setMemberId(profile?.member_id ?? null);
      setAuthModalOpen(false);
    });

    return () => {
      isMounted = false;
      unsubscribe();
      window.removeEventListener("open-auth-modal", handleOpenAuthModal);
    };
  }, []);

  const handleSignOut = async () => {
    await signOutUser();
    setCurrentEmail(null);
    setMemberId(null);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav className="gradient-border relative w-full max-w-5xl rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-md shadow-soft px-4 sm:px-6 py-3 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center glow-violet-sm">
            <span className="text-white text-sm font-bold">R</span>
          </div>

          <span className="font-semibold text-zinc-50 tracking-tight">StartX</span>
        </NavLink>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-violet-300" : "text-zinc-400 hover:text-zinc-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {currentEmail ? (
            <>
              <div className="text-right">
                <div className="text-xs text-zinc-500">Member #{memberId ?? "—"}</div>
                <div className="text-sm text-zinc-200">{currentEmail}</div>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/[0.08]"
              >
                <LogOut size={15} />
                Sign out
              </button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onClick={() => openAuthModal("login")}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
              >
                Log in
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                onClick={() => openAuthModal("signup")}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-500 hover:to-indigo-500 transition-colors glow-violet-sm hover:glow-violet"
              >
                Sign up
              </motion.button>
            </>
          )}
        </div>

        <button
          className="md:hidden text-zinc-300"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {authModalOpen && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthModalOpen(false)}
          onSwitchMode={setAuthMode}
        />
      )}

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="gradient-border relative absolute top-16 w-[calc(100%-2rem)] max-w-5xl rounded-2xl border border-white/10 bg-zinc-900/90 backdrop-blur-md shadow-soft p-4 md:hidden flex flex-col gap-3"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-zinc-400 hover:text-violet-300 transition-colors"
            >
              {link.name}
            </NavLink>
          ))}

          {currentEmail ? (
            <>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm text-zinc-300">
                <div className="text-xs text-zinc-500">Member #{memberId ?? "—"}</div>
                <div className="mt-1">{currentEmail}</div>
              </div>
              <button
                onClick={handleSignOut}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/[0.08]"
              >
                <LogOut size={15} />
                Sign out
              </button>
            </>
          ) : (
            <div className="mt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal("login");
                }}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
              >
                Log in
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal("signup");
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-500 hover:to-indigo-500 transition-colors"
              >
                Sign up
              </button>
            </div>
          )}
        </motion.div>
      )}
    </motion.header>
  );
}

export default Navbar;
