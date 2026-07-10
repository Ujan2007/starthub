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
    transition={{ duration: 0.6 }}
    className="w-full"
  >
    <h2 className="text-2xl font-semibold text-slate-900">
      Devil's Advocate Parameters
    </h2>
    <br></br>



    <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
      <div className="flex items-start gap-3">

        <ShieldAlert
          size={20}
          className="text-amber-600 mt-0.5"
        />

        <div>
          

          <div className="font-medium text-amber-900">
            Expect brutal honesty 
          </div>

          <p className="text-sm text-amber-700 mt-1">
            Reviewers should focus on finding flaws,
            risks and assumptions rather than giving
            encouragement.
          </p>

        </div>

      </div>
    </div>
    






    <div className="space-y-5">

      {/* Recommended */}

      <div className="rounded-3xl border border-slate-200 bg-white shadow-soft overflow-hidden">

        <button
          onClick={() => setRecommendedOpen(!recommendedOpen)}
          className="w-full flex items-center justify-between px-6 py-5 hover:bg-slate-50 transition-colors"
        >
          <span className="font-semibold text-slate-900">
            Recommended Questions
          </span>

          <motion.div
            animate={{
              rotate: recommendedOpen ? 180 : 0,
            }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </button>

        <AnimatePresence>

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
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >

              <div className="px-6 pb-5 space-y-3">

                {RECOMMENDED.map((item) => {

                  const alreadyAdded =
                    selectedQuestions.some(
                      (q) => q.id === item.id
                    );

                  return (

                    <div
                      key={item.id}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 transition ${
                        alreadyAdded
                          ? "border-green-200 bg-green-50/60"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >

                      <div>

                        <div className="font-medium text-slate-800">
                          {item.title}
                        </div>

                        <div className="text-xs text-slate-500 mt-1">
                          {formatType(item.type)}
                        </div>

                      </div>

                      <button
                        type="button"
                        disabled={alreadyAdded}
                        onClick={() =>
                          addRecommendedQuestion(item)
                        }
                        className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                          alreadyAdded
                            ? "bg-green-100 text-green-700 cursor-default"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                      >
                        {alreadyAdded ? "Added" : "Add"}
                      </button>

                    </div>

                  );

                })}

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </div>

{/* Custom */}

<div className="rounded-3xl border border-slate-200 bg-white shadow-soft overflow-hidden">

  <button
    onClick={() => setCustomOpen(!customOpen)}
    className="w-full flex items-center justify-between px-6 py-5 hover:bg-slate-50 transition-colors"
  >
    <span className="font-semibold text-slate-900">
      Custom Questions
    </span>

    <motion.div
      animate={{
        rotate: customOpen ? 180 : 0,
      }}
    >
      <ChevronDown size={18} />
    </motion.div>
  </button>

  <AnimatePresence>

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
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >

        <div className="p-6">

          {customQuestions.length === 0 ? (

            <div className="rounded-xl border-2 border-dashed border-slate-200 p-6 text-center">

              <p className="text-sm text-slate-500 mb-5">
                No custom questions yet.
              </p>

              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
              >
                <Plus size={16} />
                Add Custom Question
              </button>

            </div>

          ) : (

            <>

              <div className="space-y-3 mb-5">

                {customQuestions.map((q) => {

                  const alreadyAdded =
                    selectedQuestions.some(
                      (x) => x.id === q.id
                    );

                  return (

                    <div
                      key={q.id}
                      className={`rounded-xl border px-4 py-3 transition ${
                        alreadyAdded
                          ? "border-green-200 bg-green-50/60"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >

                      <div className="flex items-start justify-between">

                        <div>

                          <div className="font-medium text-slate-800">
                            {q.question}
                          </div>

                          <div className="text-xs text-slate-500 mt-1">
                            {formatType(q.type)}
                          </div>

                        </div>

                        <div className="flex items-center gap-2">

                      <button
                        onClick={() => addToReview(q)}
                        disabled={alreadyAdded}
                        className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                          alreadyAdded
                            ? "bg-green-100 text-green-700 cursor-default"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                      >
                        {alreadyAdded ? "Added" : "Add"}
                      </button>

                      <button
                        onClick={() => {
                          setCustomQuestions((prev) =>
                            prev.filter((item) => item.id !== q.id)
                          );

                          removeFromReview(q.id);
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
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
                className="w-full rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium hover:bg-slate-50 transition"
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

<div className="rounded-3xl border border-slate-200 bg-white shadow-soft overflow-hidden">

  <div className="px-6 py-5 border-b border-slate-100">

    <h3 className="font-semibold text-slate-900">
      Devil's Advocate Checklist
    </h3>

    <p className="text-sm text-slate-500 mt-1">
      These are the questions reviewers will use to challenge your idea.
    </p>

  </div>

  <div className="p-6">

    {selectedQuestions.length === 0 ? (

      <div className="text-center text-sm text-slate-500 py-6">
        No questions selected yet.
      </div>

    ) : (

      <div className="space-y-3">

        {selectedQuestions.map((q) => (

          <div
            key={q.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
          >

            <div>

              <div className="font-medium text-slate-800">
                {q.question}
              </div>

              <div className="text-xs text-slate-500 mt-1">
                {formatType(q.type)}
              </div>

            </div>

            <button
              onClick={() => removeFromReview(q.id)}
              className="rounded-lg p-2 text-red-600 hover:bg-red-50 transition"
            >
              <Trash2 size={16} />
            </button>

          </div>

        ))}

      </div>

    )}

  </div>

</div>
        <AnimatePresence>
  {showModal && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => {
        resetForm();
        setShowModal(false);
      }}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl bg-white shadow-2xl p-7"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">
            Add Custom Question
          </h3>

          <button
            onClick={() => {
              resetForm();
              setShowModal(false);
            }}
          >
            <X size={20} />
          </button>
        </div>

        <label className="block text-sm font-medium mb-2">
          Question
        </label>

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="How scalable is this idea?"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />

        <label className="block text-sm font-medium mb-3">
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
    <button
      key={type.id}
      type="button"
      onClick={() => {
        setQuestionType(type.id as "rating" | "yesno" | "mcq");

        if (type.id !== "mcq") {
          setMcqOptions(["", ""]);
        }
      }}
      className={`rounded-2xl border p-4 transition-all duration-200 ${
        questionType === type.id
          ? "border-slate-900 bg-slate-900 text-white shadow-md"
          : "border-slate-200 hover:border-slate-400 hover:bg-slate-50"
      }`}
    >
      <div className="flex justify-center mb-2">
        {type.icon}
      </div>

      <div className="text-sm font-medium">
        {type.label}
      </div>
    </button>
  ))}
</div>

{questionType === "mcq" && (
  <div className="mb-6">
    <label className="block text-sm font-medium mb-3">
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
          className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
      ))}
    </div>

    <button
      type="button"
      onClick={() =>
        setMcqOptions((prev) => [...prev, ""])
      }
      className="mt-3 text-sm font-medium text-slate-600 hover:text-slate-900"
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
    className="rounded-xl border border-slate-200 px-4 py-2 hover:bg-slate-50 transition"
  >
    Cancel
  </button>

  <button
    type="button"
    disabled={
      !question.trim() ||
      (questionType === "mcq" &&
        mcqOptions.filter((o) => o.trim()).length < 2)
    }
    onClick={handleAddQuestion}
    className={`rounded-xl px-4 py-2 text-white transition ${
      !question.trim() ||
      (questionType === "mcq" &&
        mcqOptions.filter((o) => o.trim()).length < 2)
        ? "bg-slate-300 cursor-not-allowed"
        : "bg-slate-900 hover:bg-slate-800"
    }`}
  >
    Add Question
  </button>
</div>

      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </motion.div>
  );
}

export default DevilsadvocateAccordian;