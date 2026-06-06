const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const {
  calculateData,
  getAppliances,
} = require("../controller/mainController");

router.post("/calculate", protect, calculateData);
router.get("/appliances", protect, getAppliances);

module.exports = router;