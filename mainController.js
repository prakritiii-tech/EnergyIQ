const Appliance = require("../models/Appliance");
const {
  calculateUnits,
  calculateBill,
  calculateRating,
  predictNextMonth,
} = require("../utils/calculator");

// SAVE + CALCULATE
const calculateData = async (req, res) => {
  const { appliances } = req.body;

  let totalUnits = 0;
  let applianceData = [];

  for (let item of appliances) {
    const units = calculateUnits(item.power, item.hours, item.days);

    totalUnits += units;

    const saved = await Appliance.create({
      user: req.user.id,
      ...item,
      units,
    });

    applianceData.push({
      name: saved.name,
      units: Math.round(units),
    });
  }

  const bill = calculateBill(totalUnits);
  const { score, rating } = calculateRating(totalUnits);
  const prediction = predictNextMonth(totalUnits);

  const highUsage = applianceData.reduce((prev, curr) =>
    prev.units > curr.units ? prev : curr
  );

  res.json({
    totalUnits: Math.round(totalUnits),
    bill,
    score,
    rating,
    prediction,
    highUsageAppliance: highUsage.name,
    applianceData,
  });
};

// GET SAVED DATA
const getAppliances = async (req, res) => {
  const data = await Appliance.find({ user: req.user.id });
  res.json(data);
};

module.exports = { calculateData, getAppliances };