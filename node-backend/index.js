require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
connectDB();
const restaurantRoutes = require("./routes/restaurantRoutes");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");//ye hum banaye hai 

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true // Ye token/cookies allow karne ke liye zaroori hai
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/contact", contactRoutes);//ye hum banaye hai


app.get("/", (req, res) => {
  res.send("Restaurant Recommendation API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});