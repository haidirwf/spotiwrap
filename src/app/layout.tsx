import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SpotiWrap — Spotify Leaderboard Dashboard",
  description:
    "A minimalist Spotify statistics leaderboard. Instantly view your top artists, tracks, albums, genres, and recently played songs.",
  openGraph: {
    title: "SpotiWrap — Spotify Leaderboard Dashboard",
    description:
      "A minimalist Spotify statistics leaderboard. Instantly view your top artists, tracks, albums, genres, and recently played songs.",
    url: "https://spotiwrap.vercel.app",
    siteName: "SpotiWrap",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpotiWrap — Spotify Leaderboard Dashboard",
    description:
      "A minimalist Spotify statistics leaderboard. Instantly view your top artists, tracks, albums, genres, and recently played songs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-white">
        {children}
      </body>
    </html>
  );
}
