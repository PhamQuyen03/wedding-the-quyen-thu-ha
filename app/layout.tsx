import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Great_Vibes,
  Alex_Brush,
} from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const greatVibes = Great_Vibes({
  subsets: ["vietnamese", "latin"],
  weight: ["400"],
  variable: "--font-script-1",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script-2",
});

export const metadata: Metadata = {
  title: "Thiệp Cưới Online",
  description: "Thiệp cưới online hiện đại bằng Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" translate="no">
      <body
        className={`${beVietnam.variable} ${cormorant.variable} ${greatVibes.variable} ${alexBrush.variable} font-sans antialiased bg-[#1a0a0c] text-[#222]`}
      >
        {children}
      </body>
    </html>
  );
}
