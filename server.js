const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config(); // 👈 ye sabse upar hona chahiye

connectDB();


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/mainRoutes"));

const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});