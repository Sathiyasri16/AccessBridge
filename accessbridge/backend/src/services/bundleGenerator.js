const bundleTemplates = require("../data/bundleTemplates.json");
const supportOptions = require("../data/supportOptions.json");

function generateSupportBundle(patternId) {
  const bundle = bundleTemplates.find(
    b => b.patternId === patternId
  );

  if (!bundle) return [];

  return supportOptions.filter(option =>
    bundle.supportIds.includes(option.id)
  );
}

module.exports = { generateSupportBundle };
