import { useNavigate, useParams } from "react-router-dom";
import { reviewIdeas } from "../data/reviewIdeas";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

function ReviewIdea() {
  const { id } = useParams();
  const navigate = useNavigate();

  const idea = reviewIdeas.find(
    (idea) => idea.id === Number(id)
  );

  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant",
    });
    }, []);

  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold">Idea not found.</h1>
      </div>
    );
  }


  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 pb-12 space-y-8">
        <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-medium"
        >
        <ArrowLeft size={18} />
        Back to Community
        </button>

      {/* Card 1 - Overview */}

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h1 className="text-3xl font-bold text-slate-900">
          {idea.title}
        </h1>

        <p className="mt-2 text-slate-500">
          {idea.tagline}
        </p>

        <div className="mt-6">
          <span className="rounded-full bg-violet-100 text-violet-700 px-4 py-2 text-sm font-medium">
            {idea.reviewMode}
          </span>
        </div>

      </div>

      {/* Card 2 - Founder's Idea */}

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-semibold mb-8">
          The Founder's Idea
        </h2>

        <div className="space-y-8">

          <div>
            <h3 className="font-semibold text-slate-900">
              Problem
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              {idea.problem}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Solution
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              {idea.solution}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Target Audience
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              {idea.targetAudience}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Current Stage
            </h3>

            <p className="mt-2 text-slate-600 leading-7">
              {idea.currentStage}
            </p>
          </div>

        </div>

      </div>

      {/* Card 3 - Questions from Founder */}

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-semibold">
          Questions from the Founder
        </h2>

        <p className="mt-2 text-slate-500">
          The founder specifically wants your feedback on the following:
        </p>

        <div className="mt-8 space-y-6">

          {idea.founderQuestions.map((question, index) => (

            <div key={index}>

              <label className="block font-medium text-slate-900 mb-2">
                {question}
              </label>

              <textarea
                rows={4}
                className="w-full rounded-xl border border-slate-200 p-4 focus:outline-none focus:ring-2 focus:ring-violet-500"
                placeholder="Write your thoughts..."
              />

            </div>

          ))}

        </div>

      </div>

      {/* Card 4 - Reality Check Questions */}

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-semibold">
          Reality Check Questions
        </h2>

        <p className="mt-2 text-slate-500">
          These questions help us generate valuable insights for the founder.
        </p>

        <div className="mt-8 space-y-8">

          <div>
            <h3 className="font-medium mb-3">
              Would you personally use this product?
            </h3>

            <div className="flex gap-6">
              <label><input type="radio" name="use" /> Yes</label>
              <label><input type="radio" name="use" /> No</label>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">
              Have you personally experienced this problem?
            </h3>

            <div className="flex gap-6">
              <label><input type="radio" name="problem" /> Yes</label>
              <label><input type="radio" name="problem" /> No</label>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">
              What would you recommend the founder?
            </h3>

            <select className="w-full rounded-xl border border-slate-200 p-3">
              <option>Continue Building</option>
              <option>Validate More Before Building</option>
              <option>Pivot the Idea</option>
              <option>Stop Pursuing the Idea</option>
            </select>
          </div>

          <div>
            <h3 className="font-medium mb-3">
              Do you think the founder needs to improve the idea and validate more?
            </h3>

            <div className="flex gap-6">
              <label><input type="radio" name="validate" /> Yes</label>
              <label><input type="radio" name="validate" /> No</label>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3">
              If you were an early-stage investor, would you invest based on this pitch?
            </h3>

            <div className="flex gap-6">
              <label><input type="radio" name="invest" /> Yes</label>
              <label><input type="radio" name="invest" /> No</label>
            </div>
          </div>
          

        </div>

      </div>

      <button className="w-full rounded-xl bg-slate-900 py-4 text-white font-semibold hover:bg-slate-800 transition">
        Submit Reality Check
      </button>

    </div>
  );
}

export default ReviewIdea;