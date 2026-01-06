const crisisPatterns = require("../data/crisisPatterns.json");

function matchCrisisPattern(selectedTags) {
  return crisisPatterns.find(pattern =>
    pattern.requiredTags.every(tag => selectedTags.includes(tag))
  );
}

module.exports = { matchCrisisPattern };
