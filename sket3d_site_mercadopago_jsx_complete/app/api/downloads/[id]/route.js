import { NextResponse } from "next/server";
import { isPaid } from "@/lib/db";

export async function GET(req, { params }) {
  const { id } = params;

  if (!isPaid(id)) {
    return NextResponse.json({ error: "Pagamento não confirmado" }, { status: 403 });
  }

  // Troque pelo seu link real (ex.: URL assinada da S3)
  return NextResponse.json({
    downloadUrl: "https://example.com/arquivos/modelo.skp",
  });
}