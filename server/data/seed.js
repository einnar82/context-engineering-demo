import { chunkText } from "../services/chunkingService.js";
import { embedTexts } from "../services/embeddingService.js";
import { addDocuments, getCollection } from "../services/chromaService.js";

const KNOWLEDGE_BASE = `
COMPANY POLICY DOCUMENT - TechCorp Philippines

Leave Policy:
- Annual Leave: 15 days per year
- Sick Leave: 10 days per year (with medical certificate)
- Emergency Leave: 5 days per year
- Maternity Leave: 105 days (paid)
- Paternity Leave: 7 days (paid)

Work Hours:
- Standard: 9:00 AM - 6:00 PM
- Flexible hours available for senior engineers
- Remote work: 2 days per week allowed

Salary Schedule:
- Junior Developer: ₱35,000 - ₱50,000
- Mid-level Developer: ₱60,000 - ₱90,000
- Senior Developer: ₱100,000 - ₱150,000
- Lead Engineer: ₱160,000 - ₱220,000

Benefits:
- HMO coverage for employee + 2 dependents
- Rice subsidy: ₱2,000/month
- Transportation allowance: ₱3,000/month
- Internet allowance: ₱1,500/month (for remote workers)

Performance Review:
- Conducted twice a year (June and December)
- Merit increase: 5-15% based on performance rating
- Promotion cycle: annually in January

Onboarding:
- 30-day probationary period
- Buddy system assigned for first 90 days
- Equipment provided on Day 1
`.trim();

export async function seedKnowledgeBase() {
  const col = await getCollection();
  const count = await col.count();

  if (count > 0) {
    console.log(`Knowledge base already seeded (${count} chunks). Skipping.`);
    return count;
  }

  const chunks = chunkText(KNOWLEDGE_BASE, "TechCorp Policy Document");
  const texts = chunks.map((c) => c.text);
  const embeddings = await embedTexts(texts);

  const ids = chunks.map((_, i) => `seed-${i}`);
  const metadatas = chunks.map((c) => ({
    source: c.source,
    chunkIndex: c.chunkIndex,
  }));

  await addDocuments(ids, embeddings, texts, metadatas);
  console.log(`Seeded ${chunks.length} chunks into ChromaDB.`);
  return chunks.length;
}
