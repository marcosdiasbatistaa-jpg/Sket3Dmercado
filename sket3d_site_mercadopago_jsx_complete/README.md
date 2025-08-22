# Sket3D + Mercado Pago (JSX, Next.js App Router)

## Como rodar
1) `npm install`
2) preencha `.env.local` com sua `MP_ACCESS_TOKEN` e `NEXT_PUBLIC_URL`
3) `npm run dev`

## Fluxo
- `/app/page.jsx` lista produtos e faz checkout (POST /api/checkout)
- Mercado Pago redireciona para `/success?payment_id=...`
- Mercado Pago envia webhook para `/api/webhook` -> marca pedido pago (em memória)
- `/success` chama `/api/downloads/[id]` e libera o link quando `approved`