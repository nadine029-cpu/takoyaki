
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Takoyaki Yumi",
  description: "Website UMKM Takoyaki Yumi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
