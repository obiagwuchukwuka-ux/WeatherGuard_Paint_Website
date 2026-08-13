import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WeatherGuard Paints | Premium Paint Production & Color Consultation",
  description:
    "WeatherGuard delivers premium paints for interior and exterior decoration. Expert color consultation, durable weather-resistant formulas, and professional application services for homes and businesses.",
  keywords: [
    "WeatherGuard",
    "paint production",
    "color consultation",
    "interior decoration",
    "exterior decoration",
    "weather-resistant paint",
    "premium paint",
    "paint colors",
  ],
  authors: [{ name: "WeatherGuard Paints" }],
  openGraph: {
    title: "WeatherGuard Paints | Premium Paint & Color Solutions",
    description:
      "Transform your spaces with WeatherGuard's premium paints and expert color consultation. Interior, exterior, and everything in between.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
