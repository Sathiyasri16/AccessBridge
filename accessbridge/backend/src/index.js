const express = require("express");
const cors = require("cors");
const crisisRoutes = require("./routes/crisisRoutes");
const assembleBundleRoute = require("./routes/assembleBundle");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "AccessBridge backend is running",
  });
});

// Existing routes
app.use("/api/crisis", crisisRoutes);

// New orchestration route
app.use("/api", assembleBundleRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
