"use client";
import React from "react";

export default function GameFilter({
  query,
  setQuery,
  genre,
  setGenre,
  minRating,
  setMinRating,
  genres,
}: {
  query: string;
  setQuery: (v: string) => void;
  genre: string;
  setGenre: (v: string) => void;
  minRating: number;
  setMinRating: (v: number) => void;
  genres: string[];
}) {
  return (
    <section className="bg-white p-4 rounded shadow grid grid-cols-1 md:grid-cols-3 gap-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar..."
        className="border rounded px-3 py-2"
      />
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="border rounded px-3 py-2"
      >
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <div>
        <label className="text-sm block">Avaliação mínima: {minRating}</label>
        <input
          type="range"
          min={0}
          max={5}
          step={0.1}
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="w-full"
        />
      </div>
    </section>
  );
}

