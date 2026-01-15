import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PermitIQX - Construction Opportunity Intelligence",
  description: "Real-time construction permits with premium exclusivity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
