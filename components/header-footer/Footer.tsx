"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";

import { Button } from "../ui/button";

const Footer = () => {
  const { t } = useTranslation();
  const path = usePathname();

  if (path === "/chat") {
    return null;
  } else {
    return (
      <footer className="bg-black text-white pt-12 pb-3">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="mx-auto flex flex-col md:flex-row justify-between gap-12">
            <div className="w-full md:w-1/2">
              <h2 className="capitalize text-sm md:text-xl font-semibold mb-4 font-pepi">
                {t('UPDATE.FOOTER.BUILDING_NEW_SKILLS')}
                <br />
                <div className="flex items-center">
                  {t('UPDATE.FOOTER.HERE')}
                  <span className="ms-2 bg-green-700 text-[#D3F98B] font-bold text-sm rounded-full w-6 h-6 rounded-full flex justify-center items-center">
                    S
                  </span>
                </div>
              </h2>
              <Link href="/contact">
                <Button variant="primary" className="px-8 py-4">
                  {t('UPDATE.FOOTER.BUTTON')}
                </Button>
              </Link>
            </div>

            <div className="md:w-1/2 flex flex-col sm:flex-row gap-12 justify-end">
              <div>
                <h4 className="text-lg font-semibold mb-4">{t('UPDATE.FOOTER.COMPANY')}</h4>
                <ul className="space-y-2 text-textGray text-sm">
                  <li>
                    <Link href="/">{t('UPDATE.FOOTER.HOME')}</Link>
                  </li>
                  <li>
                    <Link href="/about">{t('UPDATE.FOOTER.ABOUT')}</Link>
                  </li>
                  <li>
                    <Link href="/team">{t('UPDATE.FOOTER.TEAM')}</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">{t('UPDATE.FOOTER.LRGAL')}</h4>
                <ul className="space-y-2 text-textGray text-sm">
                  <li>
                    <Link href="/news">{t('UPDATE.FOOTER.NEWS_AND_EVENTS')}</Link>
                  </li>
                  <li>
                    <Link href="/invest">{t('UPDATE.FOOTER.INVEST_IN_US')}</Link>
                  </li>
                  <li>
                    <Link href="/team">{t('UPDATE.FOOTER.TEAM')}</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-textGray text-sm">
            {t('UPDATE.FOOTER.COPY_RIGHT')}
          </div>
        </div>
      </footer>
    );
  }
};

export default Footer;
