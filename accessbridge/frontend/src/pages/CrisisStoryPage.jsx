import { useState } from "react";
import { analyzeCrisis } from "../services/crisisApi";
import SituationBundlePage from "./SituationBundlePage";
import PrepSheetPage from "./PrepSheetPage";
import StepIndicator from "../components/StepIndicator";


function CrisisStoryPage() {
  const [screen, setScreen] = useState("story");
  const [story, setStory] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

 async function handleContinue() {
  if (!story.trim()) return;

  setLoading(true);

  try {
    const data = await analyzeCrisis(story);
    console.log("Backend response:", data);

    setResult(data);
    setScreen("bundle");
  } catch (error) {
    console.error("Error analyzing crisis:", error);
    alert("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
}



 if (screen === "bundle") {
  if (!result || !result.supports) {
    return <p>Analyzing your situation…</p>;
  }

  return (
    <SituationBundlePage
      result={result}
      onContinue={() => setScreen("prep")}
    />
  );
}


  if (screen === "prep") {
  if (!result || !result.supports) {
    return <p>Preparing checklist…</p>;
  }

  return (
    <PrepSheetPage
      result={result}
      onBack={() => setScreen("bundle")}
    />
  );
}


  return (
    <div style={{ marginTop: "2rem" }}>
      <StepIndicator current={0} />

    <h2>Step 1: Describe your situation</h2>

        <p style={{ color: "#94a3b8", marginBottom: "1.5rem" }}>
  Share what happened in your own words. We only use this to suggest options.
</p>


     <textarea
  placeholder="Describe your situation in your own words..."
  rows={6}
  value={story}
  onChange={(e) => setStory(e.target.value)}
  style={{ width: "100%", padding: "0.75rem" }}
/>


      <button
        onClick={handleContinue}
        disabled={loading}
        style={{ marginTop: "1rem" }}
      >
        {loading ? "Analyzing..." : "Continue"}
      </button>
    </div>
  );
}

export default CrisisStoryPage;
