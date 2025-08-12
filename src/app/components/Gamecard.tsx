"use client";
import React, { useState } from "react";
import StarRating from "./StarRating";
import GameGallery from "./GameGallery";
import GameVideo from "./GameVideo";

export default function GameCard({
  game,
  inCart,
  toggleCart,
  changeRating,
}: {
  game: any;
  inCart: boolean;
  toggleCart: () => void;
  changeRating: (v: number) => void;
}) {
  const [showGallery, setShowGallery] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <article className="bg-white rounded shadow p-4">
      <img
        src={game.images[0]}
        alt={game.title}
        className="w-full h-40 object-cover rounded cursor-pointer"
        onClick={() => setShowGallery(true)}
      />
      <h2 className="text-lg font-semibold mt-3">{game.title}</h2>
      <p className="text-sm text-gray-600">{game.genre}</p>
      <p className="mt-2">{game.description}</p>

      <div className="mt-3 flex items-center justify-between">
        <StarRating value={game.rating} onChange={changeRating} />
        <div className="text-lg font-bold">R$ {game.price.toFixed(2)}</div>
      </div>

      <div className="mt-3 flex gap-2">
        {game.video && (
          <button
            className="border px-2 py-1 rounded text-sm"
            onClick={() => setShowVideo(true)}
          >
            Vídeo
          </button>
        )}
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
          onClick={toggleCart}
        >
          {inCart ? "Remover" : "Adicionar"}
        </button>
      </div>

      {showGallery && (
        <GameGallery
          images={game.images}
          onClose={() => setShowGallery(false)}
        />
      )}

      {showVideo && game.video && (
        <GameVideo url={game.video} onClose={() => setShowVideo(false)} />
      )}
    </article>
  );
}

