import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nec∞ — 猫動画が止まらない",
  description: "猫のショート動画が無限に流れ続けるWebアプリ",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Nec∞ — 猫動画が止まらない",
    description: "猫のショート動画が無限に流れ続けるWebアプリ",
    type: "website",
    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nec∞ — 猫動画が止まらない",
    description: "猫のショート動画が無限に流れ続けるWebアプリ",
    images: ["/ogp.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
