import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Real Estate – Bekaji, Yola Adamawa State",
  description:
    "Your go-to resource for all things real estate in Adamawa State. Discover the latest listings, market trends, and expert tips for buying, selling, and investing in properties.",
  keywords: "real estate, Yola, Adamawa, Bekaji, property, land, houses Nigeria, buy property Nigeria",
  icons: {
    icon: "/assets/logo.jpg",
    apple: "/assets/logo.jpg",
  },
  openGraph: {
    title: "Apex Real Estate – Bekaji, Yola",
    description: "Your go-to resource for all things real estate in Adamawa State, Nigeria.",
    type: "website",
    images: ["/assets/hero-bg.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
