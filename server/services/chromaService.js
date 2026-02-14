import { ChromaClient } from "chromadb";

const COLLECTION_NAME = "techcorp-docs";

let client;
let collection;

export async function getClient() {
  if (!client) {
    client = new ChromaClient({ path: "http://localhost:8000" });
  }
  return client;
}

export async function getCollection() {
  if (collection) return collection;
  const c = await getClient();
  collection = await c.getOrCreateCollection({ name: COLLECTION_NAME });
  return collection;
}

export async function addDocuments(ids, embeddings, documents, metadatas) {
  const col = await getCollection();
  await col.add({ ids, embeddings, documents, metadatas });
}

export async function queryDocuments(queryEmbedding, nResults = 3) {
  const col = await getCollection();
  return col.query({ queryEmbeddings: [queryEmbedding], nResults });
}

export async function listDocuments() {
  const col = await getCollection();
  const result = await col.get();
  return result;
}

export async function getStatus() {
  try {
    const c = await getClient();
    await c.heartbeat();
    const col = await getCollection();
    const count = await col.count();
    return { connected: true, documentCount: count, collection: COLLECTION_NAME };
  } catch (err) {
    return { connected: false, error: err.message };
  }
}
