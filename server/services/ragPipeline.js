import OpenAI from "openai";
import { embedText } from "./embeddingService.js";
import { queryDocuments } from "./chromaService.js";

let openai;
function getClient() {
  if (!openai) openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return openai;
}

export async function ragQuery(question, nResults = 3) {
  // 1. Embed the question
  const queryEmbedding = await embedText(question);

  // 2. Retrieve top-K chunks from ChromaDB
  const results = await queryDocuments(queryEmbedding, nResults);

  const sources = (results.documents?.[0] || []).map((doc, i) => ({
    text: doc,
    source: results.metadatas?.[0]?.[i]?.source || "unknown",
    chunkIndex: results.metadatas?.[0]?.[i]?.chunkIndex ?? i,
    similarity: results.distances?.[0]?.[i] != null
      ? 1 - results.distances[0][i]
      : null,
  }));

  // 3. Build prompt with retrieved context
  const contextBlock = sources.map((s, i) => `[Source ${i + 1}: ${s.source}]\n${s.text}`).join("\n\n");

  const systemPrompt = `You are a helpful HR assistant for TechCorp Philippines. Answer questions using ONLY the provided context. If the context doesn't contain the answer, say so clearly. Always cite which source you used.`;

  const userPrompt = `Context:\n${contextBlock}\n\nQuestion: ${question}`;

  // 4. Call GPT-4o for answer generation
  const completion = await getClient().chat.completions.create({
    model: "gpt-4o",
    max_tokens: 1000,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const answer = completion.choices[0].message.content;

  return { answer, sources, model: "gpt-4o" };
}
