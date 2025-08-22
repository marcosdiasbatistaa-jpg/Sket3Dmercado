import { NextResponse } from "next/server";
import mercadopago from "mercadopago";
import { markPaid } from "@/lib/db";

mercadopago.configure({
  access_token: process.env.MP_ACCESS_TOKEN,
});

export async function POST(req) {
  try {
    const data = await req.json();

    if (data.type === "payment" && data.data?.id) {
      const payment = await mercadopago.payment.findById(data.data.id);

      if (payment.body.status === "approved") {
        const orderId = String(payment.body.id);
        markPaid(orderId); // ✅ marca como pago
        console.log("Pagamento aprovado:", orderId);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Erro no webhook:", err);
    return NextResponse.json({ error: "Erro no webhook" }, { status: 500 });
  }
}