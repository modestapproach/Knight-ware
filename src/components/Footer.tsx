import Link from "next/link";
import { MapPin, Phone, Clock, Facebook, ExternalLink } from "lucide-react";
import { STORE_INFO, STORE_HOURS } from "@/lib/store-data";

export function Footer() {
  return (
    <footer className="bg-knight-dark border-t border-knight-gold/10">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold gradient-text mb-4">KNIGHT WARE</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Studio City&apos;s premier destination for tabletop gaming. Magic: The
            Gathering, Warhammer, RPGs, board games, and more since day one.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href={STORE_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-knight-navy/50 flex items-center justify-center text-gray-400 hover:text-knight-gold hover:bg-knight-navy transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={STORE_INFO.yelp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-knight-navy/50 flex items-center justify-center text-gray-400 hover:text-knight-gold hover:bg-knight-navy transition-colors"
              aria-label="Yelp"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold text-knight-gold uppercase tracking-wider mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/products", label: "Products" },
              { href: "/events", label: "Events" },
              { href: "/tournaments", label: "Tournaments" },
              { href: "/borrow-decks", label: "Borrow Decks" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-knight-gold transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-sm font-semibold text-knight-gold uppercase tracking-wider mb-4">
            <Clock className="w-4 h-4 inline mr-2" />
            Store Hours
          </h4>
          <ul className="space-y-1.5 text-sm">
            {STORE_HOURS.map((h) => (
              <li
                key={h.day}
                className={`flex justify-between ${h.closed ? "text-gray-500" : "text-gray-400"}`}
              >
                <span>{h.day}</span>
                <span>{h.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold text-knight-gold uppercase tracking-wider mb-4">
            Visit Us
          </h4>
          <div className="space-y-3 text-sm text-gray-400">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-knight-gold mt-0.5 shrink-0" />
              <span>
                {STORE_INFO.address}
                <br />
                {STORE_INFO.city}, {STORE_INFO.state} {STORE_INFO.zip}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-knight-gold shrink-0" />
              <a href={`tel:${STORE_INFO.phone}`} className="hover:text-knight-gold transition-colors">
                {STORE_INFO.phone}
              </a>
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Street parking only (metered, free on Sundays).
              <br />
              All prices before sales tax. Pickup only — no shipping.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-knight-gold/10 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Knight Ware Inc. All rights reserved.</p>
          <p>
            Card images courtesy of{" "}
            <a
              href="https://scryfall.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-knight-gold/70 hover:text-knight-gold"
            >
              Scryfall
            </a>
            . Not produced by or endorsed by Wizards of the Coast.
          </p>
        </div>
      </div>
    </footer>
  );
}
