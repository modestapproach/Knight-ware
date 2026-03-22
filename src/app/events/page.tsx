import { Metadata } from "next";
import { Calendar, Clock, Users, MapPin, DollarSign } from "lucide-react";
import { WEEKLY_EVENTS, MONTHLY_EVENTS, STORE_INFO } from "@/lib/store-data";

export const metadata: Metadata = {
  title: "Events & Calendar | Knight Ware Inc.",
  description:
    "Weekly FNM Legacy, monthly tournaments, Warhammer days, board game nights, and more at Knight Ware Inc.",
};

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Events & <span className="gradient-text">Calendar</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            From weekly Friday Night Magic to monthly Legacy Staples — there&apos;s
            always a reason to visit Knight Ware. All events held in-store.
          </p>
        </div>
      </section>

      {/* Weekly Events */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-knight-gold" />
            Weekly Events
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {WEEKLY_EVENTS.map((evt) => (
              <div
                key={evt.name}
                className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-knight-gold/20 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold">{evt.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-knight-gold/10 text-knight-gold text-xs font-medium">
                    {evt.format}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{evt.description}</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-knight-gold" />
                    {evt.day}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-knight-gold" />
                    {evt.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-knight-gold" />
                    {STORE_INFO.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Tournaments */}
      <section className="py-12 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Users className="w-6 h-6 text-knight-gold" />
            Monthly Tournaments
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {MONTHLY_EVENTS.map((evt) => (
              <div
                key={evt.name}
                className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-knight-gold/20 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold">{evt.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-knight-accent/10 text-knight-accent text-xs font-medium">
                    {evt.format}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{evt.description}</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-knight-gold" />
                    {evt.schedule}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-knight-gold" />
                    {evt.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-knight-gold" />
                    Entry: {evt.entry}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-knight-navy/80 to-knight-dark border border-knight-gold/10">
              <h3 className="text-xl font-bold mb-3 gradient-text">
                Free Open Gaming
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whenever there&apos;s no scheduled event, our tables are open for
                free casual play. Bring your own games or borrow from our
                selection. Board games, RPGs, card games — all welcome.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-knight-navy/80 to-knight-dark border border-knight-gold/10">
              <h3 className="text-xl font-bold mb-3 gradient-text">
                Conventions
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Knight Ware attends select conventions throughout the year
                including Anime Expo, Comic-Con, and WonderCon. Follow us on
                Facebook for announcements about which conventions we&apos;ll be at
                next.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
