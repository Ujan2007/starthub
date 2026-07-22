import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import TypingText from "./TypingText";

export default function Demo() {
    const sectionRef = useRef(null);
    const [showReport, setShowReport] = useState(false);

    const isInView = useInView(sectionRef, {
        once: false,
        amount: 0.5,
    });
  const [running, setRunning] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  const startDemo = () => {
    setRunning(false);
    setShowReport(false);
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

}, [isInView, running]);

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

      <div className="space-y-10">

    {/* Startup Submission */}

    <motion.div
    className="rounded-2xl border border-white/10 bg-[#09090B] p-8"
>

    <p className="mb-8 text-sm uppercase tracking-[0.2em] text-zinc-500">
        Startup Pitch
    </p>

    <PitchCard
    title="Problem"
    active={activeCard === 1}
>
    <TypingText
    text="Early-stage founders struggle to receive honest, actionable feedback on startup ideas before spending months building."
    active={activeCard === 1}
    speed={12}
/>
</PitchCard>

    <PitchCard title="Solution" active={activeCard === 2}>
    <TypingText
        text="An AI startup intelligence platform that researches demand, discovers future customers, finds real discussions across the web, and generates evidence-backed startup intelligence reports."
        active={activeCard === 2}
    />
</PitchCard>

    <PitchCard title="Audience" active={activeCard === 3}>
    <TypingText
        text="Student founders, solo entrepreneurs, indie hackers, and first-time startup founders."
        active={activeCard === 3}
    />
</PitchCard>

</motion.div>
<VerticalFlow active={activeCard >= 4} />

    {/* Research Animation */}

    <ResearchEngine
    active={activeCard === 4}
    onComplete={() => setShowReport(true)}
    />
    

    {/* Generated Report */}

{showReport && <MiniReport />}
</div>

    </section>
  );
}

function VerticalFlow({ active }: { active: boolean }) {
  return (
    <div className="flex justify-center py-4">

      <div className="relative flex h-20 w-1 justify-center rounded-full bg-white/10">

        <motion.div
          initial={{ height: 0 }}
          animate={{
            height: active ? "100%" : 0,
          }}
          transition={{
            duration: .8,
          }}
          className="absolute top-0 w-full rounded-full bg-violet-500"
        />

        <motion.div
          animate={{
            y: active ? [0, 80] : 0,
            opacity: active ? 1 : 0,
          }}
          transition={{
            duration: .8,
          }}
          className="absolute h-4 w-4 rounded-full bg-violet-400 shadow-[0_0_20px_#8b5cf6]"
        />

      </div>

    </div>
  );
}
function ResearchEngine({
    active,
    onComplete,
}: {
    active: boolean;
    onComplete: () => void;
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

      setTimeout(() => {

        setStep(5);

        onComplete();

    }, 6200),
      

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

  

}
function MiniReport() {

    return (

      

        <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            className="space-y-4"
        >
          <div className="mb-8 flex items-center justify-between">

    <div>

        <h2 className="text-2xl font-bold text-white">
            StartX Intelligence Report
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
            Generated from 20 discussions across Reddit, Hacker News and startup communities.
        </p>

    </div>

    <div className="rounded-full bg-green-500/15 px-4 py-2 text-sm font-medium text-green-400">
        Report Complete
    </div>

</div>

            <ReportCard delay={0}>

                <h3 className="text-xs uppercase tracking-widest text-zinc-500">
                    Demand Score
                </h3>

                <h2 className="mt-3 text-5xl font-bold text-violet-400">
                    8/10
                </h2>

            </ReportCard>

            <ReportCard delay={0.25}>

                <h3 className="text-xs uppercase tracking-widest text-zinc-500">
                    Research Summary
                </h3>

                <div className="mt-4 space-y-2 text-zinc-300">

                    <p>✓ 20 Discussions</p>

                    <p>✓ 5 Communities</p>

                    <p>✓ 4 Pain Points</p>

                </div>

            </ReportCard>

            <ReportCard delay={0.5}>

    <h3 className="text-xs uppercase tracking-widest text-zinc-500">
        Customer Segments
    </h3>

    <div className="mt-4 flex flex-wrap gap-2">

        <Chip text="Early-stage founders" />

        <Chip text="Solo founders" />

        <Chip text="Student founders" />

        <Chip text="Market validation" />

    </div>

</ReportCard>

<ReportCard delay={0.75}>

    <h3 className="text-xs uppercase tracking-widest text-zinc-500">
        Top Pain Points
    </h3>

    <ul className="mt-4 space-y-3 text-zinc-300 text-sm">

        <li>• Unbiased feedback is difficult to obtain.</li>

        <li>• No structured validation process.</li>

        <li>• Fear of idea theft.</li>

    </ul>

</ReportCard>

<ReportCard delay={1}>

    <h3 className="text-xs uppercase tracking-widest text-zinc-500">
        Communities Found
    </h3>

    <div className="mt-4 flex flex-wrap gap-2">

        <Chip text="r/startups"/>

        <Chip text="Hacker News"/>

        <Chip text="r/SaaS"/>

        <Chip text="r/Entrepreneur"/>

    </div>

</ReportCard>


<ReportCard delay={1.25}>

    <h3 className="text-xs uppercase tracking-widest text-zinc-500">
        Real Founder Quotes
    </h3>

    <div className="mt-4 space-y-4">

        <blockquote className="border-l-2 border-violet-500 pl-4 text-sm italic text-zinc-300">

            "The best feedback comes from strangers."

        </blockquote>

        <blockquote className="border-l-2 border-violet-500 pl-4 text-sm italic text-zinc-300">

            "Validation becomes a popularity contest."

        </blockquote>

    </div>

</ReportCard>

<ReportCard delay={0.3}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Executive Summary
</h3>

<p className="mt-4 leading-7 text-zinc-300">

Early-stage founders consistently struggle to obtain unbiased
feedback before investing time and money into building their startups.
Demand exists across multiple founder communities.

</p>

</ReportCard>

<ReportCard delay={0.45}>

    <h3 className="text-xs uppercase tracking-widest text-zinc-500">
        Audience Discovery
    </h3>

    <p className="mt-2 text-sm text-zinc-400">
        StartX identified the following high-potential customer groups
        actively discussing this problem online.
    </p>

    <div className="mt-6 space-y-4">

        <FutureCustomer
            title="First-time Founders"
            reason="Frequently ask for unbiased validation before investing months into building."
            communities={["r/startups", "Hacker News"]}
        />

        <FutureCustomer
            title="Technical Founders"
            reason="Often build MVPs quickly but struggle with business and market validation."
            communities={["r/SaaS", "Indie Hackers"]}
        />

        <FutureCustomer
            title="Student Entrepreneurs"
            reason="Need structured feedback and mentorship before committing significant time."
            communities={["r/Entrepreneur", "Product Hunt"]}
        />

    </div>

</ReportCard>

<ReportCard delay={1.5}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Market Evidence
</h3>

<div className="mt-5 grid grid-cols-2 gap-4">

    <StatBox title="Discussions" value="20"/>

    <StatBox title="Communities" value="5"/>

    <StatBox title="Pain Points" value="4"/>

    <StatBox title="Validation Score" value="7/10"/>

</div>

</ReportCard>

<ReportCard delay={1.75}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Representative Discussions
</h3>

<div className="mt-5 space-y-4">

    <DiscussionCard
        source="Reddit"
        title="How can ordinary people get feedback on startup ideas?"
        reason="Directly discusses unbiased startup validation and highlights the need for structured feedback."
    />

    <DiscussionCard
        source="Hacker News"
        title="Ask HN: What is your process for validating startup ideas?"
        reason="Shows founders actively searching for better validation methods before building."
    />

    <DiscussionCard
        source="Reddit"
        title="Made an idea validation platform..."
        reason="Demonstrates existing demand for startup validation platforms."
    />

</div>

</ReportCard>

<ReportCard delay={2}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Customer Clarity
</h3>

<div className="mt-4">

<p className="text-sm text-zinc-500">
Overall Score
</p>

<h2 className="mt-2 text-5xl font-bold text-violet-400">
5/10
</h2>

</div>

<div className="mt-6">

<h4 className="font-medium text-white">
Assessment
</h4>

<p className="mt-2 leading-7 text-zinc-300">

The founder has identified a clear problem but the customer definition
is still too broad.

</p>

</div>

</ReportCard>

<ReportCard delay={2.2}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Ideal Customer Profiles
</h3>

<div className="mt-5 space-y-3">

<IcpItem text="First-time founders with a pre-MVP idea"/>

<IcpItem text="Technical founders with an MVP"/>

<IcpItem text="Non-technical founders seeking validation"/>

<IcpItem text="B2B SaaS founders"/>

</div>

</ReportCard>

<ReportCard delay={2.45}>

<h3 className="text-xs uppercase tracking-widest text-zinc-500">
Incubator Recommendation
</h3>

<h2 className="mt-4 text-3xl font-bold text-amber-400">
Needs More Validation
</h2>

<p className="mt-3 text-zinc-300">

Confidence: 70%

</p>

<ul className="mt-5 space-y-3 text-sm text-zinc-300">

<li>• Customer segment is still too broad.</li>

<li>• Market already has competing validation tools.</li>

<li>• More customer interviews recommended.</li>

</ul>

</ReportCard>



<motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
        delay: 0.6,
        duration: 0.8,
    }}
    viewport={{ once: true }}
    className="mt-16 text-center"
>

    <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        viewport={{ once: true }}
        className="text-lg font-medium text-zinc-400"
    >
        These are just the preliminary insights.
    </motion.p>

    <motion.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
            delay: 1.6,
            duration: 0.7,
        }}
        viewport={{ once: true }}
        className="mt-3 text-2xl font-semibold text-white"
        style={{
            textShadow: "0 0 22px rgba(139,92,246,.45)",
        }}
    >
        Imagine what <span className="text-violet-400">StartX</span> will uncover
        about <span className="text-violet-400">your startup.</span>
    </motion.p>
    <button className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold">

Analyze My Startup →

</button>

</motion.div>


        </motion.div>

    );

}

function IcpItem({
    text,
}: {
    text: string;
}) {
    return (
        <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">

            <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-sm">
                ✓
            </div>

            <p className="text-zinc-300">
                {text}
            </p>

        </div>
    );
}

function DiscussionCard({
    source,
    title,
    reason,
}: {
    source: string;
    title: string;
    reason: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-white/10 bg-white/5 p-5"
        >
            <div className="flex items-center gap-3">

                <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        source === "Reddit"
                            ? "bg-orange-500/20"
                            : "bg-yellow-500/20"
                    }`}
                >
                    <span className="text-lg">
                        {source === "Reddit" ? "🟠" : "🟡"}
                    </span>
                </div>

                <div className="flex-1">

                    <h4 className="font-semibold text-white leading-snug">
                        {title}
                    </h4>

                    <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                        {source}
                    </p>

                </div>

            </div>

            <div className="mt-5 border-l-2 border-violet-500/40 pl-4">

                <p className="text-sm leading-7 text-zinc-400">
                    {reason}
                </p>

            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">

                <span className="text-xs text-zinc-500">
                    Used as market evidence
                </span>

                <span className="text-xs font-medium text-violet-400">
                    High Relevance
                </span>

            </div>
        </motion.div>
    );
}

function StatBox({
    title,
    value,
}: {
    title: string;
    value: string;
}) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">

            <p className="text-xs uppercase tracking-widest text-zinc-500">
                {title}
            </p>

            <h3 className="mt-3 text-3xl font-bold text-violet-400">
                {value}
            </h3>

        </div>
    );
}

function FutureCustomer({
    title,
    reason,
    communities,
}: {
    title: string;
    reason: string;
    communities: string[];
}) {

    return (

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">

            <div className="flex items-start justify-between">

                <div>

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/15 text-lg">
                            👤
                        </div>

                        <h4 className="text-lg font-semibold text-white">
                            {title}
                        </h4>

                    </div>

                    <p className="mt-4 text-sm leading-6 text-zinc-400">

                        {reason}

                    </p>

                </div>

                <div className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">

                    High Match

                </div>

            </div>

            <div className="mt-5">

                <p className="mb-2 text-xs uppercase tracking-wider text-zinc-500">

                    Found In

                </p>

                <div className="flex flex-wrap gap-2">

                    {communities.map((community) => (

                        <span
                            key={community}
                            className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                        >

                            {community}

                        </span>

                    ))}

                </div>

            </div>

        </div>

    );

}
function AudienceTile({
    title,
    source,
}: {
    title: string;
    source: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-white/10 bg-white/5 p-4"
        >
            <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-500/15 text-lg">
                    👤
                </div>

                <div className="flex-1">

                    <div className="flex items-center justify-between">

                        <h4 className="font-semibold text-white">
                            {title}
                        </h4>

                        <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-400">
                            Match
                        </span>

                    </div>

                    <p className="mt-2 text-sm text-zinc-400">
                        Found discussing this problem in
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">

                        {source.split(" • ").map((item) => (
                            <span
                                key={item}
                                className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                            >
                                {item}
                            </span>
                        ))}

                    </div>

                </div>

            </div>
        </motion.div>
    );
}

function ReportCard({
    delay,
    children,
}:{
    delay:number,
    children:React.ReactNode
}){

    return(

        <motion.div

            initial={{
                opacity:0,
                y:20
            }}

            animate={{
                opacity:1,
                y:0
            }}

            transition={{
                delay,
                duration:.45
            }}

            className="rounded-xl bg-white/5 p-5"

        >

            {children}

        </motion.div>

    )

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