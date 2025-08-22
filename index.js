import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import fileRoutes from "./routes/fileRoutes.js";

dotenv.config();

console.log("Loaded SUPABASE_URL:", process.env.SUPABASE_URL);
console.log("Loaded KEY:", process.env.SUPABASE_SERVICE_ROLE_KEY);

const app = express();
const PORT = process.env.PORT || 5000;  // Define PORT here

app.use(cors());
app.use(express.json());

app.use("/api/files", fileRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/api/message", (req, res) => {
  res.json({ text: "Hello from backend!" });
});

// Listen only once
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
