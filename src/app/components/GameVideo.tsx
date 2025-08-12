"use client";
import React from "react";

export default function GameVideo({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="w-full max-w-4xl bg-black rounded overflow-hidden">
        <div className="relative pb-[56.25%]">
          <iframe
            src={url}
            className="absolute inset-0 w-full h-full"
            title="game-video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="p-3 text-right bg-black">
          <button
            onClick={onClose}
            className="bg-white text-black px-3 py-1 rounded"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
