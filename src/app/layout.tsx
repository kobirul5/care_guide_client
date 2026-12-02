import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Care Guide — Business Support & Digital Technology",
  description: "Back-office support, technology, and digital solutions for growing businesses in Bangladesh.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-neutral-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
