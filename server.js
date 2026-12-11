import "dotenv/config";
import express from "express";
import "./db.js";
import authRoutes from "./routes/auth.js";
import todoRoutes from "./routes/todos.js";
import requireAuth from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/todos", requireAuth);
app.use("/todos", todoRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Todo API is running" });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  })
});

app.use((err, req, res, next) => {
  console.err(err);
  res.status(500).json({
    error: "Internal server error"
  });
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("SERVER STARTED AT", new Date().toISOString());
});