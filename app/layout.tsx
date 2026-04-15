import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Repair Request Tracker",
  description: "A beginner-friendly full-stack Next.js project."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
