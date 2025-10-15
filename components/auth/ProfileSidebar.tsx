"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";


const ProfileSidebar = () => {
  const { t } = useTranslation();

  const pathname = usePathname();

  const links = [
    { href: "/profile", label: t('UPDATE.PROFILE_SIDEBAR.OVERVIEW') },
    { href: "/my-courses", label: t('UPDATE.PROFILE_SIDEBAR.MY_COURSES') },
    { href: "/orders", label: t('UPDATE.PROFILE_SIDEBAR.ORDERS') },
    { href: "/watched-history", label: t('UPDATE.PROFILE_SIDEBAR.WATCHED_HISTORY') },
    { href: "/buy-gift-card", label: t('UPDATE.PROFILE_SIDEBAR.BUY_A_GIFT_CARD') },
    { href: "/wallet", label: t('UPDATE.PROFILE_SIDEBAR.WALLET') },
    { href: "/referral", label: t('UPDATE.PROFILE_SIDEBAR.REFERRAL') },
    { href: "/rewards", label: t('UPDATE.PROFILE_SIDEBAR.REWARDS') },
    { href: "/downloaded-courses", label: t('UPDATE.PROFILE_SIDEBAR.DOWNLOADED_COURSES') },
    { href: "/help-support", label: t('UPDATE.PROFILE_SIDEBAR.HELP_AND_SUPPORT') },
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
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProfileSidebar;
