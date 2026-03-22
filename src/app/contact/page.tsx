import { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  Facebook,
  ExternalLink,
  Car,
  Info,
} from "lucide-react";
import { STORE_INFO, STORE_HOURS } from "@/lib/store-data";

export const metadata: Metadata = {
  title: "Contact & Directions | Knight Ware Inc.",
  description:
    "Visit Knight Ware Inc. at 3709 Cahuenga Blvd West, Studio City, CA 91604. Call (818) 769-7830.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-knight-navy/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact & <span className="gradient-text">Directions</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Come visit us in Studio City. We&apos;re always happy to see new faces
            and help you find exactly what you&apos;re looking for.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-knight-gold" />
                  Location
                </h2>
                <p className="text-gray-400 text-lg mb-2">
                  {STORE_INFO.address}
                </p>
                <p className="text-gray-400 text-lg mb-4">
                  {STORE_INFO.city}, {STORE_INFO.state} {STORE_INFO.zip}
                </p>
                <a
                  href={STORE_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-knight-gold/10 text-knight-gold rounded-lg hover:bg-knight-gold/20 transition-colors text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-knight-gold" />
                  Phone
                </h2>
                <a
                  href={`tel:${STORE_INFO.phone}`}
                  className="text-2xl font-bold text-knight-gold hover:underline"
                >
                  {STORE_INFO.phone}
                </a>
                <p className="text-sm text-gray-500 mt-2">
                  Call during business hours for availability and questions.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4">Find Us Online</h2>
                <div className="flex gap-4">
                  <a
                    href={STORE_INFO.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-knight-navy/50 rounded-lg text-gray-400 hover:text-knight-gold transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                    Facebook
                  </a>
                  <a
                    href={STORE_INFO.yelp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-knight-navy/50 rounded-lg text-gray-400 hover:text-knight-gold transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Yelp
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-knight-gold" />
                  Selling Cards?
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  We buy Magic: The Gathering singles, sets, and collections.
                  Email us a list of your rares and better uncommons including
                  quantity, set, and condition for an estimate. We also buy
                  collections of other CCGs and gaming products.
                </p>
              </div>
            </div>

            {/* Hours + Parking */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-knight-gold" />
                  Store Hours
                </h2>
                <ul className="space-y-3">
                  {STORE_HOURS.map((h) => (
                    <li
                      key={h.day}
                      className={`flex justify-between items-center py-2 border-b border-white/5 last:border-0 ${
                        h.closed ? "text-gray-600" : "text-gray-300"
                      }`}
                    >
                      <span className="font-medium">{h.day}</span>
                      <span
                        className={
                          h.closed
                            ? "text-knight-accent"
                            : "text-knight-gold"
                        }
                      >
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Car className="w-5 h-5 text-knight-gold" />
                  Parking
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Street parking only along Cahuenga Blvd. Meters are enforced
                  Monday–Saturday. <strong className="text-white">Free parking on Sundays</strong> —
                  perfect for tournament days!
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-knight-navy to-knight-blue border border-knight-gold/10">
                <h2 className="text-xl font-bold mb-3 gradient-text">
                  Important Notes
                </h2>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-knight-gold">•</span>
                    All prices are before sales tax.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-knight-gold">•</span>
                    All products are pickup only — no shipping.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-knight-gold">•</span>
                    Online listings are informational only — no online ordering.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-knight-gold">•</span>
                    Quantities listed are approximate.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-knight-gold">•</span>
                    Call ahead to confirm availability of specific items.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="mt-12 rounded-2xl overflow-hidden border border-white/5 h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.5!2d-118.3894!3d34.1428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA4JzM0LjEiTiAxMTjCsDIzJzIxLjgiVw!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Knight Ware Inc. Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
