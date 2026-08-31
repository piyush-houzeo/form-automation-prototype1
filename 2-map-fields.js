const { extractPdfText } = require('./1-extract');
const { askAI } = require('./ai');

async function mapFields(pdfText) {
  const prompt = `Read the following text extracted from an MLS listing form PDF.

Identify EVERY field a person would need to fill in. Be strictly faithful to
the source text — do NOT invent, guess, or add any field that does not
literally appear in the text below. If you are unsure whether something is a
field, leave it out rather than guessing.

For each field, output an object with:
- "label": the exact original field label text, copied exactly as written
- "section": the section heading this field appears under in the source text
  (e.g. "General Information", "Financing"). Use "Unlabeled" if none is present.
- "type": one of "text", "checkbox", or "dropdown"
- "required": true or false (true if marked with an asterisk or similar)
- "category": if part of a checkbox group (like "Utilities"), name the group
  here, otherwise leave this out

Respond with ONLY a valid JSON array, no explanation, no markdown formatting.

PDF TEXT:
${pdfText}`;

  const rawResponse = await askAI(prompt);

  // Gemini sometimes wraps JSON in ```json ... ``` — strip that if present
  const cleaned = rawResponse.replace(/```json/g, '').replace(/```/g, '').trim();

  return JSON.parse(cleaned);
}

async function main() {
  const pdfText = await extractPdfText("Florence_Darlington__Pee_Dee_MLS__Land_3 1 (1).pdf", []);
  const fields = await mapFields(pdfText);

  console.log(`Found ${fields.length} fields:\n`);
  console.log(JSON.stringify(fields, null, 2));
}

main();
