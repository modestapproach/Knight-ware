import { Metadata } from "next";
import { BookOpen, Shield, Info, CheckCircle } from "lucide-react";
import { BORROW_DECKS } from "@/lib/store-data";
import { CardGrid } from "@/components/CardGrid";

export const metadata: Metadata = {
  title: "Borrow Decks | Knight Ware Inc.",
  description:
    "Borrow competitive Legacy, Vintage, Old School, and PreModern decks for free at Knight Ware Inc.",
};

export default function BorrowDecksPage() {
  const totalDecks = BORROW_DECKS.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Borrow</span> a Deck
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Don&apos;t own the cards? No problem. Knight Ware maintains{" "}
            <strong className="text-white">{totalDecks} fully built competitive decks</strong> that
            you can borrow for free for in-store play and tournaments.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-knight-navy to-knight-blue border border-knight-gold/10 mb-12">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-knight-gold" />
              How It Works
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { step: "1", title: "Choose a Deck", desc: "Browse our available decks and pick one that interests you." },
                { step: "2", title: "Play In-Store", desc: "Use the deck for any in-store play or tournament — completely free." },
                { step: "3", title: "Return After Play", desc: "Return the deck when you're done. That's it!" },
              ].map((s) => (
                <div key={s.step} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-knight-gold/20 flex items-center justify-center shrink-0">
                    <span className="text-knight-gold font-bold text-sm">{s.step}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{s.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deck counts by format */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {BORROW_DECKS.map((deck) => (
              <div
                key={deck.format}
                className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-knight-gold/20 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-6 h-6 text-knight-gold" />
                  <h3 className="text-lg font-semibold">{deck.format}</h3>
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">{deck.count}</div>
                <p className="text-sm text-gray-400">{deck.description}</p>
              </div>
            ))}
          </div>

          {/* Rules */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-knight-gold" />
              Borrowing Guidelines
            </h2>
            <ul className="space-y-3">
              {[
                "Decks are for in-store use only — they cannot leave the store.",
                "Available on a first-come, first-served basis.",
                "Please return the deck in the same condition you received it.",
                "If you enjoy a deck, we can help you acquire the cards to build your own!",
                "Ask any staff member to get started.",
              ].map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-sm text-gray-400">
                  <CheckCircle className="w-4 h-4 text-knight-gold shrink-0 mt-0.5" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Cards by Format */}
      <section className="py-12 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <CardGrid
            query="format:legacy is:popular"
            title={<>Cards You Might Play in <span className="gradient-text">Legacy</span></>}
            count={4}
          />
          <CardGrid
            query="format:vintage is:popular"
            title={<>Cards You Might Play in <span className="gradient-text">Vintage</span></>}
            count={4}
          />
          <p className="text-xs text-gray-600 text-center">
            Card images from Scryfall. Wizards of the Coast, Magic: The Gathering, and their logos are trademarks of Wizards of the Coast LLC.
          </p>
        </div>
      </section>
    </div>
  );
}
