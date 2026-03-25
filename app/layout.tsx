import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRUX — Strategic Advisory",
  description: "Strategic advisory for brands and institutions shaping what's next. Private, invite-only advisory for high-stakes decisions across positioning, markets, and AI.",
  icons: {
    icon: "/favicon.svg",
  },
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
