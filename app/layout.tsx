import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sansFont = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "NeuralCore — AI learning portal", template: "%s · NeuralCore" },
  description:
    "An interactive 3D AI learning portal for high school students: how AI works, how to use AI tools well, and how to use them ethically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} antialiased`}
    >
      body className="font-sans">{children}</body>
    </html>
  );
}
