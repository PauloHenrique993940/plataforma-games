"use client";
import React, { useState } from "react";

export default function GameGallery({
  images,
  onClose,
}: {
  images: string[];
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded max-w-3xl w-full p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold">Galeria</h3>
          <button onClick={onClose} className="text-sm px-2 py-1">
            Fechar
          </button>
        </div>

        <div className="mb-3">
          <img
            src={images[index]}
            alt={`imagem-${index}`}
            className="w-full h-80 object-cover rounded"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="px-3 py-1 border rounded"
          >
            Anterior
          </button>
          <button
            disabled={index === images.length - 1}
            onClick={() => setIndex((i) => Math.min(images.length - 1, i + 1))}
            className="px-3 py-1 border rounded"
          >
            Próximo
          </button>

          <div className="ml-auto flex gap-2">
            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                onClick={() => setIndex(i)}
                className={`w-20 h-12 object-cover rounded cursor-pointer ${
                  i === index ? "ring-2 ring-blue-500" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
