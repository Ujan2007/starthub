import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  MessageSquare,
  Clock3,
} from "lucide-react";

interface Idea {
  id: string;
  title: string;
  tagline: string;
  reviewMode: string;
}

export default function IdeaCard({
  idea,
}: {
  idea: Idea;
}) {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y: 18,
        },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            duration: .45,
          },
        },
      }}
      whileHover={{
        y: -3,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
      }}
      className="surface surface-hover rounded-[26px] p-6"
    >
      <div className="flex items-start justify-between gap-6">

        <div className="min-w-0 flex-1">

          <div className="mb-4 flex flex-wrap items-center gap-2">

            <span className="badge-modern">

              {idea.reviewMode}

            </span>

            <span className="flex items-center gap-1 text-xs text-zinc-500">

              <Clock3 size={13} />

              Recently submitted

            </span>

          </div>

          <h3 className="text-2xl font-bold tracking-tight text-zinc-100">

            {idea.title}

          </h3>

          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-zinc-500">

            {idea.tagline}

          </p>

        </div>

      </div>

      <div className="section-divider my-6" />

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-5 text-sm text-zinc-500">

          <div className="flex items-center gap-2">

            <MessageSquare size={16} />

            <span>No reviews yet</span>

          </div>

        </div>

        <motion.button
          whileHover={{
            x: 3,
          }}
          whileTap={{
            scale: .98,
          }}
          onClick={() =>
            navigate(`/review/${idea.id}`)
          }
          className="primary-button flex items-center gap-2 px-5 py-2.5"
        >
          Review

          <ArrowRight size={15} />

        </motion.button>

      </div>

    </motion.div>
  );
}