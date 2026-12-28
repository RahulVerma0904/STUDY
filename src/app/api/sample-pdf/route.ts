import { NextRequest, NextResponse } from "next/server";

function escapePdfText(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "StudySetu Sample Material").slice(0, 70);
  const subtitle = (searchParams.get("subtitle") || "StudySetu - 9th & 10th").slice(0, 70);

  const streamContent = [
    "BT",
    "/F1 20 Tf",
    "50 740 Td",
    `(${escapePdfText("StudySetu - 9th & 10th")}) Tj`,
    "/F1 15 Tf",
    "0 -36 Td",
    `(${escapePdfText(title)}) Tj`,
    "/F1 11 Tf",
    "0 -24 Td",
    `(${escapePdfText(subtitle)}) Tj`,
    "0 -32 Td",
    "(This is a sample PDF generated locally so you can test preview and download.) Tj",
    "0 -20 Td",
    "(Once you connect Supabase and upload real PDFs from /admin, those PDFs) Tj",
    "0 -16 Td",
    "(will appear here automatically.) Tj",
    "ET",
  ].join("\n");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="studysetu-sample.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
