const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 50;

export function chunkText(text, sourceName = "unknown") {
  const words = text.split(/\s+/);
  const chunks = [];

  for (let i = 0; i < words.length; i += CHUNK_SIZE - CHUNK_OVERLAP) {
    const chunk = words.slice(i, i + CHUNK_SIZE).join(" ");
    if (chunk.trim().length === 0) continue;
    chunks.push({
      text: chunk,
      source: sourceName,
      chunkIndex: chunks.length,
    });
  }

  return chunks;
}
