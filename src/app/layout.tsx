import type { Metadata } from "next";
import { DM_Sans, Manrope, Instrument_Serif, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "IIE Cell · Students Club | BRECW",
  description:
    "Explore the IIE Cell Students Club at Bhoj Reddy Engineering College for Women: leadership positions, responsibilities, innovation pathways and a proposed operating framework.",
  icons: {
    icon: `${BASE_PATH}/assets/images/brecw-logo.png`,
    shortcut: `${BASE_PATH}/assets/images/brecw-logo.png`,
    apple: `${BASE_PATH}/assets/images/brecw-logo.png`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${instrumentSerif.variable} ${barlowCondensed.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-paper)] text-[var(--ink)] selection:bg-[var(--cobalt-bright)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
