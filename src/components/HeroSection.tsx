import Link from "next/link";
import { Calendar, ShoppingBag, BookOpen } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center hero-gradient overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-knight-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-knight-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-knight-gold/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-knight-gold/5 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-knight-gold/10 border border-knight-gold/20 text-knight-gold text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open Today
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Your Quest
            <br />
            <span className="gradient-text">Starts Here</span>
          </h1>

          <p className="text-lg text-gray-400 max-w-lg mb-8 leading-relaxed">
            Studio City&apos;s premier tabletop gaming destination. From Magic: The
            Gathering Legacy tournaments to Warhammer battles, RPG adventures to
            board game nights — we&apos;ve got your table ready.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-knight-gold to-yellow-600 text-knight-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="w-5 h-5" />
              Browse Products
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-6 py-3 border border-knight-gold/30 text-knight-gold rounded-lg hover:bg-knight-gold/10 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Upcoming Events
            </Link>
            <Link
              href="/borrow-decks"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-knight-gold/30 hover:text-knight-gold transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Borrow a Deck
            </Link>
          </div>
        </div>

        {/* Stats / highlights */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { number: "39+", label: "Decks to Borrow", sublabel: "Legacy, Vintage, Old School, PreModern" },
            { number: "FNM", label: "Every Friday", sublabel: "Legacy at 7 PM" },
            { number: "10+", label: "Product Categories", sublabel: "MTG, Warhammer, RPGs & More" },
            { number: "69", label: "Record Turnout", sublabel: "Legacy Staples Aug 2018" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm card-hover"
            >
              <div className="text-3xl font-bold gradient-text mb-1">
                {stat.number}
              </div>
              <div className="text-sm font-medium text-white">{stat.label}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
