import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { consentSections, consentTitle } from "@/lib/constants/consent";

export async function buildConsentPdf() {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const margin = 50;
  let cursorY = page.getHeight() - margin;

  page.drawText(consentTitle, {
    x: margin,
    y: cursorY,
    size: 18,
    font,
    color: rgb(0, 0, 0)
  });
  cursorY -= 40;

  for (const section of consentSections) {
    page.drawText(section.heading, {
      x: margin,
      y: cursorY,
      size: 14,
      font
    });
    cursorY -= 20;
    const text = wrapText(section.body, 80);
    for (const line of text) {
      page.drawText(line, { x: margin, y: cursorY, size: 12, font });
      cursorY -= 16;
    }
    cursorY -= 12;
  }

  return pdf.save();
}

function wrapText(text: string, lineLength: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  for (const word of words) {
    if ((currentLine + " " + word).trim().length > lineLength) {
      lines.push(currentLine.trim());
      currentLine = word;
    } else {
      currentLine += ` ${word}`;
    }
  }
  if (currentLine) {
    lines.push(currentLine.trim());
  }
  return lines;
}
