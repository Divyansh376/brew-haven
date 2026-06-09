import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew Haven – Freshly Brewed Coffee, Every Day",
  description: "A cozy neighborhood coffee shop in the heart of the city.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
