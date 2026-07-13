import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldAlert,
  DollarSign,
  Users,
  Layers,
  Send,
} from "lucide-react";

const MAX_CHARS = 600;

interface FeedbackMode {
  id: "general" | "stress-test";
  title: string;
  description: string;
  icon: typeof Sparkles;
}

const FEEDBACK_MODES: FeedbackMode[] = [
  {
    id: "general",
    title: "General Review",
    description: "Broad, holistic feedback on your idea.",
    icon: Sparkles,
  },
  {
    id: "stress-test",
    title: "Devil's Advocate",
    description: "Find the cracks before your users do.",
    icon: ShieldAlert,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

interface PitchSectionProps {
  selectedMode: "general" | "stress-test";
  setSelectedMode: React.Dispatch<
    React.SetStateAction<"general" | "stress-test">
  >;
}

function PitchSection({ selectedMode, setSelectedMode }: PitchSectionProps) {
  const [title, setTitle] = useState("");
  const [pitch, setPitch] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [currentStage, setCurrentStage] = useState("Idea Stage");

  const charsLeft = MAX_CHARS - pitch.length;

const fieldClass =
  "input-modern w-full px-5 py-4 text-[15px] placeholder:text-zinc-600 font-medium transition-all duration-300 focus:translate-y-[-1px]";
  return (
    <motion.div
      id="submit-idea"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
        <div className="surface rounded-[30px] p-10 sm:p-12">        
        <div className="mb-12">

          <div className="eyebrow">
            New Submission
          </div>

          <h2 className="section-title mt-3">
            Tell people what you're building.
          </h2>

          <p className="text-zinc-600 font-medium mt-4 max-w-xl leading-7">
            Better context leads to better criticism.
            Explain the problem clearly before describing your solution.
          </p>

        </div>

        <div className="space-y-6">
          {/* Startup Title */}
          <div>
            <label className="mb-3 block text-sm font-semibold tracking-wide text-zinc-200">
              Startup Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Videocalling for monkeys"
              className={`${fieldClass} surface`}
            />
          </div>

          {/* Problem Being Solved */}
          <div>
            <label className="mb-3 block text-sm font-semibold tracking-wide text-zinc-200">
              Problem Being Solved
            </label>
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              rows={3}
              placeholder="e.g. monkeys can't see their long distance friends"
              className={`${fieldClass} surface resize-none`}
            />
          </div>

          {/* Your Solution / Idea */}
          <div>
            <label className="mb-3 block text-sm font-semibold tracking-wide text-zinc-200">
              Your Solution / Idea
            </label>
            <textarea
              value={solution}
              maxLength={MAX_CHARS}
              onChange={(e) => setSolution(e.target.value)}
              rows={6}
              placeholder="Explain your solution and how it works..."
              className={`${fieldClass} surface resize-none`}
            />
            <div className="flex justify-end mt-2">
              <span className="text-xs text-zinc-600 font-medium tabular-nums">
                {MAX_CHARS - solution.length} characters left
              </span>
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <label className="mb-3 block text-sm font-semibold tracking-wide text-zinc-200">
              Target Audience
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. First-time founders, college students..."
              className={`${fieldClass} surface`}
            />
          </div>

          {/* Current Stage */}
          <div>
            <label className="mb-3 block text-sm font-semibold tracking-wide text-zinc-200">
              Current Stage
            </label>
            <select
              value={currentStage}
              onChange={(e) => setCurrentStage(e.target.value)}
              className={`${fieldClass} surface`}
            >
              <option className="bg-zinc-900">Idea Stage</option>
              <option className="bg-zinc-900">Validation Stage</option>
              <option className="bg-zinc-900">Building</option>
              <option className="bg-zinc-900">Scaling</option>
            </select>
          </div>
        </div>

        <div className="mt-10">
          <label className="block text-sm font-semibold tracking-wide text-zinc-200 mb-4">
            Choose feedback mode
          </label>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {FEEDBACK_MODES.map((mode) => {
              const Icon = mode.icon;
              const active = selectedMode === mode.id;
              return (
                <motion.button
                  key={mode.id}
                  variants={item}
                  type="button"
                  onClick={() =>
                    setSelectedMode(mode.id as "general" | "stress-test")
                  }
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className={`

                      text-left

                      rounded-[22px]

                      p-6

                      transition-all

                      duration-300

                      hover-lift

                      ${
                      active

                      ?

                      "bg-white text-black border-white shadow-soft"

                      :

                      "surface border border-white/5 hover:border-white/10"

                      }

                      `}
                >
                  <Icon
                    size={20}
                    className={active ? "text-white" : "text-violet-400"}
                  />
                  <div className="mt-4 text-base font-semibold">
                    {mode.title}
                  </div>
                  <div
                    className={`text-sm leading-6 mt-1 leading-relaxed ${
                      active ? "text-violet-100/80" : "text-zinc-600 font-medium"
                    }`}
                  >
                    {mode.description}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        <motion.button
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 350, damping: 18 }}
          className="primary-button mt-12 flex w-full items-center justify-center gap-3 py-4 text-base"
        >
          Submit for Review
          <Send size={16} />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default PitchSection;
