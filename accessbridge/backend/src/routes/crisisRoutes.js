const express = require("express");
const router = express.Router();

const { analyzeCrisis } = require("../controllers/crisisController");

// IMPORTANT: pass the function reference, do NOT call it
router.post("/analyze", analyzeCrisis);

module.exports = router;
