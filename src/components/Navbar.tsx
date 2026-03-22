"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Clock,
  Swords,
} from "lucide-react";
import { STORE_INFO } from "@/lib/store-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/events", label: "Events & Calendar" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/borrow-decks", label: "Borrow Decks" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-knight-dark/95 backdrop-blur-md border-b border-knight-gold/20">
      {/* Top info bar */}
      <div className="bg-knight-black/80 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex justify-between items-center text-gray-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-knight-gold" />
              {STORE_INFO.address}, {STORE_INFO.city}, {STORE_INFO.state}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-knight-gold" />
              {STORE_INFO.phone}
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-knight-gold" />
            Tue–Thu 12–8 | Fri 12–10 | Sat 11–10 | Sun 11–8
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-knight-gold to-yellow-600 flex items-center justify-center">
            <Swords className="w-6 h-6 text-knight-black" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-wide gradient-text">
              KNIGHT WARE
            </span>
            <span className="block text-[10px] text-gray-400 tracking-[0.2em] uppercase">
              Studio City&apos;s Game Store
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-gray-300 hover:text-knight-gold transition-colors animated-border"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-gray-300 hover:text-knight-gold transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-knight-dark border-t border-knight-gold/10">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-300 hover:text-knight-gold hover:bg-knight-navy/50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-knight-gold/10 mt-4">
              <p className="text-sm text-gray-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-knight-gold" />
                {STORE_INFO.address}, {STORE_INFO.city}
              </p>
              <p className="text-sm text-gray-400 flex items-center gap-2 mt-2">
                <Phone className="w-4 h-4 text-knight-gold" />
                {STORE_INFO.phone}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
