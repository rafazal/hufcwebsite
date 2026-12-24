import { Link } from "react-router-dom";
import { donateLink, navLinks } from "../data/navLinks";
import { socialLinks } from "../data/socialLinks";
import { containerClass } from "../lib/styles";
import SocialIcon from "./SocialIcon";

const scrollToTop = () =>
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });

function Footer() {
  return (
    <footer className="mt-auto bg-hufc-navy-deep text-white">
      <div className="h-1.5 bg-hufc-yellow" />
      <div
        className={`${containerClass} flex flex-col items-center justify-between gap-6 py-10 sm:flex-row`}
      >
        <div className="flex items-center gap-3">
          <img
            src="/images/hufclogo.png"
            alt=""
            className="h-10 w-10 object-contain"
          />
          <div>
            <p className="m-0 font-display text-base font-extrabold tracking-tight">
              Heroes United FC
            </p>
            <p className="m-0 font-sans text-xs font-normal text-white/70">
              &copy; {new Date().getFullYear()} Heroes United FC. All rights reserved.
            </p>
          </div>
        </div>

        <nav
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-sans text-sm font-semibold"
          aria-label="Footer"
        >
          {[...navLinks, donateLink].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={scrollToTop}
              className="text-white/80 no-underline hover:text-hufc-yellow"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel ?? link.name}
              title={link.title}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-hufc-yellow/20 hover:text-hufc-yellow"
            >
              <SocialIcon name={link.name} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
