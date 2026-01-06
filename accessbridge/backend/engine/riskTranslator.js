export function translateRisks({ patternId, riskHints }) {
  if (!patternId) {
    throw new Error("patternId is required to translate risks");
  }

  if (!Array.isArray(riskHints)) {
    throw new Error("riskHints must be an array");
  }

  const relevantHints = riskHints.filter(
    (hint) => hint.patternId === patternId
  );

  const questions = [];

  for (const item of relevantHints) {
    if (!item.hint || typeof item.hint !== "string") continue;

    const question = convertHintToQuestion(item.hint);
    questions.push(question);
  }

  return questions;
}

function convertHintToQuestion(hint) {
  // Basic deterministic conversion
  // Avoids AI or paraphrasing models

  // Normalize
  let text = hint.trim();

  // Ensure it ends without a period
  if (text.endsWith(".")) {
    text = text.slice(0, -1);
  }

  // Simple framing
  return `Can you clarify whether ${text.toLowerCase()}?`;
}
