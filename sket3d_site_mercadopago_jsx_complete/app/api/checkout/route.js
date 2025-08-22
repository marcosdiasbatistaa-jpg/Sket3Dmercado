import { NextResponse } from "next/server";
import mercadopago from "mercadopago";

mercadopago.configure({
  access_token: process.env.MP_ACCESS_TOKEN,
});

export async function POST(req) {
  try {
    const body = await req.json();

    const preference = await mercadopago.preferences.create({
      items: body.items.map((item) => ({
        title: item.name,
        quantity: item.qty,
        unit_price: item.price,
        currency_id: "BRL",
      })),
      back_urls: {
        success: `${process.env.NEXT_PUBLIC_URL}/success`,
        failure: `${process.env.NEXT_PUBLIC_URL}/failure`,
        pending: `${process.env.NEXT_PUBLIC_URL}/pending`,
      },
      auto_return: "approved",
      notification_url: `${process.env.NEXT_PUBLIC_URL}/api/webhook`,
    });

    return NextResponse.json({ init_point: preference.body.init_point });
  } catch (err) {
    console.error("Erro ao criar preferência:", err);
    return NextResponse.json({ error: "Erro ao criar preferência" }, { status: 500 });
  }
}