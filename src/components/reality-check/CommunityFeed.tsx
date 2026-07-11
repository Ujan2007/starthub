import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, CornerDownRight } from "lucide-react";
import IdeaCard from "./IdeaCard";
import { reviewIdeas } from "../../data/reviewIdeas";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function CommunityFeed() {
  const [visibleIdeas, setVisibleIdeas] = useState(2);
  return (
    <motion.section
      id="community-feed"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 mb-24"
    >
      <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-1">
        Give a Reality Check by reviewing ideas
      </h2>
      <p className="text-slate-500 mb-8">
        Your honest reviews can earn you repo
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-4"
      >
        {reviewIdeas.slice(0, visibleIdeas).map((idea) => (
    <IdeaCard
        key={idea.id}
        idea={idea}
    />
    ))}

    {visibleIdeas < reviewIdeas.length && (
    <div className="flex justify-center mt-8">
        <button
            onClick={() => setVisibleIdeas((prev) => prev + 5)}
            className="rounded-lg bg-slate-900 px-6 py-3 text-white hover:bg-slate-800 transition"
        >
            Show More
        </button>
    </div>
)}
      </motion.div>
    </motion.section>
  );
}

export default CommunityFeed;
