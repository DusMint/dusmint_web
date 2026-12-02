import type { Metadata } from "next";
import { Poppins, Noto_Sans } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  variable: "--font-poppins",
  weight: ["500", "600", "700"],
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-noto-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dusmint.com"),
  title: {
    default: "Dusmint | Local Shops. Faster to You.",
    template: "%s | Dusmint",
  },
  description:
    "Order fresh vegetables, fruits, dairy, meat, and daily groceries from your trusted neighbourhood kirana shops. Honest weights, scheduled slots, and 10-30 min delivery.",
  keywords: [
    "Dusmint",
    "Dusmint app",
    "hyperlocal delivery",
    "local kirana delivery",
    "fresh vegetables delivery",
    "meat and dairy delivery",
    "quick commerce India",
    "Tier 2 Tier 3 grocery delivery",
    "Kolkata grocery delivery",
    "neighbourhood shops online",
  ],
  authors: [{ name: "Dusmint Hyperlocal Technologies Pvt. Ltd." }],
  creator: "Dusmint",
  publisher: "Dusmint Hyperlocal Technologies Pvt. Ltd.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Dusmint | Local Shops. Faster to You.",
    description:
      "Fresh vegetables, dairy, meat, and daily staples from your trusted neighbourhood shops delivered in 10-30 minutes.",
    url: "https://dusmint.com",
    siteName: "Dusmint",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/dusmint-logo.png",
        width: 1200,
        height: 430,
        alt: "Dusmint - Local Shops. Faster to You.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dusmint | Local Shops. Faster to You.",
    description:
      "Fresh produce, dairy, meat, and groceries from your neighbourhood kirana delivered in 10-30 minutes.",
    images: ["/images/dusmint-logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoSans.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
