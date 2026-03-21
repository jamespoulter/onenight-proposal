import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRUX — Strategic Advisory",
  description: "A strategic advisory for consequential decisions. We work with leaders navigating moments where capital, technology, and culture collide.",
  openGraph: {
    title: "CRUX — Strategic Advisory",
    description: "High-trust advisory for leaders facing consequential decisions.",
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
