import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberSec Tools - Professional Security Solutions",
  description: "Comprehensive cybersecurity tools for network security, encryption, vulnerability assessment, and password management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
