"use client";

import { useMemo, useState } from "react";
import { Home, ShoppingCart } from "lucide-react";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const models = [
  {
    id: 1,
    name: "Casa Moderna",
    category: "Arquitetura",
    price: 49.9,
    version: "SketchUp 2022+",
    sizeMB: 24.3,
    polys: "~150k faces",
    description:
      "Residência contemporânea com volumetria em balanço, layers organizados e materiais PBR aplicados.",
    images: ["https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop"],
  },
  {
    id: 2,
    name: "Sofá 3 Lugares",
    category: "Móveis",
    price: 19.9,
    version: "SketchUp 2019+",
    sizeMB: 8.6,
    polys: "~35k faces",
    description:
      "Sofá moderno com costuras modeladas, medidas reais e componentes dinâmicos.",
    images: ["https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1200&auto=format&fit=crop"],
  },
  {
    id: 3,
    name: "Carro SUV",
    category: "Veículos",
    price: 29.9,
    version: "SketchUp 2020+",
    sizeMB: 15.2,
    polys: "~90k faces",
    description:
      "Modelo automotivo otimizado para cenas urbanas, rodas como componentes e layers para portas/vidros.",
    images: ["https://images.unsplash.com/photo-1517940310602-85daec0f7c64?q=80&w=1200&auto=format&fit=crop"],
  },
];

export default function Sket3D() {
  const [view, setView] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);

  const categories = useMemo(
    () => ["Todas", ...Array.from(new Set(models.map((m) => m.category)))],
    []
  );

  const filteredModels = models.filter((m) => {
    const okSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const okCat = category === "Todas" || m.category === category;
    return okSearch && okCat;
  });

  const fullCart = cart.map((ci) => ({
    ...ci,
    model: models.find((m) => m.id === ci.id),
  }));
  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const cartTotal = fullCart.reduce((acc, i) => acc + i.model.price * i.qty, 0);

  function addToCart(modelId, qty = 1) {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.id === modelId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...prev, { id: modelId, qty }];
    });
  }

  async function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: fullCart.map((it) => ({
          name: it.model.name,
          qty: it.qty,
          price: it.model.price,
        })),
      }),
    });

    const data = await res.json();
    if (data.init_point) {
      window.location.href = data.init_point;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
      <header className="flex justify-between items-center p-4 shadow-sm bg-white sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={() => setView("home")} className="p-2 rounded-xl hover:bg-gray-100" aria-label="Ir para a home">
            <Home className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-blue-600">Sket3D</h1>
        </div>
        <Button onClick={() => setView("cart")} className="relative">
          <ShoppingCart className="w-4 h-4 mr-2 inline-block" /> Carrinho
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {cartCount}
            </span>
          )}
        </Button>
      </header>

      {/* BARRA DE BUSCA E CATEGORIAS */}
      <section className="p-4 bg-white border-b">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar modelos..."
            className="border rounded-xl px-3 py-2 w-full outline-none"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-xl px-3 py-2"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <div className="text-right md:text-left flex items-center justify-end">
            <span className="font-semibold">Total: R$ {cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      {/* HOME */}
      {view === "home" && (
        <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredModels.map((model) => (
            <Card key={model.id} className="shadow-lg hover:shadow-xl transition cursor-pointer">
              <img src={model.images[0]} alt={model.name} className="rounded-t-2xl aspect-video object-cover" />
              <CardContent>
                <h3 className="text-lg font-semibold">{model.name}</h3>
                <p className="text-sm text-gray-500">{model.category}</p>
                <p className="font-bold mt-2">R$ {model.price.toFixed(2)}</p>
                <Button className="mt-3 w-full" onClick={() => addToCart(model.id)}>
                  Adicionar ao Carrinho
                </Button>
              </CardContent>
            </Card>
          ))}
        </main>
      )}

      {/* CARRINHO / CHECKOUT */}
      {view === "cart" && (
        <div className="max-w-3xl mx-auto p-6">
          <h2 className="text-2xl font-bold mb-4">Seu Carrinho</h2>
          {fullCart.length === 0 && <p className="text-gray-500">Seu carrinho está vazio.</p>}
          {fullCart.map((it) => (
            <div key={it.id} className="flex justify-between bg-white p-3 mb-2 rounded-xl shadow">
              <span>{it.model.name}</span>
              <span>R$ {(it.model.price * it.qty).toFixed(2)}</span>
            </div>
          ))}
          <p className="font-bold mt-4">Total: R$ {cartTotal.toFixed(2)}</p>
          <form onSubmit={handleCheckoutSubmit}>
            <Button type="submit" className="mt-4 w-full">Finalizar com Mercado Pago</Button>
          </form>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-6">
        <p>© {new Date().getFullYear()} Sket3D - Todos os direitos reservados</p>
        <p className="text-sm">Sua biblioteca de modelos SketchUp, pronta para download</p>
      </footer>
    </div>
  );
}