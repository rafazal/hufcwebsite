import { Link } from "react-router-dom";
import { socialLinks } from "../data/socialLinks";
import { containerClass } from "../lib/styles";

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
              &copy; 2026 Heroes United FC. All rights reserved.
            </p>
          </div>
        </div>

        <nav
          className="flex gap-6 font-sans text-sm font-semibold"
          aria-label="Footer"
        >
          <Link
            to="/"
            onClick={() =>
              window.scrollTo({ top: 0, left: 0, behavior: "instant" })
            }
            className="text-white/80 no-underline hover:text-hufc-yellow"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() =>
              window.scrollTo({ top: 0, left: 0, behavior: "instant" })
            }
            className="text-white/80 no-underline hover:text-hufc-yellow"
          >
            About Us
          </Link>
          <Link
            to="/donate"
            onClick={() =>
              window.scrollTo({ top: 0, left: 0, behavior: "instant" })
            }
            className="text-white/80 no-underline hover:text-hufc-yellow"
          >
            Donate
          </Link>
          <Link
            to="/contact"
            onClick={() =>
              window.scrollTo({ top: 0, left: 0, behavior: "instant" })
            }
            className="text-white/80 no-underline hover:text-hufc-yellow"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-hufc-yellow/20"
            >
              <img src={link.image} alt="" className="h-5 w-5 object-contain" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
