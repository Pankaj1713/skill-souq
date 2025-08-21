import { cookies } from "next/headers";

import HeaderDashboard from "@/components/header-footer/HeaderDashboard";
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
      <HeaderDashboard tokenValue={token}/>
      {children}
      <Footer />
    </>
  );
}
