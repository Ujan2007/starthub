import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  { name: "Dashboard", path: "/" },
  { name: "AI Validation", path: "/ai-validation" },
  { name: "Reality Check", path: "/" },
  { name: "About", path: "/about" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav className="gradient-border relative w-full max-w-5xl rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-md shadow-soft px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center glow-violet-sm">
            <span className="text-white text-sm font-bold">R</span>
          </div>

          <span className="font-semibold text-zinc-50 tracking-tight">
            Reality Check
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-violet-300"
                    : "text-zinc-400 hover:text-zinc-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Sign In */}
        <div className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-500 hover:to-indigo-500 transition-colors glow-violet-sm hover:glow-violet"
          >
            Sign In
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-zinc-300"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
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

          <button className="mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium hover:from-violet-500 hover:to-indigo-500 transition-colors">
            Sign In
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}

export default Navbar;
