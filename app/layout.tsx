import type { Metadata } from "next";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://wedding-the-quyen-thu-ha-phamquyen03s-projects.vercel.app";

const WEDDING_TITLE = "Thiệp Mời Cưới Thế Quyền ♥ Thu Hà | 21.02.2027";
const WEDDING_DESCRIPTION =
  "Trân trọng kính mời bạn đến chung vui trong ngày trọng đại của Phạm Thế Quyền & Phạm Thu Hà — Chủ Nhật, ngày 21/02/2027 (tức 16/01 năm Đinh Mùi).";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: WEDDING_TITLE,
  description: WEDDING_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: "Thiệp Cưới Thế Quyền & Thu Hà",
    title: WEDDING_TITLE,
    description: WEDDING_DESCRIPTION,
    images: [
      {
        url: "/og-thumb.jpg",
        width: 1376,
        height: 768,
        alt: "Thiệp mời cưới Phạm Thế Quyền & Phạm Thu Hà - 21.02.2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: WEDDING_TITLE,
    description: WEDDING_DESCRIPTION,
    images: ["/og-thumb.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" translate="no">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Great+Vibes&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-[#1a0a0c] text-[#222]">
        {children}
      </body>
    </html>
  );
}
