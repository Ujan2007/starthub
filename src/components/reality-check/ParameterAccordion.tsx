import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Plus,
  X,
  Star,
  CheckCircle2,
  List,
  Trash2,
  Sparkles,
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
    id: "market",
    title: "Market Need",
    type: "Rating",
  },
  {
    id: "audience",
    title: "Target Audience Fit",
    type: "Rating",
  },
  {
    id: "competition",
    title: "Competitive Advantage",
    type: "Rating",
  },
  {
    id: "revenue",
    title: "Revenue Potential",
    type: "Yes / No",
  },
];

function ParameterAccordion() {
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
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      <div className="mb-12">

    <div className="eyebrow">
      REVIEW CONFIGURATION
    </div>

    <motion.h2
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .5 }}
      className="section-title mt-3"
    >
      Choose what reviewers should evaluate.
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .08 }}
      className="mt-4 max-w-md leading-7 text-zinc-500"
    >
      Configure the questions people will answer.
      Better questions produce better insights.
    </motion.p>

    <div className="section-divider mt-8"></div>

  </div>

      <div className="space-y-5">
        {/* Recommended */}

<div className="surface rounded-[28px] overflow-hidden">

  <button
    onClick={() => setRecommendedOpen(!recommendedOpen)}
    className="flex w-full items-center justify-between px-7 py-6"
  >

    <div className="text-left">

                  <div className="text-lg font-semibold">
                    Recommended Questions
                  </div>

                  <div className="mt-1 text-sm text-zinc-500">
                    Start with these core validation metrics.
                  </div>

                </div>

                <motion.div
                  animate={{
                    rotate: recommendedOpen ? 180 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                  }}
                  className="rounded-full border border-white/10 p-2"
                >

                  <ChevronDown
                    size={18}
                    className="text-zinc-400"
                  />

                </motion.div>

              </button>

              <AnimatePresence>

                {recommendedOpen && (

                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: .28,
                    }}
                    className="overflow-hidden"
                  >

                    <div className="px-7 pb-7">

                      <div className="section-divider mb-6"/>

                      <div className="space-y-3">

                        {RECOMMENDED.map((item) => {

                          const alreadyAdded =
                            selectedQuestions.some(
                              q => q.id === item.id
                            );

                          return (

                            <motion.div

                              key={item.id}

                              whileHover={{
                                y:-2
                              }}

                              className="surface-hover rounded-2xl border border-white/6 p-5"

                            >

                              <div className="flex items-center justify-between gap-5">

                                <div>

                                  <div className="font-semibold text-zinc-100">

                                    {item.title}

                                  </div>

                                  <div className="mt-2 text-sm text-zinc-500">

                                    {formatType(item.type)}

                                  </div>

                                </div>

                                <motion.button

                                  whileHover={
                                    !alreadyAdded
                                      ? { scale:1.04 }
                                      : {}
                                  }

                                  whileTap={
                                    !alreadyAdded
                                      ? { scale:.96 }
                                      : {}
                                  }

                                  disabled={alreadyAdded}

                                  onClick={() =>
                                    addRecommendedQuestion(item)
                                  }

                                  className={

                                    alreadyAdded

                                    ?

            "rounded-xl bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300"

                                    :

            "primary-button px-5 py-2 text-sm"

                                  }

                                >

                                  {alreadyAdded

                                    ? "Added"

                                    : "Add"}

                                </motion.button>

                              </div>

                            </motion.div>

                          );

                        })}

                      </div>

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

                    {/* Custom */}

            <div className="surface rounded-[28px] overflow-hidden">

              <button
                onClick={() => setCustomOpen(!customOpen)}
                className="flex w-full items-center justify-between px-7 py-6"
              >

                <div className="text-left">

                  <div className="text-lg font-semibold">
                    Custom Questions
                  </div>

                  <div className="mt-1 text-sm text-zinc-500">
                    Ask reviewers exactly what you want to know.
                  </div>

                </div>

                <motion.div
                  animate={{
                    rotate: customOpen ? 180 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                  }}
                  className="rounded-full border border-white/10 p-2"
                >
                  <ChevronDown
                    size={18}
                    className="text-zinc-400"
                  />
                </motion.div>

              </button>

              <AnimatePresence>

                {customOpen && (

                  <motion.div
                    initial={{
                      height:0,
                      opacity:0,
                    }}
                    animate={{
                      height:"auto",
                      opacity:1,
                    }}
                    exit={{
                      height:0,
                      opacity:0,
                    }}
                    transition={{
                      duration:.28,
                    }}
                    className="overflow-hidden"
                  >

                    <div className="px-7 pb-7">

                      <div className="section-divider mb-6"/>

                      {customQuestions.length === 0 ? (

                        <div className="rounded-[22px] border border-dashed border-white/10 bg-white/[0.02] p-10 text-center">

                          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04]">

                            <Plus
                              size={22}
                              className="text-zinc-400"
                            />

                          </div>

                          <h3 className="text-lg font-semibold">
                            No custom questions yet
                          </h3>

                          <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-zinc-500">

                            Add questions that target your biggest uncertainties.

                          </p>

                          <motion.button

                            whileHover={{
                              y:-2
                            }}

                            whileTap={{
                              scale:.97
                            }}

                            onClick={() => setShowModal(true)}

                            className="primary-button mt-8 px-6 py-3"

                          >

                            Add Question

                          </motion.button>

                        </div>

                      ) : (

                        <>

                          <div className="space-y-3">

                            {customQuestions.map((q)=>{

                              const alreadyAdded =
                                selectedQuestions.some(
                                  x=>x.id===q.id
                                );

                              return(

                                <motion.div

                                  key={q.id}

                                  whileHover={{
                                    y:-2
                                  }}

                                  className="surface-hover rounded-2xl border border-white/6 p-5"

                                >

                                  <div className="flex justify-between gap-5">

                                    <div>

                                      <div className="font-semibold">

                                        {q.question}

                                      </div>

                                      <div className="mt-2 text-sm text-zinc-500">

                                        {formatType(q.type)}

                                      </div>

                                    </div>

                                    <div className="flex gap-2">

                                      <button

                                        disabled={alreadyAdded}

                                        onClick={() => addToReview(q)}

                                        className={

                                          alreadyAdded

                                          ?

            "rounded-xl bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300"

                                          :

            "primary-button px-4 py-2 text-sm"

                                        }

                                      >

                                        {alreadyAdded

                                          ? "Added"

                                          : "Add"}

                                      </button>

                                      <button

                                        onClick={()=>{
                                          setCustomQuestions(prev=>
                                            prev.filter(
                                              item=>item.id!==q.id
                                            )
                                          );

                                          removeFromReview(q.id);

                                        }}

                                        className="rounded-xl border border-white/10 px-3 text-zinc-500 transition hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400"

                                      >

                                        <Trash2 size={16}/>

                                      </button>

                                    </div>

                                  </div>

                                </motion.div>

                              );

                            })}

                          </div>

                          <button

                            onClick={() =>
                              setShowModal(true)
                            }

                            className="secondary-button mt-6 w-full py-3"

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

        <div className="surface rounded-[28px] overflow-hidden">

          <div className="px-7 py-6">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05]">

                <ClipboardList
                  size={20}
                  className="text-zinc-300"
                />

              </div>

              <div>

                <h3 className="text-lg font-semibold">
                  Review Checklist
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                  These are the questions reviewers will answer.
                </p>

              </div>

            </div>

            <div className="section-divider my-6"/>

            {selectedQuestions.length === 0 ? (

              <div className="rounded-[20px] border border-dashed border-white/10 bg-white/[0.02] py-12 text-center">

                <ClipboardList
                  size={28}
                  className="mx-auto mb-4 text-zinc-600"
                />

                <div className="text-lg font-semibold">
                  Nothing selected yet
                </div>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-zinc-500">
                  Add recommended or custom questions and they'll appear here.
                </p>

              </div>

            ) : (

              <div className="space-y-3">

                {selectedQuestions.map((q)=>(
                  <motion.div

                    key={q.id}

                    layout

                    whileHover={{
                      y:-2
                    }}

                    className="surface-hover flex items-center justify-between rounded-2xl border border-white/6 p-5"

                  >

                    <div>

                      <div className="font-semibold text-zinc-100">

                        {q.question}

                      </div>

                      <div className="mt-2 text-sm text-zinc-500">

                        {formatType(q.type)}

                      </div>

                    </div>

                    <motion.button

                      whileHover={{
                        scale:1.08
                      }}

                      whileTap={{
                        scale:.94
                      }}

                      onClick={() =>
                        removeFromReview(q.id)
                      }

                      className="rounded-xl border border-red-500/10 p-3 text-zinc-500 transition hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400"

                    >

                      <Trash2 size={17}/>

                    </motion.button>

                  </motion.div>
                ))}

              </div>

            )}

          </div>

        </div>
      </div>

      <AnimatePresence>
  {showModal && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xl p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => {
        resetForm();
        setShowModal(false);
      }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: 20,
          scale: 0.96,
        }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 24,
        }}
        className="surface w-full max-w-2xl rounded-[34px] p-9"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="eyebrow">
              NEW QUESTION
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Create a custom review question
            </h2>

            <p className="mt-3 max-w-md leading-7 text-zinc-500">
              Ask reviewers something unique that isn't already covered.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowModal(false);
            }}
            className="rounded-xl border border-white/10 p-3 transition hover:bg-white/[0.05]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="section-divider my-8" />

        <label className="mb-3 block text-sm font-semibold">
          Question
        </label>

        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Would you pay for this today?"
          className="input-modern surface w-full px-5 py-4"
        />

        <div className="mt-8">
          <label className="mb-4 block text-sm font-semibold">
            Response Type
          </label>

          <div className="grid grid-cols-3 gap-4">
            {[
              {
                id: "rating",
                label: "Rating",
                icon: <Star size={20} />,
              },
              {
                id: "yesno",
                label: "Yes / No",
                icon: <CheckCircle2 size={20} />,
              },
              {
                id: "mcq",
                label: "Multiple Choice",
                icon: <List size={20} />,
              },
            ].map((type) => (
              <motion.button
                key={type.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  setQuestionType(
                    type.id as
                      | "rating"
                      | "yesno"
                      | "mcq"
                  );

                  if (type.id !== "mcq") {
                    setMcqOptions(["", ""]);
                  }
                }}
                className={`rounded-[20px] p-6 transition-all ${
                  questionType === type.id
                    ? "bg-white text-black shadow-soft"
                    : "surface hover:border-white/10"
                }`}
              >
                <div className="flex justify-center">
                  {type.icon}
                </div>

                <div className="mt-4 font-semibold">
                  {type.label}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
                {questionType === "mcq" && (
          <div className="mt-8">
            <label className="mb-3 block text-sm font-semibold">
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
                  className="input-modern surface w-full px-5 py-4"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setMcqOptions((prev) => [...prev, ""])
              }
              className="mt-4 text-sm font-semibold text-zinc-300 transition hover:text-white"
            >
              + Add another option
            </button>
          </div>
        )}

        <div className="section-divider my-8" />

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={() => {
              resetForm();
              setShowModal(false);
            }}
            className="secondary-button px-6 py-3"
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
                ? { y: -2 }
                : {}
            }
            whileTap={
              !(
                !question.trim() ||
                (questionType === "mcq" &&
                  mcqOptions.filter((o) => o.trim()).length < 2)
              )
                ? { scale: 0.98 }
                : {}
            }
            disabled={
              !question.trim() ||
              (questionType === "mcq" &&
                mcqOptions.filter((o) => o.trim()).length < 2)
            }
            onClick={handleAddQuestion}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              !question.trim() ||
              (questionType === "mcq" &&
                mcqOptions.filter((o) => o.trim()).length < 2)
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : "primary-button"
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

export default ParameterAccordion;
