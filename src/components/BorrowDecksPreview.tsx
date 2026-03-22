import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { BORROW_DECKS } from "@/lib/store-data";

export function BorrowDecksPreview() {
  const totalDecks = BORROW_DECKS.reduce((sum, d) => sum + d.count, 0);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rounded-2xl bg-gradient-to-r from-knight-navy to-knight-blue p-8 md:p-12 border border-knight-gold/10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-knight-gold/10 text-knight-gold text-sm mb-4">
                <BookOpen className="w-4 h-4" />
                Free Deck Lending Program
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">{totalDecks} Decks</span> Ready
                to Borrow
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Want to try Legacy, Vintage, or Old School but don&apos;t own the
                cards? Borrow one of our fully built competitive decks for
                in-store play and tournaments — completely free.
              </p>
              <Link
                href="/borrow-decks"
                className="inline-flex items-center gap-2 text-knight-gold hover:underline font-medium"
              >
                See All Available Decks <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {BORROW_DECKS.map((deck) => (
                <div
                  key={deck.format}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {deck.count}
                  </div>
                  <div className="text-sm font-medium">{deck.format}</div>
                  <div className="text-xs text-gray-500 mt-1">decks</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
