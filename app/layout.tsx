import "./globals.css";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import ClientProviders from "./ClientProviders";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "SkillSouq | Learn New Skills Online",
  description:
    "Discover expert-led courses on SkillSouq. Learn technology, business, design, and more at your own pace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.png" />
      <body className={manrope.className}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
