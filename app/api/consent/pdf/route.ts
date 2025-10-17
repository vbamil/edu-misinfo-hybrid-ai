import { NextResponse } from "next/server";
import { buildConsentPdf } from "@/lib/pdf/consent";

export async function GET() {
  const pdfBytes = await buildConsentPdf();
  return new NextResponse(pdfBytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=consent.pdf"
    }
  });
}
