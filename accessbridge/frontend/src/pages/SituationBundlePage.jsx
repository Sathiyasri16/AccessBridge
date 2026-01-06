import StepIndicator from "../components/StepIndicator";

function SituationBundlePage({ result, onContinue }) {
    
  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Recommended Supports</h2>

      <p>{result.pattern?.description}</p>

      <ul>
        {result.supports.map((support) => (
          <li key={support.id} style={{ marginBottom: "1rem" }}>
            <strong>{support.title}</strong>
            <br />
            First step: {support.firstStep}
          </li>
        ))}
      </ul>

      <button onClick={onContinue}>
        Prepare checklist
      </button>
    </div>
  );
}

export default SituationBundlePage;
