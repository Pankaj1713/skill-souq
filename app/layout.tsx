import "./globals.css";
import { Manrope } from "next/font/google";
import ClientProviders from "./ClientProviders";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.ico" />
      <body className={manrope.className}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
