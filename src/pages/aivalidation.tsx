import React, { useState, useEffect, useRef } from "react";
import { 
  Lightbulb, 
  Rocket, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Calendar, 
  ArrowRight, 
  Brain, 
  Trash2, 
  Copy, 
  Check, 
  Layers,
  RefreshCw,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import DashboardBackground from "./components/DashboardBackground";
import { Idea } from "./types";
import { INITIAL_IDEAS, analyzeStartupIdea } from "./utils/analyzer";

export default function App() {
  // Load ideas from localStorage if exists, else use INITIAL_IDEAS
  const [ideas, setIdeas] = useState<Idea[]>(() => {
    const saved = localStorage.getItem("validate_ai_ideas");
    return saved ? JSON.parse(saved) : INITIAL_IDEAS;
  });

  const [selectedIdeaId, setSelectedIdeaId] = useState<string>(() => {
    return ideas.length > 0 ? ideas[0].id : "";
  });

  const [inputDescription, setInputDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  
  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Success indicator for copy button
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Sync ideas to localStorage
  useEffect(() => {
    localStorage.setItem("validate_ai_ideas", JSON.stringify(ideas));
  }, [ideas]);

  // Toast auto-dismissal
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const activeIdea = ideas.find((i) => i.id === selectedIdeaId) || ideas[0];

  // Calculated average score for gauge
  const averageScore = Math.round(
    ideas.length > 0 
      ? ideas.reduce((acc, curr) => acc + curr.overallScore, 0) / ideas.length 
      : 0
  );

  // Handle validating a new idea
  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputDescription.trim()) return;

    setIsAnalyzing(true);
    setAnalysisStep(0);

    // Step-by-step AI generation simulation
    const interval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev >= 4) {
          clearInterval(interval);
          // Complete analysis
          setTimeout(() => {
            const newIdea = analyzeStartupIdea(inputDescription);
            setIdeas((prevIdeas) => [newIdea, ...prevIdeas]);
            setSelectedIdeaId(newIdea.id);
            setInputDescription("");
            setIsAnalyzing(false);
            setToastMessage("Startup idea successfully validated!");
          }, 800);
          return 5;
        }
        return prev + 1;
      });
    }, 750);
  };

  // Handle deleting an idea
  const handleDeleteIdea = (id: string) => {
    const filtered = ideas.filter((i) => i.id !== id);
    setIdeas(filtered);
    setToastMessage("Idea removed from history.");
    if (selectedIdeaId === id && filtered.length > 0) {
      setSelectedIdeaId(filtered[0].id);
    }
  };

  // Handle copying analysis text
  const handleCopyAnalysis = () => {
    if (!activeIdea) return;
    const reportText = `
=== STARTUP VALIDATION AUDIT: ${activeIdea.title} ===
Overall Score: ${activeIdea.overallScore}/100 [${activeIdea.potentialLabel}]
Date: ${activeIdea.date}

[Description]
${activeIdea.description}

[Parameters]
- Market Demand: ${activeIdea.parameters.marketDemand}/10
- Execution Complexity: ${activeIdea.parameters.executionComplexity}/10
- Uniqueness: ${activeIdea.parameters.uniqueness}/10
- Scalability: ${activeIdea.parameters.scalability}/10
- Monetization: ${activeIdea.parameters.monetization}/10
- Problem Severity: ${activeIdea.parameters.problemSeverity}/10

[Strengths]
${activeIdea.strengths.map(s => `- ${s}`).join("\n")}

[Weaknesses]
${activeIdea.weaknesses.map(w => `- ${w}`).join("\n")}

[AI Overview Summary]
${activeIdea.overview}

Generated securely via ValidateAI.
`;
    navigator.clipboard.writeText(reportText.trim());
    setCopiedId(activeIdea.id);
    setToastMessage("Full audit report copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Handle updating user personal notes
  const handleUpdateNotes = (text: string) => {
    setIdeas((prev) => 
      prev.map((i) => (i.id === selectedIdeaId ? { ...i, notes: text } : i))
    );
  };

  // AI loading steps
  const steps = [
    "Parsing startup core concept & target market demographic...",
    "Scanning competitive landscapes for direct & indirect friction...",
    "Evaluating compliance complexity and development roadmap...",
    "Projecting growth scalability & retention mechanics...",
    "Assembling evaluation parameters & scorecard..."
  ];

  return (
    <div className="relative min-h-screen text-slate-800 font-sans flex flex-col selection:bg-indigo-500/20 selection:text-slate-900 bg-[#F8F9FA]">
      {/* Pristine Modern Background Grid and Accents */}
      <DashboardBackground />

      {/* Floating Header Bar */}
      <div className="w-full max-w-[1450px] mx-auto px-4 mt-5 sticky top-5 z-40">
        <header className="w-full bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] px-6 h-15 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <div 
            onClick={() => {
              if (ideas.length > 0) setSelectedIdeaId(ideas[0].id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group cursor-pointer"
            id="brand-logo"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center font-display font-black text-white text-sm shadow-sm transition-transform duration-300 group-hover:scale-105">
              V
            </div>
            <span className="text-lg font-display font-bold tracking-tight text-slate-900">
              ValidateAI
            </span>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <span className="text-xs font-semibold text-slate-900 cursor-default">
              Home
            </span>
            <span className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-default">
              About us
            </span>
            <span className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-default">
              upcoming features
            </span>
            <span className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-default">
              Contact
            </span>
          </nav>

          {/* Right: Action Button */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setToastMessage("Secure authentication module initialized.");
              }}
              className="bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow-sm transition-all cursor-pointer"
              id="sign-in-btn"
            >
              Sign In
            </button>
          </div>
        </header>
      </div>

      {/* Main Layout Stage */}
      <main className="flex-1 w-full max-w-[1450px] mx-auto px-6 py-8 flex flex-col gap-8 relative">
        
        {/* Core Multi-Grid Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: Concept list, history & aggregate stats (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* 1. Describe your startup idea Section */}
            <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.015)] relative overflow-hidden" id="card-input-idea">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <Brain className="w-4.5 h-4.5" />
                </div>
                <h2 className="text-sm font-display font-bold text-slate-900">
                  Describe your startup idea
                </h2>
              </div>

              <form onSubmit={handleValidate} className="space-y-4">
                <div className="relative">
                  <textarea
                    value={inputDescription}
                    onChange={(e) => setInputDescription(e.target.value)}
                    placeholder="Describe your business idea in detail (e.g. A marketplace connecting home cooks with office workers for fresh lunch delivery...)"
                    maxLength={400}
                    rows={4}
                    className="w-full text-xs sm:text-sm bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all resize-none shadow-inner"
                    required
                  />
                  <span className="absolute bottom-3 right-4 text-[10px] text-slate-400 font-mono font-medium">
                    {inputDescription.length}/400
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={!inputDescription.trim()}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  id="submit-validate-btn"
                >
                  Validate my Idea
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* 2. Concept list & Sandbox history */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)]" id="card-history-sandbox">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                  Your Ideas
                </span>
                <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">
                  {ideas.length} Audited
                </span>
              </div>

              {/* Ideas List scroll container */}
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                {ideas.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 text-xs italic">
                    No ideas validated yet. Enter an idea above!
                  </div>
                ) : (
                  ideas.map((idea) => {
                    const isActive = idea.id === selectedIdeaId;
                    return (
                      <div
                        key={idea.id}
                        onClick={() => setSelectedIdeaId(idea.id)}
                        className={`group relative p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                          isActive
                            ? "bg-slate-50 border-slate-400 shadow-sm"
                            : "bg-white border-slate-200/60 hover:bg-slate-50/50 hover:border-slate-300"
                        }`}
                        id={`history-item-${idea.id}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {idea.title}
                            </h4>
                            <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                              {idea.description}
                            </p>
                          </div>
                          
                          <span className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                            idea.overallScore >= 80 
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : idea.overallScore >= 70
                              ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                              : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}>
                            {idea.overallScore}
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100 text-[9px] text-slate-400">
                          <span className="font-mono">{idea.date}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteIdea(idea.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 hover:text-rose-600 p-1 rounded transition-opacity"
                            title="Delete idea"
                            id={`delete-btn-${idea.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 3. Aggregate validation score gauge */}
            <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col items-center" id="card-average-score">
              <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase mb-4 self-start">
                Average Validation Score
              </span>

              {/* Minimalist circular radial chart */}
              <div className="relative w-36 h-36 flex items-center justify-center my-2">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="9"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    fill="none"
                    stroke="url(#averageGaugeGrad)"
                    strokeWidth="9"
                    strokeDasharray={326}
                    strokeDashoffset={326 - (326 * averageScore) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="averageGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#818CF8" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute text-center">
                  <span className="text-3xl font-display font-black text-slate-900 tracking-tight">
                    {averageScore}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 block tracking-widest uppercase mt-0.5">
                    /100
                  </span>
                </div>
              </div>

              <div className="text-center mt-3 text-xs text-slate-500 leading-relaxed">
                Aggregated score across <span className="text-indigo-600 font-bold">{ideas.length} assessed</span> concepts.
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Live Audited Concept Details (8 cols) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeIdea ? (
                <motion.div
                  key={activeIdea.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                  id="results-panel"
                >
                  {/* Title and original description block */}
                  <div className="relative overflow-hidden bg-white border border-slate-200/80 p-6 md:p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.01)]" id="card-results-header">
                    <div className="flex items-center gap-2 mb-3">
                      <Rocket className="w-4.5 h-4.5 text-indigo-500" />
                      <span className="text-[10px] font-mono tracking-widest text-indigo-600 font-bold uppercase">
                        Startup Concept Under Assessment
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 tracking-tight mb-3 leading-snug">
                      {activeIdea.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal italic bg-slate-50 border-l-2 border-indigo-500 p-4 rounded-r-xl">
                      &ldquo;{activeIdea.description}&rdquo;
                    </p>
                  </div>

                  {/* Core KPI metrics: Overall Score, Strengths, Weaknesses, Notes */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Overall Score Card */}
                    <div className="md:col-span-4 bg-white border border-slate-200/80 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between items-center text-center min-h-[310px]" id="card-overall-score">
                      <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                        Overall Score
                      </span>

                      <div className="relative w-36 h-36 flex items-center justify-center my-2">
                        <svg className="w-32 h-32 transform -rotate-90">
                          <circle
                            cx="64"
                            cy="64"
                            r="52"
                            fill="none"
                            stroke="#F8FAFC"
                            strokeWidth="10"
                          />
                          <circle
                            cx="64"
                            cy="64"
                            r="52"
                            fill="none"
                            stroke="url(#conceptGaugeGrad)"
                            strokeWidth="10"
                            strokeDasharray={326}
                            strokeDashoffset={326 - (326 * activeIdea.overallScore) / 100}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                          />
                          <defs>
                            <linearGradient id="conceptGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#4F46E5" />
                              <stop offset="100%" stopColor="#818CF8" />
                            </linearGradient>
                          </defs>
                        </svg>

                        <div className="absolute text-center">
                          <span className="text-3xl font-display font-black text-slate-900 tracking-tight">
                            {activeIdea.overallScore}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 block tracking-widest uppercase mt-0.5">
                            /100
                          </span>
                        </div>
                      </div>

                      <span className={`text-[11px] font-bold tracking-wide px-3 py-1 rounded-full border ${
                        activeIdea.overallScore >= 80 
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : activeIdea.overallScore >= 70
                          ? "bg-indigo-50 text-indigo-700 border-indigo-100"
                          : "bg-amber-50 text-amber-700 border-amber-100"
                      }`}>
                        {activeIdea.potentialLabel}
                      </span>
                    </div>

                    {/* Strengths Card */}
                    <div className="md:col-span-4 bg-white border border-slate-200/80 p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between min-h-[310px]" id="card-strengths">
                      <div>
                        <div className="flex items-center gap-2 mb-4 pb-1 border-b border-slate-100">
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                          <span className="text-xs font-mono font-bold tracking-wider text-emerald-600 uppercase">
                            Strengths
                          </span>
                        </div>

                        <ul className="space-y-3.5">
                          {activeIdea.strengths.map((strength, index) => (
                            <li key={index} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Weaknesses with Notes textbox below */}
                    <div className="md:col-span-4 bg-white border border-slate-200/80 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between min-h-[310px] overflow-hidden" id="card-weaknesses">
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-4 pb-1 border-b border-slate-100">
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                          <span className="text-xs font-mono font-bold tracking-wider text-amber-600 uppercase">
                            Weaknesses
                          </span>
                        </div>

                        <ul className="space-y-3.5">
                          {activeIdea.weaknesses.map((weakness, index) => (
                            <li key={index} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                              <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                              <span>{weakness}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Integrated Notepad area */}
                      <div className="border-t border-slate-100 bg-slate-50/70 p-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                            Notes
                          </span>
                          <span className="text-[8px] font-mono text-slate-400">Auto-saves locally</span>
                        </div>
                        <textarea
                          value={activeIdea.notes || ""}
                          onChange={(e) => handleUpdateNotes(e.target.value)}
                          placeholder="Jot down pivots, next actions, target partner lists..."
                          className="w-full h-16 text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-slate-300 transition-all resize-none font-mono"
                          id="notes-textbox"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Parameters & Score progress bars */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Progress parameters (7 cols) */}
                    <div className="md:col-span-7 bg-white border border-slate-200/80 p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)]" id="card-parameters">
                      <div className="flex items-center gap-2 mb-5">
                        <Layers className="w-4 h-4 text-slate-500" />
                        <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                          Parameters
                        </span>
                      </div>

                      <div className="space-y-4">
                        {/* Market Demand */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Market Demand</span>
                            <span className="font-mono text-indigo-600">{activeIdea.parameters.marketDemand}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.marketDemand * 10}%` }}
                            />
                          </div>
                        </div>

                        {/* Execution Complexity */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Execution Complexity</span>
                            <span className="font-mono text-amber-500">{activeIdea.parameters.executionComplexity}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-amber-500 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.executionComplexity * 10}%` }}
                            />
                          </div>
                        </div>

                        {/* Uniqueness */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Uniqueness</span>
                            <span className="font-mono text-indigo-600">{activeIdea.parameters.uniqueness}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.uniqueness * 10}%` }}
                            />
                          </div>
                        </div>

                        {/* Scalability */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Scalability</span>
                            <span className="font-mono text-indigo-600">{activeIdea.parameters.scalability}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.scalability * 10}%` }}
                            />
                          </div>
                        </div>

                        {/* Monetization */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Monetization</span>
                            <span className="font-mono text-indigo-600">{activeIdea.parameters.monetization}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.monetization * 10}%` }}
                            />
                          </div>
                        </div>

                        {/* Problem Severity */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-slate-700">
                            <span>Problem Severity</span>
                            <span className="font-mono text-indigo-600">{activeIdea.parameters.problemSeverity}/10</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                              style={{ width: `${activeIdea.parameters.problemSeverity * 10}%` }}
                            />
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Overview & Actions (5 cols) */}
                    <div className="md:col-span-5 flex flex-col gap-4 items-stretch">
                      
                      {/* Overview Summary */}
                      <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex-1 flex flex-col justify-between" id="card-overview">
                        <div>
                          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase block mb-2.5">
                            Overview
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed font-normal">
                            {activeIdea.overview}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 text-[9px] text-slate-400 font-medium">
                          Comprehensive evaluation summary updated live.
                        </div>
                      </div>

                      {/* Control Panel / Actions */}
                      <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between gap-4" id="results-control-panel">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500">
                            <Calendar className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-slate-400 uppercase block tracking-wider">
                              Assessed On
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-700 block">
                              {activeIdea.date}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleCopyAnalysis}
                            className="p-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-950 transition-colors shadow-sm cursor-pointer"
                            title="Copy full report"
                            id="copy-report-btn"
                          >
                            {copiedId === activeIdea.id ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={() => handleDeleteIdea(activeIdea.id)}
                            className="p-2.5 rounded-lg bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-400 hover:text-rose-600 transition-colors shadow-sm cursor-pointer"
                            title="Delete entry"
                            id="delete-current-btn"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </motion.div>
              ) : (
                <div className="h-60 flex items-center justify-center bg-white border border-slate-200 rounded-3xl shadow-sm text-slate-400 text-xs italic" id="empty-state">
                  Select or enter an idea to generate diagnostic metrics.
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-slate-200/60 bg-white/50 backdrop-blur-md py-6 text-center text-xs text-slate-400 font-mono">
        ValidateAI &copy; {new Date().getFullYear()} &bull; Professional AI Startup Sandbox &bull; Secure Client-Side Verification Engine
      </footer>

      {/* AI Loading Overlay */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
            id="loading-overlay"
          >
            <div className="max-w-md w-full mx-auto text-center space-y-8 p-6">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse" />
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-slate-950 shadow-xl border border-slate-200">
                  <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-display font-bold text-white tracking-tight">
                  Running Audit Simulation
                </h3>
                <p className="text-xs text-indigo-300 font-mono h-10 flex items-center justify-center max-w-[90%] mx-auto leading-relaxed">
                  <span className="flex items-center gap-2">
                    {steps[analysisStep]}
                  </span>
                </p>
              </div>

              {/* Progress step bars */}
              <div className="flex items-center justify-center gap-1.5">
                {steps.map((_, i) => (
                  <div
                    key={`step-progress-${i}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i <= analysisStep ? "w-8 bg-indigo-500" : "w-2 bg-slate-800"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple Toast Alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2"
            id="toast-notification"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
