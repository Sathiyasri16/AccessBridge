function PrepSheetPage({ result, onBack }) {
  // Merge & deduplicate documents
  const documents = Array.from(
    new Set(
      result.supports.flatMap((support) => support.documents || [])
    )
  );

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Preparation Checklist</h2>

      <p style={{ marginBottom: "1rem" }}>
        <strong>Situation:</strong>{" "}
        {result.pattern?.description}
      </p>

      <h3>Documents to prepare</h3>
      <ul>
        {documents.map((doc) => (
          <li key={doc}>{doc}</li>
        ))}
      </ul>

      <h3 style={{ marginTop: "1.5rem" }}>
        Questions to ask
      </h3>

      {result.supports.map((support) => (
        <div key={support.id} style={{ marginBottom: "1rem" }}>
          <strong>{support.title}</strong>
          <ul>
            {(support.questions || []).map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      ))}

      <button onClick={onBack} style={{ marginTop: "1.5rem" }}>
        Back to supports
      </button>
    </div>
  );
}

export default PrepSheetPage;
