"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "../ui/button";

const Footer = () => {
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
                Building New Skills.The Future of Learning Is
                <br />
                <div className="flex items-center">
                  Here (and It's Fun)
                  <span className="ml-2 bg-green-700 text-[#D3F98B] font-bold text-sm rounded-full w-6 h-6 rounded-full flex justify-center items-center">
                    S
                  </span>
                </div>
              </h2>
              <Link href="/contact">
                <Button variant="primary" className="px-8 py-4">
                  Contact Us
                </Button>
              </Link>
            </div>

            <div className="md:w-1/2 flex flex-col sm:flex-row gap-12 justify-end">
              <div>
                <h4 className="text-lg font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-textGray text-sm">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/team">Team</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-textGray text-sm">
                  <li>
                    <Link href="/news">News and Events</Link>
                  </li>
                  <li>
                    <Link href="/invest">Invest in Us</Link>
                  </li>
                  <li>
                    <Link href="/team">Team</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-textGray text-sm">
            © 2025 by SkillSouq
          </div>
        </div>
      </footer>
    );
  }
};

export default Footer;
