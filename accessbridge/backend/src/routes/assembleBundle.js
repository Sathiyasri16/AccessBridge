import express from "express";
import { assembleSituationBundle } from "../engine/orchestrator.js";

const router = express.Router();

router.post("/assemble-bundle", (req, res) => {
  try {
    const { city, confirmedTags } = req.body;

    if (!city || !Array.isArray(confirmedTags)) {
      return res.status(400).json({
        error: "city and confirmedTags are required",
      });
    }

    const result = assembleSituationBundle({
      city,
      confirmedTags,
    });

    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
});

export default router;
