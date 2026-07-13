import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";

import IdeaCard from "./IdeaCard";
import { reviewIdeas } from "../../data/reviewIdeas";

const container = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function CommunityFeed() {
  const [visibleIdeas, setVisibleIdeas] = useState(4);

  return (
    <motion.section
      id="community-feed"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      className="max-w-6xl mx-auto px-6 mt-32 mb-32"
    >
      <div className="mb-12">

        <div className="eyebrow">
          COMMUNITY
        </div>

        <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <h2 className="section-title">
              Review ideas from other founders.
            </h2>

            <p className="mt-4 max-w-2xl text-zinc-500 leading-7">
              Every thoughtful review helps another founder make
              better decisions while earning you credibility on the
              platform.
            </p>

          </div>

          <div className="surface rounded-2xl px-5 py-4">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04]">

                <ClipboardCheck
                  size={18}
                  className="text-zinc-300"
                />

              </div>

              <div>

                <div className="text-2xl font-bold tabular-nums">
                  {reviewIdeas.length}
                </div>

                <div className="text-sm text-zinc-500">
                  Ideas waiting for reviews
                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="section-divider mt-8" />

      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-5"
      >
        {reviewIdeas
          .slice(0, visibleIdeas)
          .map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
            />
          ))}
      </motion.div>

      {visibleIdeas < reviewIdeas.length && (

        <div className="mt-10 flex justify-center">

          <motion.button
            whileHover={{
              y: -2,
            }}
            whileTap={{
              scale: .98,
            }}
            onClick={() =>
              setVisibleIdeas(
                (prev) => prev + 4
              )
            }
            className="secondary-button flex items-center gap-3 px-6 py-3"
          >

            Load More Ideas

            <ArrowRight
              size={16}
            />

          </motion.button>

        </div>

      )}
    </motion.section>
  );
}

export default CommunityFeed;