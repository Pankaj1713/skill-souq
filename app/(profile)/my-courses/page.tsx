"use client";

import React, { useEffect, useState } from "react";
import { DirectionProvider } from "@radix-ui/react-direction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Progress from "@/components/my-courses/Progress";
import Wishlist from "@/components/my-courses/Wishlist";
import BackButtton from "@/components/auth/BackButtton";
import useTranslation from "@/hooks/useTranslation";


const Page = () => {
  const { t } = useTranslation();

  // client-only: detect direction after mount to avoid SSR/hydration mismatches
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const resolveDir = (): "ltr" | "rtl" => {
      const bodyDir = document.body?.getAttribute("dir") || "";
      const htmlDir = document.documentElement?.getAttribute("dir") || "";
      const docDir = document.dir || "";
      const resolved = bodyDir || htmlDir || docDir || "ltr";
      return resolved === "rtl" ? "rtl" : "ltr";
    };

    // set initial
    setDir(resolveDir());
    setMounted(true);

    // keep in sync if dir changes at runtime
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && (m as MutationRecord).attributeName === "dir") {
          setDir(resolveDir());
          break;
        }
      }
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: ["dir"] });
    }

    return () => observer.disconnect();
  }, []);

  // wait until we've read the real dir on the client; prevents Radix from injecting wrong dir during mount
  if (!mounted) return null;

  return (
    <DirectionProvider dir={dir}>
      <div>
        <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
          {t('UPDATE.PROFILE_MY_COURSES_PAGE.MY_COURSES')}
        </h2>
        <BackButtton title="My Courses" />

        {/* tabs section start */}
        <Tabs defaultValue="In Progress" className="w-full">
          <TabsList className="justify-start mb-6 overflow-x-auto">
            {/* use gap-3 (RTL-safe) instead of space-x-3 */}
            <div className="w-full md:w-auto flex gap-3 bg-[#0F431F] md:bg-transparent">
              <TabsTrigger
                value="In Progress"
                className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
              >
                {t('UPDATE.PROFILE_MY_COURSES_PAGE.IN_PROGRESS')}
              </TabsTrigger>

              <TabsTrigger
                value="Completed"
                className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
              >
                {t('UPDATE.PROFILE_MY_COURSES_PAGE.COMPLETED')}
              </TabsTrigger>

              <TabsTrigger
                value="Watchlist"
                className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
              >
                {t('UPDATE.PROFILE_MY_COURSES_PAGE.WISHLIST')}
              </TabsTrigger>
            </div>
          </TabsList>

          <>
            <TabsContent value="In Progress">
              <Progress value="Progress" />
            </TabsContent>

            <TabsContent value="Completed">
              <Progress value="Completed" />
            </TabsContent>

            <TabsContent value="Watchlist">
              <Wishlist />
            </TabsContent>
          </>
        </Tabs>
        {/* tabs section end */}
      </div>
    </DirectionProvider>
  );
};

export default Page;
