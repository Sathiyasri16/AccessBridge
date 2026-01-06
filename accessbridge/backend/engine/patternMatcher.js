export function matchPattern({ confirmedTags, crisisPatterns }) {
  if (!Array.isArray(confirmedTags) || confirmedTags.length === 0) {
    throw new Error("No confirmed tags provided");
  }

  let bestMatch = null;
  let highestScore = -1;

  for (const pattern of crisisPatterns) {
    const { requiredTags = [], optionalTags = [] } = pattern;

    // Rule 1: All required tags must be present
    const hasAllRequired = requiredTags.every((tag) =>
      confirmedTags.includes(tag)
    );

    if (!hasAllRequired) continue;

    // Rule 2: Count optional tag overlap
    const optionalMatchCount = optionalTags.filter((tag) =>
      confirmedTags.includes(tag)
    ).length;

    // Score = required match (base) + optional overlap
    const score = requiredTags.length + optionalMatchCount;

    // Rule 3: highest score wins
    if (score > highestScore) {
      highestScore = score;
      bestMatch = pattern;
    }
  }

  // Rule 4: deterministic failure (handled upstream later)
  if (!bestMatch) {
    throw new Error("No matching crisis pattern found");
  }

  return bestMatch;
}
