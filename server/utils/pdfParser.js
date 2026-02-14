import pdf from "pdf-parse/lib/pdf-parse.js";

export async function extractTextFromPdf(buffer) {
  const data = await pdf(buffer);
  return data.text;
}
