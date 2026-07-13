import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import {
  ChevronDown,
  Plus,
  X,
  Star,
  CheckCircle2,
  List,
  Trash2,
  ClipboardList,
} from "lucide-react";

interface Question {
  id: string;
  title: string;
  type: "Rating" | "Yes / No" | "MCQ";
}

interface CustomQuestion {
  id: string;
  question: string;
  type: "rating" | "yesno" | "mcq";
  options?: string[];
}

const RECOMMENDED: Question[] = [
  {
    id: "failure",
    title: "Likelihood of Failure",
    type: "Rating",
  },
  {
    id: "moat",
    title: "Defensibility Against Competitors",
    type: "Rating",
  },
  {
    id: "copy",
    title: "Ease of Being Copied",
    type: "Rating",
  },
  {
    id: "invest",
    title: "Would You Personally Invest?",
    type: "Yes / No",
  },
  {
    id: "demand",
    title: "Is there enough demand for this idea?",
    type: "Yes / No",
  },
];
function DevilsadvocateAccordian() {
  const [recommendedOpen, setRecommendedOpen] = useState(true);
  const [customOpen, setCustomOpen] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const [question, setQuestion] = useState("");

  const [questionType, setQuestionType] = useState<
    "rating" | "yesno" | "mcq"
  >("rating");

  const [mcqOptions, setMcqOptions] = useState(["", ""]);

  const [customQuestions, setCustomQuestions] = useState<
    CustomQuestion[]
  >([]);

  const [selectedQuestions, setSelectedQuestions] = useState<
    CustomQuestion[]
  >([]);

  const resetForm = () => {
    setQuestion("");
    setQuestionType("rating");
    setMcqOptions(["", ""]);
  };

  const formatType = (
    type: CustomQuestion["type"] | Question["type"]
  ) => {
    switch (type) {
      case "rating":
      case "Rating":
        return "⭐ Rating";

      case "yesno":
      case "Yes / No":
        return "✅ Yes / No";

      case "mcq":
      case "MCQ":
        return "📋 Multiple Choice";

      default:
        return "";
    }
  };

  const addToReview = (question: CustomQuestion) => {
    if (
      selectedQuestions.some((q) => q.id === question.id)
    )
      return;

    setSelectedQuestions((prev) => [...prev, question]);
  };

  const removeFromReview = (id: string) => {
    setSelectedQuestions((prev) =>
      prev.filter((q) => q.id !== id)
    );
  };

  const addRecommendedQuestion = (question: Question) => {
    if (
      selectedQuestions.some((q) => q.id === question.id)
    )
      return;

    setSelectedQuestions((prev) => [
      ...prev,
      {
        id: question.id,
        question: question.title,
        type:
          question.type === "Rating"
            ? "rating"
            : question.type === "Yes / No"
            ? "yesno"
            : "mcq",
      },
    ]);
  };

  const handleAddQuestion = () => {
    if (!question.trim()) return;

    const newQuestion: CustomQuestion = {
      id: crypto.randomUUID(),
      question: question.trim(),
      type: questionType,
      options:
        questionType === "mcq"
          ? mcqOptions.filter(Boolean)
          : undefined,
    };

    setCustomQuestions((prev) => [
      ...prev,
      newQuestion,
    ]);

    // automatically add to review
    setSelectedQuestions((prev) => [
      ...prev,
      newQuestion,
    ]);

    resetForm();
    setShowModal(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      <h2 className="text-2xl sm:text-3xl font-semibold gradient-text tracking-tight">
        Devil's Advocate Parameters
      </h2>

      <div className="mt-6 mb-8 rounded-2xl border border-amber-400/20 bg-amber-500/10 px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
            <ShieldAlert size={18} className="text-amber-400" />
          </div>

          <div>
            <div className="font-medium text-amber-200">
              Expect brutal honesty
            </div>

            <p className="text-sm text-amber-300/80 mt-1 leading-relaxed">
              Reviewers should focus on finding flaws, risks and assumptions
              rather than giving encouragement.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {/* Recommended */}
        <div className="gradient-border relative rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur-sm shadow-soft overflow-hidden">
          <button
            onClick={() => setRecommendedOpen(!recommendedOpen)}
            className="w-full flex items-center justify-between px-6 py-5 hover:bg-white/[0.04] transition-colors"
          >
            <span className="font-semibold text-zinc-50">
              Recommended Questions
            </span>

            <motion.div
              animate={{
                rotate: recommendedOpen ? 180 : 0,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ChevronDown size={18} className="text-violet-400" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {recommendedOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-5 space-y-2.5">
                  {RECOMMENDED.map((item) => {
                    const alreadyAdded = selectedQuestions.some(
                      (q) => q.id === item.id
                    );

                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-colors duration-200 ${
                          alreadyAdded
                            ? "border-emerald-400/30 bg-emerald-500/10"
                            : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div>
                          <div className="font-medium text-sm text-zinc-100">
                            {item.title}
                          </div>
                          <div className="text-xs text-zinc-500 mt-1">
                            {formatType(item.type)}
                          </div>
                        </div>

                        <motion.button
                          whileHover={!alreadyAdded ? { scale: 1.05 } : {}}
                          whileTap={!alreadyAdded ? { scale: 0.95 } : {}}
                          type="button"
                          disabled={alreadyAdded}
                          onClick={() => addRecommendedQuestion(item)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                            alreadyAdded
                              ? "bg-emerald-500/15 text-emerald-300 cursor-default"
                              : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500"
                          }`}
                        >
                          {alreadyAdded ? "Added" : "Add"}
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Custom */}
        <div className="gradient-border relative rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur-sm shadow-soft overflow-hidden">
          <button
            onClick={() => setCustomOpen(!customOpen)}
            className="w-full flex items-center justify-between px-6 py-5 hover:bg-white/[0.04] transition-colors"
          >
            <span className="font-semibold text-zinc-50">
              Custom Questions
            </span>

            <motion.div
              animate={{
                rotate: customOpen ? 180 : 0,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ChevronDown size={18} className="text-violet-400" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {customOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="p-6">
                  {customQuestions.length === 0 ? (
                    <div className="rounded-xl border-2 border-dashed border-white/10 p-6 text-center">
                      <p className="text-sm text-zinc-500 mb-5">
                        No custom questions yet.
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setShowModal(true)}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white glow-violet-sm hover:glow-violet transition-shadow"
                      >
                        <Plus size={16} />
                        Add Custom Question
                      </motion.button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2.5 mb-5">
                        {customQuestions.map((q) => {
                          const alreadyAdded = selectedQuestions.some(
                            (x) => x.id === q.id
                          );

                          return (
                            <div
                              key={q.id}
                              className={`rounded-xl border px-4 py-3 transition-colors duration-200 ${
                                alreadyAdded
                                  ? "border-emerald-400/30 bg-emerald-500/10"
                                  : "border-white/10 bg-white/[0.03]"
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div>
                                  <div className="font-medium text-sm text-zinc-100">
                                    {q.question}
                                  </div>
                                  <div className="text-xs text-zinc-500 mt-1">
                                    {formatType(q.type)}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => addToReview(q)}
                                    disabled={alreadyAdded}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                                      alreadyAdded
                                        ? "bg-emerald-500/15 text-emerald-300 cursor-default"
                                        : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500"
                                    }`}
                                  >
                                    {alreadyAdded ? "Added" : "Add"}
                                  </button>

                                  <button
                                    onClick={() => {
                                      setCustomQuestions((prev) =>
                                        prev.filter(
                                          (item) => item.id !== q.id
                                        )
                                      );

                                      removeFromReview(q.id);
                                    }}
                                    className="rounded-lg p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                    title="Delete question"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => setShowModal(true)}
                        className="w-full rounded-xl border border-dashed border-white/15 py-3 text-sm font-medium text-zinc-400 hover:bg-white/[0.03] hover:border-violet-400/30 hover:text-violet-300 transition-colors"
                      >
                        + Add Another Question
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Review Checklist */}
        <div className="gradient-border relative rounded-3xl border border-white/10 bg-zinc-900/60 backdrop-blur-sm shadow-soft overflow-hidden">
          <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15">
              <ClipboardList size={16} className="text-violet-300" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-50">
                Devil's Advocate Checklist
              </h3>
              <p className="text-sm text-zinc-500 mt-0.5">
                These are the questions reviewers will use to challenge your
                idea.
              </p>
            </div>
          </div>

          <div className="p-6">
            {selectedQuestions.length === 0 ? (
              <div className="text-center text-sm text-zinc-500 py-6">
                No questions selected yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {selectedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <div>
                      <div className="font-medium text-sm text-zinc-100">
                        {q.question}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1">
                        {formatType(q.type)}
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromReview(q.id)}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              resetForm();
              setShowModal(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ type: "spring", stiffness: 350, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="gradient-border relative w-full max-w-lg rounded-3xl bg-zinc-900 shadow-2xl p-7"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-zinc-50 tracking-tight">
                  Add Custom Question
                </h3>

                <button
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                  className="rounded-lg p-1.5 text-zinc-500 hover:text-zinc-100 hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Question
              </label>

              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="How scalable is this idea?"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 mb-6 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-400/40 transition-all"
              />

              <label className="block text-sm font-medium text-zinc-300 mb-3">
                Response Type
              </label>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  {
                    id: "rating",
                    label: "Rating",
                    icon: <Star size={18} />,
                  },
                  {
                    id: "yesno",
                    label: "Yes / No",
                    icon: <CheckCircle2 size={18} />,
                  },
                  {
                    id: "mcq",
                    label: "MCQ",
                    icon: <List size={18} />,
                  },
                ].map((type) => (
                  <motion.button
                    key={type.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    type="button"
                    onClick={() => {
                      setQuestionType(
                        type.id as "rating" | "yesno" | "mcq"
                      );

                      if (type.id !== "mcq") {
                        setMcqOptions(["", ""]);
                      }
                    }}
                    className={`rounded-2xl border p-4 transition-colors duration-200 ${
                      questionType === type.id
                        ? "border-violet-400/50 bg-gradient-to-br from-violet-600 to-indigo-600 text-white glow-violet-sm"
                        : "border-white/10 text-zinc-300 hover:border-violet-400/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex justify-center mb-2">
                      {type.icon}
                    </div>
                    <div className="text-sm font-medium">{type.label}</div>
                  </motion.button>
                ))}
              </div>

              {questionType === "mcq" && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-zinc-300 mb-3">
                    Options
                  </label>

                  <div className="space-y-3">
                    {mcqOptions.map((option, index) => (
                      <input
                        key={index}
                        value={option}
                        onChange={(e) => {
                          const updated = [...mcqOptions];
                          updated[index] = e.target.value;
                          setMcqOptions(updated);
                        }}
                        placeholder={`Option ${index + 1}`}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-400/40 transition-all"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setMcqOptions((prev) => [...prev, ""])
                    }
                    className="mt-3 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors"
                  >
                    + Add another option
                  </button>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] transition-colors"
                >
                  Cancel
                </button>

                <motion.button
                  whileHover={
                    !(
                      !question.trim() ||
                      (questionType === "mcq" &&
                        mcqOptions.filter((o) => o.trim()).length < 2)
                    )
                      ? { scale: 1.03 }
                      : {}
                  }
                  whileTap={
                    !(
                      !question.trim() ||
                      (questionType === "mcq" &&
                        mcqOptions.filter((o) => o.trim()).length < 2)
                    )
                      ? { scale: 0.97 }
                      : {}
                  }
                  type="button"
                  disabled={
                    !question.trim() ||
                    (questionType === "mcq" &&
                      mcqOptions.filter((o) => o.trim()).length < 2)
                  }
                  onClick={handleAddQuestion}
                  className={`rounded-xl px-4 py-2 text-sm font-medium text-white transition-colors ${
                    !question.trim() ||
                    (questionType === "mcq" &&
                      mcqOptions.filter((o) => o.trim()).length < 2)
                      ? "bg-zinc-700 cursor-not-allowed"
                      : "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 glow-violet-sm"
                  }`}
                >
                  Add Question
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default DevilsadvocateAccordian;
