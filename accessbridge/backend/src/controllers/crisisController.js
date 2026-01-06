const crisisPatterns = require("../data/crisisPatterns.json");
const supportOptions = require("../data/supportOptions.json");
const bundleTemplates = require("../data/bundleTemplates.json");
const { suggestTagsFromStory } = require("../services/tagSuggester");

function analyzeCrisis(req, res) {
  const { story } = req.body;

  if (!story || !story.trim()) {
    return res.status(400).json({ error: "story text is required" });
  }

  const tags = suggestTagsFromStory(story);

  const pattern = crisisPatterns.find(p =>
    p.requiredTags.every(tag => tags.includes(tag))
  );

  if (!pattern) {
    return res.json({
      pattern: { description: "We could not clearly classify this situation yet" },
      supports: []
    });
  }

  const bundle = bundleTemplates.find(
    b => b.patternId === pattern.id
  );

  const supports = bundle
    ? supportOptions.filter(s => bundle.supportIds.includes(s.id))
    : [];

  return res.json({ pattern, supports });
}

module.exports = { analyzeCrisis };
