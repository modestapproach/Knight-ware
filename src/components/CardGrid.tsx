"use client";

import { useEffect, useState } from "react";

interface CardData {
  id: string;
  name: string;
  set_name: string;
  image_uris?: { normal: string };
  card_faces?: Array<{ image_uris?: { normal: string } }>;
  prices: { usd?: string };
}

function getImage(card: CardData): string {
  if (card.image_uris) return card.image_uris.normal;
  if (card.card_faces?.[0]?.image_uris) return card.card_faces[0].image_uris.normal;
  return "";
}

export function CardGrid({ query, title, count = 4 }: { query: string; title: React.ReactNode; count?: number }) {
  const [cards, setCards] = useState<CardData[]>([]);

  useEffect(() => {
    const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}&order=released&dir=desc`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((data) => setCards((data.data || []).slice(0, count)))
      .catch(() => setCards([]));
  }, [query, count]);

  if (cards.length === 0) return null;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cards.map((card) => {
          const imgUrl = getImage(card);
          if (!imgUrl) return null;
          return (
            <div key={card.id} className="group card-hover rounded-xl overflow-hidden">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl} alt={card.name} className="w-full rounded-xl" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm font-semibold text-white">{card.name}</p>
                    <p className="text-xs text-gray-300">{card.set_name}</p>
                    {card.prices.usd && <p className="text-xs text-knight-gold mt-1">${card.prices.usd}</p>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
