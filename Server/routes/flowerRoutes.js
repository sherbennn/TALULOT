const express = require("express");
const Flower = require("../models/Flower");

const router = express.Router();

// Get all flowers
router.get("/", async (req, res) => {
  try {
    const flowers = await Flower.find();
    res.json(flowers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add flower
router.post("/", async (req, res) => {
  try {
    const flower = await Flower.create(req.body);
    res.status(201).json(flower);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;