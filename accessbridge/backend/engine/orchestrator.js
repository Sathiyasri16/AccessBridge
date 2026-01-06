import crisisPatterns from "../data/crisisPatterns.json" assert { type: "json" };
import supportOptions from "../data/supportOptions.json" assert { type: "json" };
import bundleTemplates from "../data/bundleTemplates.json" assert { type: "json" };
import riskHints from "../data/riskHints.json" assert { type: "json" };

import { matchPattern } from "./patternMatcher.js";
import { assembleSupports } from "./supportAssembler.js";
import { mergeDocuments } from "./documentMerger.js";
import { translateRisks } from "./riskTranslator.js";

export function assembleSituationBundle({ city, confirmedTags }) {
  // 1. Match crisis pattern
  const matchedPattern = matchPattern({
    confirmedTags,
    crisisPatterns,
  });

  // 2. Assemble supports
  const supports = assembleSupports({
    pattern: matchedPattern,
    supportOptions,
    bundleTemplates,
  });

  // 3. Merge documents
  const mergedDocuments = mergeDocuments(supports);

  // 4. Translate risk hints
  const questionsToAsk = translateRisks({
    patternId: matchedPattern.id,
    riskHints,
  });

  // 5. Final response (NO eligibility language)
  return {
    situationBundle: {
      pattern: {
        id: matchedPattern.id,
        label: matchedPattern.label,
        description: matchedPattern.description,
      },
      supports,
      mergedDocuments,
      questionsToAsk,
    },
    disclaimer:
      "These are worth exploring options, not eligibility or approval decisions. Please confirm details with official offices or counselors.",
  };
}
