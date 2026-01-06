export function mergeDocuments(supports) {
  if (!Array.isArray(supports)) {
    throw new Error("Supports must be an array for document merging");
  }

  const merged = [];
  const seen = new Set();

  for (const support of supports) {
    const docs = support.documents;

    if (!Array.isArray(docs)) continue;

    for (const doc of docs) {
      if (typeof doc !== "string") continue;

      if (!seen.has(doc)) {
        seen.add(doc);
        merged.push(doc);
      }
    }
  }

  return merged;
}
