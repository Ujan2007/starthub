import { useNavigate, useParams } from "react-router-dom";
import { reviewIdeas } from "../data/reviewIdeas";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function ReviewIdea() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [reviewStarted, setReviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const reviewQuestions = [
    {
      title: "Would you personally use this product?",
      type: "yesno",
    },
    {
      title: "Have you personally experienced this problem?",
      type: "yesno",
    },
    {
      title: "What would you recommend the founder?",
      type: "select",
    },
    {
      title: "Does this startup need more validation before building?",
      type: "yesno",
    },
    {
      title: "Would you invest at this stage?",
      type: "yesno",
    },
  ];

  const idea = reviewIdeas.find(
    (idea) => idea.id === Number(id)
  );
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant",
    });
    }, []);

  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold">Idea not found.</h1>
      </div>
    );
  }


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

              {!reviewStarted ? (

                  <section className="surface mt-8 rounded-[34px] p-10">

                  <div className="eyebrow">

                  STEP 1

                  </div>

                  <h2 className="mt-3 text-3xl font-bold">

                  Founder's questions

                  </h2>

                  <p className="mt-3 text-zinc-500">

                  Before answering the Reality Check questions,
                  understand exactly what the founder is asking.

                  </p>

                  <div className="mt-10 space-y-8">

                  {idea.founderQuestions.map((question,index)=>(

                  <div
                  key={index}
                  className="surface rounded-[24px] p-6"
                  >

                  <div className="font-semibold">

                  {question}

                  </div>

                  <textarea

                  rows={5}

                  placeholder="Share your thoughts..."

                  className="input-modern mt-5 w-full resize-none px-5 py-4"

                  ></textarea>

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

                  Question {currentQuestion+1} of {reviewQuestions.length}
                  <div className="mt-2 text-sm text-zinc-600">

                    Take your time. Thoughtful feedback is more valuable than quick feedback.

                  </div>

                  </p>

                  <div className="mt-6 flex items-center gap-3">

                    {reviewQuestions.map((_, index) => (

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

                  {reviewQuestions[currentQuestion].title}

                  </h3>
                  {reviewQuestions[currentQuestion].type === "yesno" ? (

            <div className="mt-8 grid grid-cols-2 gap-5">

              {["Yes", "No"].map((option) => (

                <motion.button
                  key={option}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: .98 }}
                  className="surface surface-hover rounded-[26px] p-10 text-center transition-all"
                >
                  <div className="text-2xl font-bold">

                    {option}

                  </div>

                </motion.button>

              ))}

            </div>

          ) : (

            <select className="input-modern surface mt-8 w-full px-5 py-4" >

              <option>Continue Building</option>

              <option>Validate More Before Building</option>

              <option>Pivot the Idea</option>

              <option>Stop Pursuing the Idea</option>

            </select>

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

            {currentQuestion===reviewQuestions.length-1 ? (

              <motion.button

                whileHover={{ y:-2 }}

                whileTap={{ scale:.98 }}

                className="primary-button px-8 py-3"

                onClick={()=>{
                  alert("Review submitted!");
                }}

                >

                Submit Review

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

                      className="primary-button w-full py-4 text-base"

                    >

                      Submit Reality Check

                </motion.button>

                <p className="text-center text-sm text-zinc-600">

                  Takes less than 2 minutes.

                </p>

              </div>

            </div>

          </section>

      </motion.div>
      );

}

export default ReviewIdea;