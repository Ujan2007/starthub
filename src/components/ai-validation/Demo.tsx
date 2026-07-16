import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import TypingText from "./TypingText";

export default function Demo() {
    const sectionRef = useRef(null);

    const isInView = useInView(sectionRef, {
        once: false,
        amount: 0.5,
    });
  const [running, setRunning] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  const startDemo = () => {
    setRunning(false);
setActiveCard(0);

setTimeout(() => {

    setRunning(true);
    setActiveCard(1);

}, 100);

  };

  useEffect(() => {
    if (!running) return;

    const t1 = setTimeout(() => setActiveCard(2), 2500);
    const t2 = setTimeout(() => setActiveCard(3), 5000);
    const t3 = setTimeout(() => setActiveCard(4), 7500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [running]);

  useEffect(() => {
    if (isInView && !running) {
        startDemo();
    }
}, [isInView]);

  return (
    <section
    ref={sectionRef}
    className="rounded-3xl border border-white/10 bg-[#111113] p-10"
>

      <div className="flex items-center justify-between mb-12">

        <div>

          <h2 className="text-5xl font-bold text-white">
            See StartX in Action
          </h2>

          <p className="mt-4 text-lg text-zinc-400">
            Watch how StartX researches a startup in seconds.
          </p>

        </div>

        <button
          onClick={startDemo}
          className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500 transition"
        >
          {running ? "Replay Demo" : "Check Demo"}
        </button>

      </div>

      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_120px_1fr]">

        {/* LEFT PANEL */}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-[#09090B] p-8"
        >

          <p className="mb-8 text-sm uppercase tracking-[0.2em] text-zinc-500">
            Startup Pitch
          </p>

          <PitchCard
            title="Problem"
            active={activeCard === 1}
          >
            {running ? (
              <TypingText
                text="Early-stage founders struggle to receive honest, actionable feedback on startup ideas."
              />
            ) : (
              "Early-stage founders struggle to receive honest, actionable feedback on startup ideas."
            )}
          </PitchCard>

          <PitchCard
            title="Solution"
            active={activeCard === 2}
          >
            {running && activeCard >= 2 ? (
              <TypingText
                text="A platform that researches the market, validates demand and provides investor-grade startup reports."
              />
            ) : (
              "A platform that researches the market, validates demand and provides investor-grade startup reports."
            )}
          </PitchCard>

          <PitchCard
            title="Audience"
            active={activeCard === 3}
          >
            {running && activeCard >= 3 ? (
              <TypingText
                text="Student founders, indie hackers, solo entrepreneurs and first-time founders."
              />
            ) : (
              "Student founders, indie hackers, solo entrepreneurs and first-time founders."
            )}
          </PitchCard>

        </motion.div>
        <FlowAnimation active={activeCard === 4} />

        {/* RIGHT PANEL PLACEHOLDER */}

        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            animate={{
                boxShadow:
                activeCard === 4
                    ? "0 0 35px rgba(139,92,246,.45)"
                    : "0 0 0 rgba(0,0,0,0)",
                borderColor:
                activeCard === 4
                    ? "rgba(139,92,246,.9)"
                    : "rgba(255,255,255,.08)",
            }}
            className="rounded-2xl border bg-[#09090B] p-8"
            >

            <p className="mb-8 text-sm uppercase tracking-[0.2em] text-zinc-500">
                Research Engine
            </p>

            <ResearchEngine active={activeCard === 4} />

            </motion.div>

      </div>

    </section>
  );
}
function ResearchEngine({
  active,
}: {
  active: boolean;
}) {

  const [step, setStep] = useState(0);

  useEffect(() => {

    if (!active) return;

    setStep(0);

    const timers = [

      setTimeout(() => setStep(1), 500),

      setTimeout(() => setStep(2), 1800),

      setTimeout(() => setStep(3), 3200),

      setTimeout(() => setStep(4), 4700),

      setTimeout(() => setStep(5), 6200),

    ];

    return () => timers.forEach(clearTimeout);

  }, [active]);
  
 


  const loading = [

    "Finding your future customers...",

    "Searching Reddit...",

    "Searching Hacker News...",

    "Evaluating Product-Market Fit...",

    "Generating report...",

  ];

  if (step < 5) {

    return (

      <div className="space-y-5">

        {loading.map((text, index) => (

          <motion.div

            key={text}

            initial={{ opacity: 0 }}

            animate={{

              opacity: index <= step ? 1 : .25,

            }}

            className="flex items-center gap-4"

          >

            <div
              className={`h-3 w-3 rounded-full ${
                index < step
                  ? "bg-green-500"
                  : index === step
                  ? "bg-violet-500 animate-pulse"
                  : "bg-zinc-700"
              }`}
            />

            <span className="text-zinc-300">

              {text}

            </span>

          </motion.div>

        ))}

      </div>

    );

  }

  return <MiniReport />;

}
function MiniReport() {

  return (

    <motion.div

    initial={{
        opacity: 0,
        y: 30,
        scale: .96,
    }}

    animate={{
        opacity: 1,
        y: 0,
        scale: 1,
    }}

    transition={{
        duration: .45,
        ease: "easeOut",
    }}

      className="space-y-6"

    >

      <div className="rounded-xl bg-white/5 p-5">

        <p className="text-xs uppercase tracking-widest text-zinc-500">

          Demand Score

        </p>

        <h2 className="mt-2 text-5xl font-bold text-violet-400">

          8/10

        </h2>

      </div>

      <div className="rounded-xl bg-white/5 p-5">

        <p className="text-xs uppercase tracking-widest text-zinc-500">

          Top Pain Point

        </p>

        <p className="mt-3 text-zinc-300">

          Founders struggle to receive unbiased feedback.

        </p>

      </div>

      <div className="rounded-xl bg-white/5 p-5">

        <p className="text-xs uppercase tracking-widest text-zinc-500">

          Communities Found

        </p>

        <div className="mt-4 flex flex-wrap gap-2">

          <Chip text="r/startups" />

          <Chip text="Hacker News" />

          <Chip text="r/SaaS" />

        </div>

      </div>

    </motion.div>

  );

}
function Chip({ text }: { text: string }) {

  return (

    <div className="rounded-full bg-violet-500/10 px-3 py-1 text-sm text-violet-300">

      {text}

    </div>

  );

}

function PitchCard({
  title,
  active,
  children,
}: {
  title: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-7">

      <p className="mb-2 text-sm text-zinc-500">
        {title}
      </p>

      <motion.div
        animate={{
    scale: active ? 1.02 : 1,

    opacity: active ? 1 : 0.45,

    boxShadow: active
        ? "0 0 45px rgba(139,92,246,.45)"
        : "0 0 0 rgba(0,0,0,0)",

    borderColor: active
        ? "rgba(139,92,246,.9)"
        : "rgba(255,255,255,.06)"
}}
        transition={{ duration: .4 }}
        className="rounded-xl border bg-white/5 p-5 text-zinc-300"
      >
        {children}
      </motion.div>

    </div>
  );
}
function FlowAnimation({
    active,
}: {
    active: boolean;
}) {

    return (

        <div className="flex items-center justify-center">

            <svg
                width="120"
                height="18"
                viewBox="0 0 120 18"
            >
                <defs>

        <linearGradient id="gradient">

            <stop offset="0%" stopColor="#7c3aed" />

            <stop offset="50%" stopColor="#a855f7" />

            <stop offset="100%" stopColor="#c084fc" />

        </linearGradient>

    </defs>

                <motion.line

                    x1="0"

                    y1="9"

                    x2="120"

                    y2="9"
                    

                    stroke="url(#gradient)"

                    strokeWidth="2"

                    initial={{
                        pathLength: 0,
                    }}

                    animate={{
                        pathLength: active ? 1 : 0,
                    }}

                    transition={{
                        duration: .8,
                    }}

                />

                <motion.circle

                    r="5"

                    fill="#8b5cf6"

                    animate={{
                        cx: active ? 120 : 0,
                    }}

                    transition={{
                        duration: .8,
                    }}

                    cy="9"

                />

            </svg>

        </div>

    );

}