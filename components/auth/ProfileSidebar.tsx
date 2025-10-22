"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";
import { useAppDispatch } from "@/store/store";
import { setSidebarOpen } from "@/store/slice/authSlice";


const ProfileSidebar = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const pathname = usePathname();

  const links = [
    { href: "/profile", label: "Overview" },
    { href: "/my-courses", label: "My Courses" },
    { href: "/orders", label: "Orders" },
    { href: "/watched-history", label: "Watched History" },
    { href: "/buy-gift-card", label: "Buy a Gift Card" },
    { href: "/wallet", label: "Wallet" },
    { href: "/my-gift-cards", label: "My Gift Cards" },
    { href: "/referral", label: "Referral" },
    { href: "/rewards", label: "Rewards" },
    // { href: "/downloaded-courses", label: "Downloaded Courses" },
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
            data-state={pathname === href ? t('UPDATE.PROFILE_SIDEBAR.ACTIVE') : t('UPDATE.PROFILE_SIDEBAR.INACTIVE')}
            onClick={() => dispatch(setSidebarOpen(false))}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProfileSidebar;
