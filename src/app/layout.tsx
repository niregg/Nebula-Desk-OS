import type { Metadata } from "next";
import { Silkscreen } from "next/font/google";
import "./globals.css";

const pixelFont = Silkscreen({
  weight: ["400", "700"],
  variable: "--font-pixel",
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
      className={`${pixelFont.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#080612] text-[#F5F0FF] font-pixel selection:bg-[#A855F7] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
