function suggestTagsFromStory(story) {
  const tags = [];
  const text = story.toLowerCase();
  const lowerText = text.toLowerCase();

 

// 🔴 ADD THIS BLOCK
if (
  lowerText.includes("died") ||
  lowerText.includes("death") ||
  lowerText.includes("passed away") ||
  lowerText.includes("lost my father") ||
  lowerText.includes("lost my mother")
) {
  tags.push("death");
}


  if (text.includes("lost job") || text.includes("unemployed")) {
    tags.push("job_loss");
  }

  if (text.includes("college") || text.includes("fees") || text.includes("education")) {
    tags.push("education_risk");
  }

  if (text.includes("hospital") || text.includes("surgery") || text.includes("medical")) {
    tags.push("medical_emergency");
  }

  if (text.includes("rent") || text.includes("evicted") || text.includes("house")) {
    tags.push("rent_stress");
  }

  if (text.includes("care") || text.includes("looking after") || text.includes("dependent")) {
    tags.push("caregiver_burden");
  }

  return tags;
}

module.exports = { suggestTagsFromStory };
