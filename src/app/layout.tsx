import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

/* =========================================
   DEFAULT WEBSITE FONT
========================================= */

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

/* =========================================
   WEBSITE METADATA
========================================= */

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelashokaimperialnagpur.com"),

  title:
    "HOTEL ASHOKA IMPERIAL & BANQUET | 3-Star Hotel in Manish Nagar, Nagpur",

  description:
    "3-Star hotel & grand banquet venue in Manish Nagar, Somalwada, Nagpur. Just 10 mins (3.2 km) from Dr. Babasaheb Ambedkar International Airport. Deluxe AC rooms, grand banquets, multi-cuisine dining & 24/7 service.",

  icons: {
    icon: "/assets/brand/palmshore-logo.png",
  },
};

/* =========================================
   ROOT LAYOUT
========================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}