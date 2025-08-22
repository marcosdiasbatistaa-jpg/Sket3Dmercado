"use client";
import { useEffect, useState } from "react";
import Button from "@/components/ui/button";

export default function SuccessPage() {
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [status, setStatus] = useState("Verificando pagamento...");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("payment_id");

    if (orderId) {
      fetch(`/api/downloads/${orderId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.downloadUrl) {
            setDownloadUrl(data.downloadUrl);
            setStatus("Pagamento confirmado! Pronto para baixar.");
          } else if (data.error) {
            setStatus("Pagamento ainda não confirmado. Atualize em alguns segundos.");
          }
        })
        .catch(() => setStatus("Erro ao verificar pagamento."));
    } else {
      setStatus("ID de pagamento não encontrado.");
    }
  }, []);

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Pagamento</h1>
      <p className="mb-6">{status}</p>
      {downloadUrl && (
        <a href={downloadUrl} download>
          <Button>Baixar Modelo 3D</Button>
        </a>
      )}
    </div>
  );
}