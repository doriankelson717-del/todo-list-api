import "dotenv/config";
import express from "express";
import "./db.js";
import authRoutes from "./routes/auth.js";
import requireAuth from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/auth", authRoutes);

app.use("/todos", requireAuth);

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Todo API is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});