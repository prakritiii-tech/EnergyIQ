const calculateUnits = (power, hours, days) =>
  (power * hours * days) / 1000;

const calculateBill = (units) => units * 8;

const calculateRating = (units) => {
  const ideal = 150;
  const score = (ideal / units) * 100;

  let rating = 1;
  if (score >= 90) rating = 5;
  else if (score >= 70) rating = 4;
  else if (score >= 50) rating = 3;
  else if (score >= 30) rating = 2;

  return { score: Math.round(score), rating };
};

const predictNextMonth = (units) => {
  const predictedUnits = units * 1.05;
  return {
    predictedUnits: Math.round(predictedUnits),
    predictedBill: Math.round(predictedUnits * 8),
  };
};

module.exports = {
  calculateUnits,
  calculateBill,
  calculateRating,
  predictNextMonth,
};