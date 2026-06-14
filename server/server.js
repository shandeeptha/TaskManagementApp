 const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");

console.log("Loading Auth Routes...");

app.use("/api/auth", authRoutes);
app.use("/api/task", taskRoutes);

connectDB();

app.get("/", (req, res) => {
  res.send("MY NEW SERVER");
});

app.get("/hello", (req, res) => {
  res.send("Hello Working");
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});