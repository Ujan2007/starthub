import { motion } from "framer-motion";
import { ReviewIdea } from "../../data/reviewIdeas";
import { useNavigate } from "react-router-dom";
interface Idea {
  id: number;
  title: string;
  tagline: string;
  reviewMode: string;
}

export default function IdeaCard({ idea }: { idea: Idea }) {
    const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-softer hover:shadow-soft transition-all"
    >
      <h3 className="text-lg font-semibold text-slate-900">
        {idea.title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {idea.tagline}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">
          {idea.reviewMode}
        </span>

        <button
        onClick={() => navigate(`/review/${idea.id}`)}
        >
        Review
        </button>
      </div>
    </motion.div>
  );
}
