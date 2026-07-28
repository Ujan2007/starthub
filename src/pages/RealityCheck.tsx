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
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="pt-32 sm:pt-40">
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.9 }}
  className="relative overflow-hidden"
>
  {/* Ambient background */}
  <div className="absolute inset-0 -z-10 overflow-hidden">
    <motion.div
      animate={{
        x: [0, 80, 0],
        y: [0, -40, 0],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute -left-40 top-20 h-[32rem] w-[32rem] rounded-full bg-blue-500/10 blur-[130px]"
    />

    <motion.div
      animate={{
        x: [0, -60, 0],
        y: [0, 40, 0],
      }}
      transition={{
        duration: 22,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute right-[-10rem] top-0 h-[28rem] w-[28rem] rounded-full bg-white/5 blur-[150px]"
    />
  </div>

  <div className="max-w-5xl mx-auto px-6 pt-8 pb-28 text-center">

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .15 }}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 backdrop-blur-xl"
    >
      Built for founders who hate guessing
    </motion.div>

    <h1 className="hero-title mt-8 max-w-4xl mx-auto">

      Build something

      <br />

      <span className="highlight-loop">

        people actually want.

      </span>

    </h1>

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .35 }}
      className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400"
    >
      Stop relying on compliments from friends.
      Collect structured feedback from people who challenge your assumptions
      before you invest months building your startup.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .45 }}
      className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
    >

      <motion.button
        whileHover={{ y: -3 }}
        whileTap={{ scale: .98 }}
        onClick={() => {
          const section = document.getElementById("submit-idea");

          if (section) {

            const y =
              section.getBoundingClientRect().top +
              window.scrollY -
              90;

            window.scrollTo({
              top: y,
              behavior: "smooth",
            });

          }
        }}
        className="primary-button px-8 py-4 flex items-center gap-2"
      >
        Submit your idea

        <ArrowRight size={18}/>
      </motion.button>

      <motion.button
        whileHover={{ y: -3 }}
        whileTap={{ scale: .98 }}
        onClick={() =>
          document
            .getElementById("community-feed")
            ?.scrollIntoView({
              behavior: "smooth",
            })
        }
        className="secondary-button px-8 py-4 flex items-center gap-2"
      >
        <Users2 size={18}/>

        Review ideas
      </motion.button>

    </motion.div>

    <motion.div
      initial={{ opacity:0 }}
      animate={{ opacity:1 }}
      transition={{ delay:.7 }}
      className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
    >

      

    </motion.div>

  </div>

</motion.section>

      <div className="max-w-7xl mx-auto px-6 mb-24">

  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: .7 }}
    className="mb-10"
  >

    <div className="eyebrow">
      Submit
    </div>

    <h2 className="section-title mt-3">
      Get feedback before you build.
    </h2>

    <p className="text-zinc-500 mt-3 max-w-2xl leading-7">
      Give reviewers enough context to challenge your assumptions,
      validate your market and uncover blind spots.
    </p>

  </motion.div>

  <div className="grid xl:grid-cols-[1.65fr_.95fr] gap-10 items-start">

    <motion.div
      initial={{ opacity:0, y:20 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }}
      transition={{ duration:.6 }}
      className="surface rounded-[28px] p-2"
    >

      <PitchSection
        selectedMode={selectedMode}
        setSelectedMode={setSelectedMode}
        onSubmitted={() => setRefreshKey((prev) => prev + 1)}
      />

    </motion.div>

    <motion.div
      initial={{ opacity:0, y:20 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }}
      transition={{ delay:.15, duration:.6 }}
      className="sticky top-28"
    >

      <div className="surface rounded-[28px] p-2">

        {selectedMode === "general" ? (
          <ParameterAccordion />
        ) : (
          <DevilsadvocateAccordian />
        )}

      </div>

    </motion.div>

  </div>

</div>
    <CommunityFeed refreshKey={refreshKey} />
    </main>
  );
}

export default RealityCheck;
