import { Metadata } from "next";
import {
  Sword,
  Shield,
  BookOpen,
  Dice5,
  Paintbrush,
  Dice1,
  Crown,
  Heart,
  Swords,
  Puzzle,
  Info,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/store-data";
import { FeaturedCards } from "@/components/FeaturedCards";

export const metadata: Metadata = {
  title: "Products | Knight Ware Inc.",
  description:
    "Browse our product categories: Magic: The Gathering, Warhammer, RPGs, board games, miniatures, dice, chess, and more.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  Sword,
  Shield,
  BookOpen,
  Dice5,
  Paintbrush,
  Dice1,
  Crown,
  Heart,
  Swords,
  Puzzle,
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Products</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-lg">
            Everything we carry at Knight Ware — available for in-store pickup.
            Quantities are approximate and prices are before sales tax.
          </p>
          <div className="mt-6 p-4 rounded-lg bg-knight-gold/5 border border-knight-gold/10 inline-flex items-start gap-3">
            <Info className="w-5 h-5 text-knight-gold shrink-0 mt-0.5" />
            <p className="text-sm text-gray-400">
              All products are <strong className="text-white">pickup only</strong> — no
              shipping. No online ordering — these listings are informational.
              Call us at <strong className="text-white">(818) 769-7830</strong> to
              check availability.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-8">
            {PRODUCT_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Sword;
              return (
                <div
                  key={cat.id}
                  id={cat.id}
                  className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/5 scroll-mt-24"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-knight-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-knight-gold" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{cat.name}</h2>
                      <p className="text-gray-400 mt-1">{cat.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
                    {cat.subcategories.map((sub) => (
                      <div
                        key={sub}
                        className="p-4 rounded-xl bg-knight-navy/30 border border-white/5 text-center hover:border-knight-gold/20 transition-colors"
                      >
                        <p className="text-sm font-medium">{sub}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          In stock — call for details
                        </p>
                      </div>
                    ))}
                  </div>

                  {cat.id === "mtg" && (
                    <div className="mt-4 p-3 rounded-lg bg-knight-gold/5 border border-knight-gold/10">
                      <p className="text-sm text-gray-400">
                        <strong className="text-knight-gold">We buy MTG singles!</strong>{" "}
                        Email us a list of your rares and better uncommons with
                        quantity, set, and condition for an estimate.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured MTG cards from Scryfall */}
      <FeaturedCards />
    </div>
  );
}
