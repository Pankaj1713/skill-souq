import { cookies } from "next/headers";

import Header from "@/components/header-footer/MainHeader";
import Footer from "@/components/header-footer/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  return (
    <>
      <Header tokenValue={token}/>
      {children}
      <Footer />
    </>
  );
}
