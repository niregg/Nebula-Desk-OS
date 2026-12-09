import type { Metadata } from "next";
import { Silkscreen, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const pixelDisplay = Silkscreen({
  weight: ["400", "700"],
  variable: "--font-pixel",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const sansFont = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NebulaDesk OS — Cozy Retro Galaxy Focus Workspace",
  description:
    "Retro pixel desktop OS in midnight galaxy purple: Pomodoro CRT timer, Web Audio lofi synth, focus quest log, and cloud sync.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${pixelDisplay.variable} ${monoFont.variable} ${sansFont.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#080612] text-[#F5F0FF] font-sans selection:bg-[#A855F7] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
