"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { setSidebarOpen } from "@/store/slice/authSlice";
import { useAppDispatch } from "@/store/store";

const ProfileSidebar = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const links = [
    { href: "/profile", label: "Overview" },
    { href: "/my-courses", label: "My Courses" },
    { href: "/orders", label: "Orders" },
    { href: "/watched-history", label: "Watched History" },
    { href: "/buy-gift-card", label: "Buy a Gift Card" },
    { href: "/wallet", label: "Wallet" },
    { href: "/referral", label: "Referral" },
    { href: "/rewards", label: "Rewards" },
    { href: "/downloaded-courses", label: "Downloaded Courses" },
    { href: "/help-support", label: "Help & Support" },
  ];

  return (
    <div className="overflow-y-auto mt-4 flex-1">
      <div className="flex flex-col">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`links-trigger-custom ${
              pathname === href ? "text-primary font-semibold" : ""
            }`}
            data-state={pathname === href ? "active" : "inactive"}
            onClick={() => {
              if (window.innerWidth < 1024) {
                dispatch(setSidebarOpen(false));
              }
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProfileSidebar;
