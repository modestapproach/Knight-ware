import { Metadata } from "next";
import { Trophy, Users, Calendar, TrendingUp } from "lucide-react";
import { TOURNAMENT_HISTORY } from "@/lib/store-data";

export const metadata: Metadata = {
  title: "Tournament History | Knight Ware Inc.",
  description:
    "Browse past tournament results and decklists from Knight Ware's Legacy, Vintage, and Modern events.",
};

export default function TournamentsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Tournament <span className="gradient-text">History</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Knight Ware has been hosting competitive Magic: The Gathering
            tournaments for over a decade. Browse past results and see what
            makes our events special.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Trophy, label: "Events Hosted", value: "100+" },
              { icon: Users, label: "Peak Attendance", value: "69 Players" },
              { icon: Calendar, label: "Years Running", value: "10+" },
              { icon: TrendingUp, label: "Formats Covered", value: "5+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-xl bg-white/5 border border-white/5 text-center"
              >
                <stat.icon className="w-6 h-6 text-knight-gold mx-auto mb-2" />
                <div className="text-2xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tournament List */}
          <h2 className="text-2xl font-bold mb-6">Notable Events</h2>
          <div className="rounded-xl overflow-hidden border border-white/5">
            <table className="w-full">
              <thead>
                <tr className="bg-knight-navy/50 text-left">
                  <th className="px-6 py-3 text-sm font-semibold text-knight-gold">
                    Date
                  </th>
                  <th className="px-6 py-3 text-sm font-semibold text-knight-gold">
                    Event
                  </th>
                  <th className="px-6 py-3 text-sm font-semibold text-knight-gold text-right">
                    Players
                  </th>
                </tr>
              </thead>
              <tbody>
                {TOURNAMENT_HISTORY.map((t, i) => (
                  <tr
                    key={`${t.date}-${i}`}
                    className="border-t border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {t.date}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {t.format}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 text-right">
                      {t.players > 0 ? t.players : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            Full decklists for past events are available in our tournament
            archives. Contact us for specific event results.
          </p>
        </div>
      </section>

      {/* Formats */}
      <section className="py-12 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Formats We Support</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Legacy",
                description:
                  "Our flagship format. Weekly FNM and monthly Staples tournaments with strong turnout.",
                highlight: true,
              },
              {
                name: "Vintage",
                description:
                  "Monthly unsanctioned Vintage on the 3rd Sunday. Proxy-friendly per house rules.",
                highlight: false,
              },
              {
                name: "PreModern",
                description:
                  "The growing format covering 4th Edition through Scourge. Monthly on the 4th Sunday.",
                highlight: false,
              },
              {
                name: "Old School 93/94",
                description:
                  "Casual play with cards from Alpha through The Dark. Nostalgia at its finest.",
                highlight: false,
              },
            ].map((fmt) => (
              <div
                key={fmt.name}
                className={`p-6 rounded-xl border ${
                  fmt.highlight
                    ? "bg-gradient-to-br from-knight-gold/10 to-transparent border-knight-gold/20"
                    : "bg-white/5 border-white/5"
                }`}
              >
                <h3 className="text-lg font-semibold mb-2">
                  {fmt.highlight && (
                    <span className="text-knight-gold">★ </span>
                  )}
                  {fmt.name}
                </h3>
                <p className="text-sm text-gray-400">{fmt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
