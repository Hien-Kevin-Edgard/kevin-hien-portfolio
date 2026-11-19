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
  title: "Kevin Hien — Full-Stack Developer",
  description:
    "Je construis des produits qui comptent. Développeur full-stack à Abidjan. Applications web, mobile, API & conseil technique.",
  keywords: [
    "Kevin Hien",
    "Full-Stack Developer",
    "Abidjan",
    "React",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "Kevin Hien — Full-Stack Developer",
    description: "Je construis des produits qui comptent.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}