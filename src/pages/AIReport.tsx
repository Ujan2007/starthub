import Hero from "../components/ai-validation/Hero";
import ScoreCard from "../components/ai-validation/ScoreCard";
import ResearchStats from "../components/ai-validation/ResearchStats";
import SummaryCard from "../components/ai-validation/SummaryCard";
import { useRef } from "react";
import Demo from "../components/ai-validation/Demo";
import sampleReport from "../data/sampleReport";



export default function AIReport() {
    const demoRef = useRef<HTMLDivElement>(null);
const tryRef = useRef<HTMLDivElement>(null);
    const scrollToDemo = () => {
  demoRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

const scrollToTry = () => {
  tryRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  return (
    <main className="min-h-screen bg-[#09090B] px-8 py-32">

      <div className="mx-auto max-w-7xl space-y-8">

        <Hero
            onDemoClick={scrollToDemo}
            onTryClick={scrollToTry}
        />
        <div ref={demoRef} className="pt-32">
            <Demo />
        </div>

    <div ref={tryRef} className="pt-32" />

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">

          <ScoreCard score={sampleReport.demand_score} />

          <ResearchStats report={sampleReport} />

        </div>

        <SummaryCard summary={sampleReport.summary} />

      </div>

    </main>
  );
}