import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marketing Asset Generator | AI-Powered Content Creation",
  description:
    "Transform your content into platform-perfect marketing assets for LinkedIn, Twitter, and TikTok using AI.",
  keywords: [
    "marketing",
    "AI",
    "content generation",
    "LinkedIn",
    "Twitter",
    "TikTok",
    "social media",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
