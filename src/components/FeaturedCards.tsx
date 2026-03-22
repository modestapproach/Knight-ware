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

export function FeaturedCards() {
  const [cards, setCards] = useState<CardData[]>([]);

  useEffect(() => {
    fetch("https://api.scryfall.com/cards/search?q=is:popular+format:legacy&order=released&dir=desc")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((data) => setCards((data.data || []).slice(0, 8)))
      .catch(() => setCards([]));
  }, []);

  if (cards.length === 0) {
    return (
      <section className="py-20 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Magic Cards</span>
          </h2>
          <p className="text-gray-400">Loading cards from Scryfall...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-knight-dark/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Magic Cards</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Popular cards in the Legacy format — the format we love most at Knight Ware.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((card) => {
            const imgUrl = getImage(card);
            if (!imgUrl) return null;
            return (
              <div key={card.id} className="group card-hover rounded-xl overflow-hidden">
                <div className="relative aspect-[488/680]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={card.name}
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-sm font-semibold text-white">{card.name}</p>
                      <p className="text-xs text-gray-300">{card.set_name}</p>
                      {card.prices.usd && (
                        <p className="text-xs text-knight-gold mt-1">${card.prices.usd}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          Card data provided by{" "}
          <a href="https://scryfall.com" target="_blank" rel="noopener noreferrer" className="text-knight-gold/60 hover:text-knight-gold">
            Scryfall
          </a>
          . Wizards of the Coast, Magic: The Gathering, and their logos are trademarks of Wizards of the Coast LLC.
        </p>
      </div>
    </section>
  );
}
