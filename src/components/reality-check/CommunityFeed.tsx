import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";

import IdeaCard from "./IdeaCard";
import { getIdeas } from "../../lib/supabase";
import type { ReviewIdea } from "../../data/reviewIdeas";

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

interface CommunityFeedProps {
  refreshKey?: number;
}

function CommunityFeed({ refreshKey = 0 }: CommunityFeedProps) {
  const [ideas, setIdeas] = useState<ReviewIdea[]>([]);
  const [visibleIdeas, setVisibleIdeas] = useState(4);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadIdeas = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const nextIdeas = await getIdeas();
        if (isMounted) {
          setIdeas(nextIdeas);
          setVisibleIdeas(4);
        }
      } catch (err) {
        console.error("Unable to load ideas", err);
        if (isMounted) {
          setError("We couldn’t load the latest submissions right now.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadIdeas();

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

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
                  {ideas.length}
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
        {isLoading ? (
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] px-6 py-10 text-center text-sm text-zinc-400">
            Loading ideas from Supabase...
          </div>
        ) : error ? (
          <div className="rounded-[24px] border border-amber-400/20 bg-amber-500/10 px-6 py-10 text-center text-sm text-amber-200">
            {error}
          </div>
        ) : ideas.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-white/[0.02] px-6 py-10 text-center text-sm text-zinc-400">
            No ideas have been submitted yet. Be the first to share one.
          </div>
        ) : (
          ideas
            .slice(0, visibleIdeas)
            .map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))
        )}
      </motion.div>

      {!isLoading && !error && visibleIdeas < ideas.length && (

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