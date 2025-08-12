"use client"
import React from "react";
import { notFound } from "next/navigation";
import { useGamesStore  } from "../store/useGameStore";
import GameGallery from "../components/GameGallery";
import GameVideo from "../components/GameVideo";
import StarRating from "../components/StarRating";
type Props = { params: { id: string } };

export default function GamePage({ params }: Props) {
  const id = Number(params.id);
  const { games, toggleCart, cart, changeRating } = useGamesStore();

  const game = games.find((g) => g.id === id);
  if (!game) return notFound();

  const inCart = cart.some((c: { id: number }) => c.id === game.id);
  const [showGallery, setShowGallery] = React.useState(false);
  const [showVideo, setShowVideo] = React.useState(false);

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img src={game.images[0]} className="w-full h-64 object-cover rounded" />
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-1 border rounded" onClick={()=>setShowGallery(true)}>Ver fotos</button>
              {game.video && <button className="px-3 py-1 border rounded" onClick={()=>setShowVideo(true)}>Ver vídeo</button>}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold">{game.title}</h1>
            <p className="text-sm text-gray-600">{game.genre}</p>
            <p className="mt-3">{game.description}</p>

            <div className="mt-4 flex items-center justify-between">
              <StarRating value={game.rating} onChange={(v)=>changeRating(game.id, v)} />
              <div className="text-2xl font-bold">R$ {game.price.toFixed(2)}</div>
            </div>

            <div className="mt-4">
              <button onClick={()=>toggleCart(game)} className={`px-4 py-2 rounded ${inCart ? "bg-red-500 text-white" : "bg-blue-600 text-white"}`}>
                {inCart ? "Remover do carrinho" : "Adicionar ao carrinho"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showGallery && <GameGallery images={game.images} onClose={()=>setShowGallery(false)} />}
      {showVideo && game.video && <GameVideo url={game.video} onClose={()=>setShowVideo(false)} />}
    </main>
  );
}
