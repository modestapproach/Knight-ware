import Link from "next/link";
import { Calendar, Clock, Users, ArrowRight } from "lucide-react";
import { WEEKLY_EVENTS, MONTHLY_EVENTS } from "@/lib/store-data";

export function EventsPreview() {
  return (
    <section className="py-20 bg-knight-dark/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Events & <span className="gradient-text">Tournaments</span>
            </h2>
            <p className="text-gray-400">
              Something happening almost every day. All skill levels welcome.
            </p>
          </div>
          <Link
            href="/events"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-knight-gold hover:underline"
          >
            Full Calendar <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Weekly */}
          <div>
            <h3 className="text-sm font-semibold text-knight-gold uppercase tracking-wider mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Weekly Events
            </h3>
            <div className="space-y-4">
              {WEEKLY_EVENTS.map((evt) => (
                <div
                  key={evt.name}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-knight-gold/20 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{evt.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-knight-gold/10 text-knight-gold">
                      {evt.format}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{evt.description}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {evt.day} · {evt.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly */}
          <div>
            <h3 className="text-sm font-semibold text-knight-gold uppercase tracking-wider mb-4 flex items-center gap-2">
              <Users className="w-4 h-4" /> Monthly Tournaments
            </h3>
            <div className="space-y-4">
              {MONTHLY_EVENTS.map((evt) => (
                <div
                  key={evt.name}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-knight-gold/20 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{evt.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-knight-accent/10 text-knight-accent">
                      {evt.entry}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{evt.description}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {evt.schedule} · {evt.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
