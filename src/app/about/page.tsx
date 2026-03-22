import { Metadata } from "next";
import {
  Swords,
  Users,
  Trophy,
  Heart,
  Star,
  MapPin,
} from "lucide-react";
import { CONVENTIONS, BORROW_DECKS } from "@/lib/store-data";

export const metadata: Metadata = {
  title: "About | Knight Ware Inc.",
  description:
    "Learn about Knight Ware Inc., Studio City's premier tabletop gaming store.",
};

export default function AboutPage() {
  const totalDecks = BORROW_DECKS.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Knight Ware</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl">
            More than a store — a community hub for tabletop gamers in the heart
            of Studio City, Los Angeles.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Knight Ware Inc. is a tabletop gaming store located on Cahuenga
                  Blvd in Studio City, California. We specialize in Magic: The
                  Gathering — particularly eternal formats like Legacy, Vintage,
                  and PreModern — along with Warhammer, roleplaying games, board
                  games, miniatures, and much more.
                </p>
                <p>
                  What sets us apart is our community. We maintain a library of{" "}
                  <strong className="text-white">{totalDecks} competitive decks</strong> that
                  anyone can borrow for free to play in our store. Whether
                  you&apos;re a seasoned Legacy player or trying the format for the
                  first time, we want to make sure cost is never a barrier to
                  playing.
                </p>
                <p>
                  Our Legacy Staples tournaments regularly draw 30–70 players,
                  making us one of the premier Legacy destinations on the West
                  Coast. We also attend conventions like Anime Expo, Comic-Con,
                  and WonderCon.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Swords, label: "Tabletop Gaming", desc: "MTG, Warhammer, RPGs, Board Games" },
                { icon: Users, label: "Community First", desc: "Free deck lending, open play tables" },
                { icon: Trophy, label: "Competitive Events", desc: "Weekly & monthly tournaments" },
                { icon: Heart, label: "All Welcome", desc: "Every format, every skill level" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-5 rounded-xl bg-white/5 border border-white/5"
                >
                  <item.icon className="w-6 h-6 text-knight-gold mb-3" />
                  <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we carry */}
      <section className="py-12 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">What We Carry</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              "Magic: The Gathering (Sealed & Singles)",
              "Warhammer 40K & Fantasy",
              "Roleplaying Games",
              "Board Games",
              "Miniatures",
              "Dice & Accessories",
              "Paint & Hobby Supplies",
              "Chess Sets",
              "Squishables",
              "Medieval Arms & Armor",
              "Jigsaw Puzzles",
              "Trading Cards",
            ].map((item) => (
              <div
                key={item}
                className="p-3 rounded-lg bg-white/5 border border-white/5 text-sm text-center"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conventions */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Star className="w-6 h-6 text-knight-gold" />
            Conventions
          </h2>
          <p className="text-gray-400 mb-6">
            We attend select conventions throughout the year. Find us at:
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {CONVENTIONS.map((conv) => (
              <div
                key={conv}
                className="p-4 rounded-xl bg-white/5 border border-white/5 text-center"
              >
                <MapPin className="w-5 h-5 text-knight-gold mx-auto mb-2" />
                <p className="font-medium text-sm">{conv}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Follow us on Facebook for announcements about upcoming convention
            appearances.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-8">
            What Players <span className="gradient-text">Say</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "Best game store in LA. The Legacy scene here is incredible, and the loaner deck program is unmatched.",
                source: "Yelp Review",
              },
              {
                text: "Incredibly welcoming atmosphere. Huge selection of Warhammer and the staff really knows their stuff.",
                source: "Yelp Review",
              },
              {
                text: "The tournament scene here is legendary. 69 players at a Legacy Staples — that's insane for a local store.",
                source: "MTG Community",
              },
            ].map((review) => (
              <div
                key={review.text}
                className="p-6 rounded-xl bg-white/5 border border-white/5"
              >
                <div className="flex gap-1 mb-3 justify-center">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 text-knight-gold fill-knight-gold"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-400 italic mb-3">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="text-xs text-gray-600">— {review.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
