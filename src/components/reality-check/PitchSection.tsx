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
  }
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

function PitchSection({
  selectedMode,
  setSelectedMode,
}: PitchSectionProps) {
  const [title, setTitle] = useState("");
  const [pitch, setPitch] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [currentStage, setCurrentStage] = useState("Idea Stage");

  const charsLeft = MAX_CHARS - pitch.length;

  return (
    <motion.div
      id="submit-idea"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      <div className="rounded-3xl border border-slate-200 bg-white shadow-soft p-6 sm:p-10">
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
          Submit your idea
        </h2>
        <p className="text-slate-500 mt-1 mb-8">
          The more context you give, the sharper the feedback.
        </p>

        <div className="space-y-6">

    {/* Startup Title */}

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Startup Title
      </label>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Videocalling for monkeys"
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 transition-all"
      />
    </div>

    {/* Problem Being Solved */}

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Problem Being Solved
      </label>

      <textarea
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        rows={3}
        placeholder="e.g. monkeys can't see their long distance friends"
        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 transition-all"
      />
    </div>

    {/* Your Solution / Idea */}

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Your Solution / Idea
      </label>

      <textarea
        value={solution}
        maxLength={MAX_CHARS}
        onChange={(e) => setSolution(e.target.value)}
        rows={6}
        placeholder="Explain your solution and how it works..."
        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 transition-all"
      />

      <div className="flex justify-end mt-2">
        <span className="text-xs text-slate-400">
          {MAX_CHARS - solution.length} characters left
        </span>
      </div>
    </div>

    {/* Target Audience */}

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Target Audience
      </label>

      <input
        type="text"
        value={targetAudience}
        onChange={(e) => setTargetAudience(e.target.value)}
        placeholder="e.g. First-time founders, college students..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 transition-all"
      />
    </div>

    {/* Current Stage */}

    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        Current Stage
      </label>

      <select
        value={currentStage}
        onChange={(e) => setCurrentStage(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 transition-all"
      >
        <option>Idea Stage</option>
        <option>Validation Stage</option>
        <option>Building</option>
        <option>Scaling</option>
      </select>
    </div>

  </div>

          <div>
            <br></br>
            <label className="block text-sm font-medium text-slate-700 mb-3">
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
}                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`text-left rounded-2xl border p-4 transition-all ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white shadow-soft"
                        : "border-slate-200 bg-slate-50/50 text-slate-900 hover:border-slate-300"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={active ? "text-white" : "text-slate-500"}
                    />
                    <div className="mt-2 font-medium text-sm">
                      {mode.title}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        active ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {mode.description}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
          <br></br>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white font-medium py-3.5 hover:bg-slate-800 transition-colors shadow-soft"
          >
            Submit for Review
            <Send size={16} />
          </motion.button>
        </div>
      </motion.div>
  );
}

export default PitchSection;
