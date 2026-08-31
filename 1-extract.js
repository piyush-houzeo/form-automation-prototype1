const fs = require('fs');
const { PDFParse } = require('pdf-parse');

// ==== EDIT THESE ====
const filePath = "Florence_Darlington__Pee_Dee_MLS__Land_3 1 (1).pdf";

// Choose ONE of these three styles:
// 1) All pages:              const pagesToExtract = [];
// 2) Specific pages:         const pagesToExtract = [1, 3, 5];
// 3) A range of pages:       const pagesToExtract = range(1, 4); // pages 1 through 4

const pagesToExtract = [];
// =====================    

function range(start, end) {
  const pages = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
}

async function extractPdfText(filePath, pages) {
  const dataBuffer = fs.readFileSync(filePath);
  const parser = new PDFParse({ data: dataBuffer });

  const options = pages.length > 0 ? { partial: pages } : {};

  const result = await parser.getText(options);
  await parser.destroy();
  return result.text;
}

async function main() {
  const text = await extractPdfText(filePath, pagesToExtract);
  console.log(text);
}

main();

module.exports = { extractPdfText };