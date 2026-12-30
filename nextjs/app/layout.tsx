import type { Metadata } from "next";
import { Crimson_Pro, Source_Sans_3 } from "next/font/google";
import AosProvider from "@/components/AosProvider";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";
import "aos/dist/aos.css";
import "./globals.css";

// Crimson Pro is a web-friendly match for the Times-style lettering in the logo.
const heading = Crimson_Pro({ variable: "--font-heading", subsets: ["latin"] });
const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Green Agri Corp Pvt. Limited - Premium Rice Manufacturer & Exporter",
    template: "%s | Green Agri Corp",
  },
  description:
    "Leading rice miller and exporter from Chhattisgarh, India. We export over 300,000 tonnes of premium quality rice annually to 25+ countries worldwide.",
  keywords:
    "rice export, rice manufacturer, premium rice, Indian rice, Chhattisgarh rice, basmati rice, non-basmati rice, rice mill, agricultural products",
  icons: { icon: "/logo.webp", apple: "/logo.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <AosProvider />
        <SiteHeader />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
