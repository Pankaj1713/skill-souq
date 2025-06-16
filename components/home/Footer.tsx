import Link from "next/link";
import { Button } from "../ui/button";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 pt-12 pb-3">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="md:w-1/2">
          <h2 className="text-xl font-semibold mb-4">
            Building New Skills.
            <br />
            The Future of Learning Is Here (and It's Fun)
            <span className="ml-2 inline-block bg-green-700 text-white font-bold text-sm px-2 py-1 rounded-full">
              S
            </span>
          </h2>
          <Link href="/contact">
            <Button variant="primary">Contact Us</Button>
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
    </footer>
  );
};

export default Footer;
