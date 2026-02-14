import { Router } from "express";
import multer from "multer";
import { ragQuery } from "../services/ragPipeline.js";
import { chunkText } from "../services/chunkingService.js";
import { embedTexts } from "../services/embeddingService.js";
import { addDocuments, listDocuments, getStatus } from "../services/chromaService.js";
import { extractTextFromPdf } from "../utils/pdfParser.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// POST /api/rag/query
router.post("/query", async (req, res) => {
  try {
    const { question, nResults } = req.body;
    if (!question) return res.status(400).json({ error: "question is required" });

    const result = await ragQuery(question, nResults || 3);
    res.json(result);
  } catch (err) {
    console.error("RAG query error:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/rag/upload
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { originalname, mimetype, buffer } = req.file;
    let text;

    if (mimetype === "application/pdf") {
      text = await extractTextFromPdf(buffer);
    } else {
      text = buffer.toString("utf-8");
    }

    if (!text.trim()) return res.status(400).json({ error: "File is empty" });

    const chunks = chunkText(text, originalname);
    const texts = chunks.map((c) => c.text);
    const embeddings = await embedTexts(texts);

    const ids = chunks.map((_, i) => `upload-${Date.now()}-${i}`);
    const metadatas = chunks.map((c) => ({
      source: c.source,
      chunkIndex: c.chunkIndex,
    }));

    await addDocuments(ids, embeddings, texts, metadatas);

    res.json({
      message: `Uploaded and indexed ${chunks.length} chunks from "${originalname}"`,
      chunksAdded: chunks.length,
      fileName: originalname,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rag/documents
router.get("/documents", async (_req, res) => {
  try {
    const result = await listDocuments();
    // Group by source
    const sourceMap = {};
    (result.metadatas || []).forEach((meta, i) => {
      const source = meta?.source || "unknown";
      if (!sourceMap[source]) {
        sourceMap[source] = { source, chunks: 0, id: result.ids?.[i] };
      }
      sourceMap[source].chunks++;
    });
    res.json({ documents: Object.values(sourceMap), totalChunks: result.ids?.length || 0 });
  } catch (err) {
    console.error("List documents error:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rag/status
router.get("/status", async (_req, res) => {
  try {
    const status = await getStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
});

export default router;
