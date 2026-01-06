function StepIndicator({ current }) {
  const steps = ["Describe", "Supports", "Prep"];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "2rem",
      }}
    >
      {steps.map((step, i) => (
        <div
          key={step}
          style={{
            flex: 1,
            textAlign: "center",
            padding: "0.5rem",
            borderBottom:
              current === i
                ? "3px solid #38bdf8"
                : "1px solid #334155",
            color: current === i ? "#e5e7eb" : "#94a3b8",
            fontWeight: current === i ? "600" : "400",
          }}
        >
          Step {i + 1}: {step}
        </div>
      ))}
    </div>
  );
}

export default StepIndicator;
