import { Sparkles, ArrowRight, Play } from "lucide-react";

interface Props {
  onDemoClick: () => void;
  onTryClick: () => void;
}

export default function Hero({
  onDemoClick,
  onTryClick,
}: Props) {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#111113] px-14 py-20">

      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2">

        <Sparkles size={16} className="text-violet-400" />

        <span className="text-sm text-zinc-300">
          StartX Intel
        </span>

      </div>

      <h1 className="mt-10 max-w-5xl text-6xl font-bold leading-tight tracking-tight text-white">

        Your customers are
        <br />
        already talking.

      </h1>

      <p className="mt-8 max-w-4xl text-xl leading-9 text-zinc-400">

        StartX searches thousands of real discussions across
        Reddit, Hacker News, and the web to uncover customer
        pain points, validate market demand, and help you
        discover the people most likely to buy your product.

      </p>

      <div className="mt-12 flex gap-5">

        <button
          onClick={onDemoClick}
          className="flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-black transition hover:scale-[1.02]"
        >
          <Play size={18} />
          See Demo
        </button>

        <button
          onClick={onTryClick}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
        >
          Try It Out
          <ArrowRight size={18} />
        </button>

      </div>

    </section>
  );
}
