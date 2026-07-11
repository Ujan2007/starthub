import { motion } from "framer-motion";
import { ArrowRight, Users2 } from "lucide-react";
import PitchSection from "../components/reality-check/PitchSection";
import ParameterAccordion from "../components/reality-check/ParameterAccordion";
import CommunityFeed from "../components/reality-check/CommunityFeed";
import { useState } from "react";
import DevilsadvocateAccordian from "../components/reality-check/DevilsadvocateAccordian";

function RealityCheck() {
  const [selectedMode, setSelectedMode] =
  useState<"general" | "stress-test">("general");
  return (
    <main className="pt-32 sm:pt-40">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-20"
      >
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1]"
        >
          Your decisions deserve more than just a "👍"
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
        >
          Get Data-driven community feedback to uncover blind spots
          and iterate before investing months into developing your company
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
                const section = document.getElementById("submit-idea");

                if (section) {
                  const y =
                    section.getBoundingClientRect().top + window.scrollY - 90;

                  window.scrollTo({
                    top: y,
                    behavior: "smooth",
                  });
                }
              }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white font-medium px-6 py-3.5 hover:bg-slate-800 transition-colors shadow-soft"
          >
            Get Reality Check
            <ArrowRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              document
                .getElementById("community-feed")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium px-6 py-3.5 hover:border-slate-300 hover:bg-slate-50 transition-colors"
          >
            <Users2 size={16} />
            Give a Reality Check
          </motion.button>
        </motion.div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <PitchSection
            selectedMode={selectedMode}
            setSelectedMode={setSelectedMode}
          />
        </div>

        <div className="lg:col-span-1 sticky top-28">
          {selectedMode === "general" ? (
            <ParameterAccordion />
          ) : (
            <DevilsadvocateAccordian />
          )}
        </div>
      </div>
    </div>

    <CommunityFeed />
    </main>
  );
}

export default RealityCheck;
