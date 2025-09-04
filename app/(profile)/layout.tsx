import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Header from "@/components/header-footer/MainHeader";
import Profile from "@/components/auth/Profile";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  return (
    <>
      <Header tokenValue={token} />
      <div className="mx-auto">
        <Profile children={children}/>
      </div>
    </>
  );
}
