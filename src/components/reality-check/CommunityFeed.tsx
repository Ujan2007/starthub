import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, CornerDownRight } from "lucide-react";

interface Review {
  id: string;
  name: string;
  initials: string;
  time: string;
  review: string;
  helpfulCount: number;
  founderReply?: string;
}

const REVIEWS: Review[] = [
  {
    id: "1",
    name: "Maya Chen",
    initials: "MC",
    time: "2h ago",
    review:
      "Strong problem statement, but I'd push you to narrow the target audience further. Right now it feels like you're trying to serve everyone, which usually means serving no one especially well.",
    helpfulCount: 24,
    founderReply:
      "Great point — we're narrowing to solo founders first, then expanding.",
  },
  {
    id: "2",
    name: "Jordan Peters",
    initials: "JP",
    time: "5h ago",
    review:
      "Pricing feels underbaked relative to the value prop. Have you tested willingness to pay with real users yet, or is this still theoretical?",
    helpfulCount: 17,
  },
  {
    id: "3",
    name: "Amara Okafor",
    initials: "AO",
    time: "1d ago",
    review:
      "Loved the clarity of the pitch. The competitive landscape section could use more depth — who are the two or three closest alternatives, and why do people still choose them today?",
    helpfulCount: 31,
    founderReply:
      "Adding a dedicated competitor breakdown this week. Thanks for the nudge.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function ReviewCard({ review }: { review: Review }) {
  const [helpful, setHelpful] = useState(false);
  const [count, setCount] = useState(review.helpfulCount);

  const toggleHelpful = () => {
    setHelpful((h) => !h);
    setCount((c) => (helpful ? c - 1 : c + 1));
  };

  return (
    <motion.div
      variants={cardVariant}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-softer hover:shadow-soft transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 shrink-0 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold">
          {review.initials}
        </div>
        <div>
          <div className="text-sm font-medium text-slate-900">
            {review.name}
          </div>
          <div className="text-xs text-slate-400">{review.time}</div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        {review.review}
      </p>

      {review.founderReply && (
        <div className="mt-4 flex gap-2 rounded-xl bg-slate-50/70 border border-slate-100 p-3.5">
          <CornerDownRight size={16} className="text-slate-400 mt-0.5 shrink-0" />
          <div>
            <div className="text-xs font-medium text-slate-700 mb-1">
              Founder reply
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              {review.founderReply}
            </p>
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between">
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={toggleHelpful}
          className={`flex items-center gap-1.5 text-xs font-medium rounded-lg px-3 py-1.5 transition-colors ${
            helpful
              ? "bg-slate-900 text-white"
              : "bg-slate-50 text-slate-600 hover:bg-slate-100"
          }`}
        >
          <ThumbsUp size={14} />
          Helpful ({count})
        </motion.button>
      </div>
    </motion.div>
  );
}

function CommunityFeed() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-3xl mx-auto px-4 sm:px-6 mt-16 mb-24"
    >
      <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-1">
        Community feedback
      </h2>
      <p className="text-slate-500 mb-8">
        Real reviews from builders who've been where you are.
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-4"
      >
        {REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </motion.div>
    </motion.section>
  );
}

export default CommunityFeed;
