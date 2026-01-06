export async function analyzeCrisis(storyText) {
  const response = await fetch("http://localhost:5000/api/crisis/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ story: storyText }),
  });

  return response.json();
}
