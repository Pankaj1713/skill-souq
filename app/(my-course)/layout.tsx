import { cookies } from "next/headers";

import Header from "@/components/header-footer/MainHeader";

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
    </>
  );
}
