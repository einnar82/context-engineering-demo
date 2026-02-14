import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Support VITE_OPENAI_API_KEY as fallback
if (!process.env.OPENAI_API_KEY && process.env.VITE_OPENAI_API_KEY) {
  process.env.OPENAI_API_KEY = process.env.VITE_OPENAI_API_KEY;
}
import express from "express";
import cors from "cors";
import ragRouter from "./routes/rag.js";
import { seedKnowledgeBase } from "./data/seed.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/rag", ragRouter);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);

  try {
    await seedKnowledgeBase();
  } catch (err) {
    console.error("Failed to seed knowledge base:", err.message);
    console.error("Make sure ChromaDB is running: docker compose up -d");
  }
});
