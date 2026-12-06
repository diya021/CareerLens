
import { PDFParse } from "pdf-parse";

export async function extractTextFromPDF(fileBuffer) {
  if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
    throw new Error("Invalid PDF file.");
  }

  const parser = new PDFParse({
    data: fileBuffer
  });

  try {
    const result = await parser.getText();

    const extractedText = result.text.trim();

    if (!extractedText) {
      throw new Error(
        "No readable text found in PDF. The file may be scanned."
      );
    }

    return extractedText;

  } finally {
    await parser.destroy();
  }
}
