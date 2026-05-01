import type { Metadata } from "next";
import "./globals.css";
import ThemeRegistry from "@/app/providers/ThemeRegistry";

export const metadata: Metadata = {
  title: "Platform Performance Dashboard",
  description: "MUI analytics dashboard built with Next.js and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
