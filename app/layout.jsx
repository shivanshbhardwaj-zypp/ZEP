import { Unbounded, Inter } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--f-display" });
const body = Inter({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  title: "ZEP — Become a Zypp Fleetpreneur",
  description:
    "Zypp Entrepreneur Program, Season 01. Build a network of up to 500 riders on Zypp electric vehicles, without buying the fleet. Gaadiyaan hum denge, business aap chalaoge.",
  openGraph: { title: "ZEP · Season 01 — Fleetpreneur", description: "Gaadiyaan hum denge. Business aap chalaoge." },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
