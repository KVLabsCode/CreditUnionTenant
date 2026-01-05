import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Loughrea Community | Connect, Share, Build Together",
  description: "A community platform for Loughrea based on Asset-Based Community Development. Share assets, collaborate on projects, and strengthen our community.",
  keywords: "Loughrea, County Galway, Ireland, community, ABCD, assets, projects, local businesses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
