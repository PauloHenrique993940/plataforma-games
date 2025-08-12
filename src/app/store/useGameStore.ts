"use client";
import { create } from "zustand";




export type Game = {
  id: number;
  title: string;
  price: number;
  genre: string;
  rating: number;
  images: string[];
  video?: string | null;
  description: string;
};

type State = {
  games: Game[];
  cart: Game[];
  toggleCart: (game: Game) => void;
  changeRating: (id: number, value: number) => void;
  clearCart: () => void;
};

const sampleGames: Game[] = [
  {
    id: 1,
    title: "Cyber Runner",
    price: 59.9,
    genre: "Ação",
    rating: 4.5,
    images: [
      "/images/cyberpunk.png",
      "/images/cyberpunk.png",
      "/images/cyberpunk.png",


    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description: "Corridas futuristas e combate em alta velocidade.",
  },
  {
    id: 2,
    title: "Kingdom Builder",
    price: 39.5,
    genre: "Estratégia",
    rating: 4.0,
    images: ["public/images/cyberpunk.png", "public/images/cyberpunk.png",],
    video: null,
    description: "Construa seu reino e domine o mapa.",
  },
  {
    id: 3,
    title: "Mystic Puzzle",
    price: 19.9,
    genre: "Puzzle",
    rating: 3.8,
    images: ["/images/cyberpunk.png",],
    video: "https://www.youtube.com/embed/oHg5SJYRHA0",
    description: "Puzzles místicos com visuais incríveis.",
  },
];

export const useGamesStore = create<State>((set, get) => ({
  games: sampleGames,
  cart: [],
  toggleCart: (game) =>
    set((s) => {
      const exists = s.cart.some((c) => c.id === game.id);
      return { cart: exists ? s.cart.filter((c) => c.id !== game.id) : [...s.cart, game] };
    }),
  changeRating: (id, value) =>
    set((s) => ({
      games: s.games.map((g) => (g.id === id ? { ...g, rating: value } : g)),
    })),
  clearCart: () => set({ cart: [] }),
}));
