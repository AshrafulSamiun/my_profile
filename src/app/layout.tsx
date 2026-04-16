import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ashraful Islam | Senior Web Developer & CTO",
  description: "Senior Software Engineer & CTO with 10+ years of experience building ERP, SaaS, and business automation software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/Ashraful_Islam.jpg" type="image/jpeg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
