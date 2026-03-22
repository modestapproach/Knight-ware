import { HeroSection } from "@/components/HeroSection";
import { ProductCategories } from "@/components/ProductCategories";
import { FeaturedCards } from "@/components/FeaturedCards";
import { EventsPreview } from "@/components/EventsPreview";
import { BorrowDecksPreview } from "@/components/BorrowDecksPreview";
import { MapPin, Phone, Clock } from "lucide-react";
import { STORE_INFO, STORE_HOURS } from "@/lib/store-data";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductCategories />
      <FeaturedCards />
      <EventsPreview />
      <BorrowDecksPreview />

      {/* Visit Us Section */}
      <section className="py-20 bg-knight-dark/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Visit <span className="gradient-text">Knight Ware</span>
            </h2>
            <p className="text-gray-400">
              Located in the heart of Studio City on Cahuenga Blvd.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-white/5 border border-white/5 text-center">
              <MapPin className="w-8 h-8 text-knight-gold mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-sm text-gray-400">
                {STORE_INFO.address}
                <br />
                {STORE_INFO.city}, {STORE_INFO.state} {STORE_INFO.zip}
              </p>
              <a
                href={STORE_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-knight-gold hover:underline"
              >
                Get Directions
              </a>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/5 text-center">
              <Clock className="w-8 h-8 text-knight-gold mx-auto mb-4" />
              <h3 className="font-semibold mb-3">Hours</h3>
              <ul className="text-sm text-gray-400 space-y-1">
                {STORE_HOURS.map((h) => (
                  <li
                    key={h.day}
                    className={`flex justify-between ${h.closed ? "text-gray-600" : ""}`}
                  >
                    <span>{h.day}</span>
                    <span>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/5 text-center">
              <Phone className="w-8 h-8 text-knight-gold mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Contact</h3>
              <p className="text-sm text-gray-400 mb-2">
                Call us or stop by anytime during business hours.
              </p>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="text-xl font-semibold text-knight-gold hover:underline"
              >
                {STORE_INFO.phone}
              </a>
              <p className="text-xs text-gray-500 mt-4">
                Street parking only. Metered (free on Sundays).
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
