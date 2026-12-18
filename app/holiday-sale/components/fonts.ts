import { Barlow, Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-xmas-body",
  display: "swap",
});

export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-xmas-display",
  display: "swap",
});

export const fontVariables = `${inter.variable} ${barlow.variable}`;

export const FONT_BODY = "font-[family-name:var(--font-xmas-body)]";
export const FONT_DISPLAY = "font-[family-name:var(--font-xmas-display)]";
