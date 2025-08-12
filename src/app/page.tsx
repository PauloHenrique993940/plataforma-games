"use client";
import React, { useState, useEffect } from "react";
import GameFilter from "./components/GameFilter";
import GameCard from "./components/Gamecard";
import DeliveryOptions from "./components/DeliveryOptions";
import PaymentForm from "./components/PaymentForm";

type Game = {
  id: number;
  title: string;
  description: string;
  genre: string;
  rating: number;
  price: number;
  images: string[];
  video?: string;
};

const allGames: Game[] = [
  {
    id: 1,
    title: "Jogo 1",
    description: "Descrição do Jogo 1",
    genre: "Ação",
    rating: 4.5,
    price: 59.9,
    images: ["/img1.jpg", "/img2.jpg"],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Jogo 2",
    description: "Descrição do Jogo 2",
    genre: "Aventura",
    rating: 3.8,
    price: 39.9,
    images: ["/img3.jpg", "/img4.jpg"],
  },
];

export default function StorePage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [minRating, setMinRating] = useState(0);
  const [filteredGames, setFilteredGames] = useState<Game[]>(allGames);
  const [cart, setCart] = useState<Game[]>([]);
  const [ratings, setRatings] = useState<Record<number, number>>(
    Object.fromEntries(allGames.map((g) => [g.id, g.rating]))
  );
  const [deliveryMethod, setDeliveryMethod] = useState("digital");
  const [stage, setStage] = useState<
    "browse" | "checkout" | "payment" | "success"
  >("browse");

  useEffect(() => {
    let filtered = allGames;

    if (genre !== "Todos") {
      filtered = filtered.filter((g) => g.genre === genre);
    }
    if (query) {
      filtered = filtered.filter((g) =>
        g.title.toLowerCase().includes(query.toLowerCase())
      );
    }
    filtered = filtered.filter((g) => (ratings[g.id] ?? g.rating) >= minRating);

    setFilteredGames(filtered);
  }, [query, genre, minRating, ratings]);

  const genres = ["Todos", ...Array.from(new Set(allGames.map((g) => g.genre)))];

  function toggleCart(game: Game) {
    if (cart.find((g) => g.id === game.id)) {
      setCart((c) => c.filter((g) => g.id !== game.id));
    } else {
      setCart((c) => [...c, game]);
    }
  }

  function changeRating(gameId: number, newRating: number) {
    setRatings((r) => ({ ...r, [gameId]: newRating }));
  }

  const total = cart.reduce((sum, g) => sum + g.price, 0);

  function onPaymentSuccess() {
    setCart([]);
    setStage("success");
  }

  return (
    <main className="min-h-screen p-6 bg-gray-50 max-w-6xl mx-auto">
      {stage === "browse" && (
        <>
          <GameFilter
            query={query}
            setQuery={setQuery}
            genre={genre}
            setGenre={setGenre}
            minRating={minRating}
            setMinRating={setMinRating}
            genres={genres}
          />
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={{ ...game, rating: ratings[game.id] ?? game.rating }}
                inCart={!!cart.find((g) => g.id === game.id)}
                toggleCart={() => toggleCart(game)}
                changeRating={(v) => changeRating(game.id, v)}
              />
            ))}
          </section>
          {cart.length > 0 && (
            <aside className="fixed bottom-4 right-4 bg-white rounded shadow p-4 w-80">
              <h2 className="font-bold mb-2">Carrinho ({cart.length})</h2>
              <ul className="mb-2 max-h-40 overflow-auto">
                {cart.map((g) => (
                  <li key={g.id} className="flex justify-between">
                    <span>{g.title}</span>
                    <button
                      className="text-red-500 hover:underline"
                      onClick={() => toggleCart(g)}
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>
              <div className="font-bold mb-2">Total: R$ {total.toFixed(2)}</div>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded w-full"
                onClick={() => setStage("checkout")}
              >
                Finalizar compra
              </button>
            </aside>
          )}
        </>
      )}
      {stage === "checkout" && (
        <>
          <h1 className="text-2xl font-bold mb-4">Escolha a forma de entrega</h1>
          <DeliveryOptions value={deliveryMethod} onChange={setDeliveryMethod} />
          <div className="mt-4 flex gap-4">
            <button
              className="bg-gray-300 px-4 py-2 rounded"
              onClick={() => setStage("browse")}
            >
              Voltar
            </button>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded"
              onClick={() => setStage("payment")}
            >
              Próximo
            </button>
          </div>
        </>
      )}
      {stage === "payment" && (
        <>
          <h1 className="text-2xl font-bold mb-4">Pagamento</h1>
          <PaymentForm total={total} onSuccess={onPaymentSuccess} />
          <div className="mt-4">
            <button
              className="bg-gray-300 px-4 py-2 rounded"
              onClick={() => setStage("checkout")}
            >
              Voltar
            </button>
          </div>
        </>
      )}
      {stage === "success" && (
        <div className="bg-white p-8 rounded shadow text-center max-w-lg mx-auto">
          <h1 className="text-2xl font-bold mb-3">
            Compra realizada com sucesso 🎉
          </h1>
          <p className="mb-6">
            Obrigado pela compra! Em breve você receberá as instruções de entrega.
          </p>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => setStage("browse")}
          >
            Voltar à loja
          </button>
        </div>
      )}
    </main>
  );
}

