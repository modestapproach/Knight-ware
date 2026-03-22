import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Knight Ware Inc. | Premier Tabletop Gaming Store - Studio City, CA",
  description:
    "Los Angeles' premier destination for Magic: The Gathering, Warhammer, RPGs, board games, miniatures, and more. Weekly tournaments, deck lending, and a welcoming community since day one.",
  keywords:
    "Magic The Gathering, Warhammer 40K, board games, RPG, miniatures, Studio City, Los Angeles, game store, MTG Legacy, FNM",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-knight-black text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
