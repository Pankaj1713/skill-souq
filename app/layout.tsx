"use client";

import { Toaster } from "sonner";
import { Provider } from "react-redux";
import Wrapper from "./Wrepper";
import "./globals.css";
import { store } from "@/store/store";
import { Manrope, Montserrat } from "next/font/google";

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
      <body className={manrope.className}>
        <Toaster />
        <Provider store={store}>
          <Wrapper>{children}</Wrapper>
        </Provider>
      </body>
    </html>
  );
}
