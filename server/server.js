
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import githubRoutes from "./routes/github.routes.js";
import leetcodeRoutes from "./routes/leetcode.routes.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use("/api/github", githubRoutes);
app.use("/api/leetcode", leetcodeRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Portfolio API is running",
  });
});


const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
