import Link from "next/link";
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
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/store-data";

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

export function ProductCategories() {
  const featured = PRODUCT_CATEGORIES.filter((c) => c.featured);
  const rest = PRODUCT_CATEGORIES.filter((c) => !c.featured);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What We <span className="gradient-text">Carry</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From sealed Magic product to medieval swords — if it belongs on a
            table (or a wall), we probably have it. All items available for
            in-store pickup.
          </p>
        </div>

        {/* Featured categories - large cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featured.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Sword;
            return (
              <Link
                key={cat.id}
                href={`/products#${cat.id}`}
                className="group p-6 rounded-xl bg-gradient-to-br from-knight-navy/80 to-knight-dark border border-knight-gold/10 card-hover"
              >
                <div className="w-12 h-12 rounded-lg bg-knight-gold/10 flex items-center justify-center mb-4 group-hover:bg-knight-gold/20 transition-colors">
                  <Icon className="w-6 h-6 text-knight-gold" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-knight-gold transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-gray-400 mb-3">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-gray-500"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Rest - smaller grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {rest.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Sword;
            return (
              <Link
                key={cat.id}
                href={`/products#${cat.id}`}
                className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:border-knight-gold/20 card-hover text-center"
              >
                <Icon className="w-6 h-6 text-knight-gold mx-auto mb-2" />
                <h4 className="text-sm font-medium group-hover:text-knight-gold transition-colors">
                  {cat.name}
                </h4>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
