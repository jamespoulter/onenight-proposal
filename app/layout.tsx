import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Night in a Thousand Years — AI Audience Strategy Proposal",
  description: "A 12-month AI-powered book-to-film audience strategy for Wonder Road Films. Confidential proposal.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "One Night in a Thousand Years — Proposal",
    description: "A confidential proposal from The Liminal Group in partnership with ThreePoint.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
