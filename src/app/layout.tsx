import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Makkook Assessment",
  description: "Makkook hiring assessment platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
