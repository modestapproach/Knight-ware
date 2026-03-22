export interface ScryfallCard {
  id: string;
  name: string;
  image_uris?: {
    small: string;
    normal: string;
    large: string;
    art_crop: string;
  };
  card_faces?: Array<{
    image_uris?: {
      small: string;
      normal: string;
      large: string;
      art_crop: string;
    };
  }>;
  set_name: string;
  type_line: string;
  mana_cost?: string;
  oracle_text?: string;
  prices: {
    usd?: string;
    usd_foil?: string;
  };
}

const SCRYFALL_API = "https://api.scryfall.com";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function searchCards(query: string, limit = 12): Promise<ScryfallCard[]> {
  await delay(100);
  const res = await fetch(
    `${SCRYFALL_API}/cards/search?q=${encodeURIComponent(query)}&order=released&dir=desc`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data.data || []).slice(0, limit);
}

export async function getRandomCards(count = 6): Promise<ScryfallCard[]> {
  const cards: ScryfallCard[] = [];
  for (let i = 0; i < count; i++) {
    await delay(100);
    const res = await fetch(`${SCRYFALL_API}/cards/random`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      cards.push(await res.json());
    }
  }
  return cards;
}

export async function getFeaturedCards(): Promise<ScryfallCard[]> {
  return searchCards("is:popular format:legacy", 8);
}

export function getCardImage(card: ScryfallCard, size: "small" | "normal" | "large" | "art_crop" = "normal"): string {
  if (card.image_uris) return card.image_uris[size];
  if (card.card_faces?.[0]?.image_uris) return card.card_faces[0].image_uris[size];
  return "";
}
