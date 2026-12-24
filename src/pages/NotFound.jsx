import { Link } from "react-router-dom";
import { navLinks } from "../data/navLinks";
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
  outlineButtonClass,
  primaryButtonClass,
} from "../lib/styles";
import { usePageMeta } from "../lib/usePageMeta";

// Shown for any address that doesn't match a page (see the "*" route in App.jsx).
function NotFound() {
  usePageMeta({ title: "Page Not Found", noindex: true });
  const otherPages = navLinks.filter((link) => link.to !== "/");

  return (
    <section className="bg-hufc-ice pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div
        className={`${containerClass} flex flex-col items-center text-center`}
      >
        <p className={`${eyebrowClass} text-hufc-blue-dark`}>Error 404</p>
        <h1
          className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-5xl`}
        >
          Page Not Found
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className={`mt-5 mb-0 max-w-xl ${bodyTextClass} text-hufc-muted`}>
          The page you're looking for doesn't exist or may have moved. Check the
          address, or head back to the home page.
        </p>

        <Link to="/" className={`mt-8 ${primaryButtonClass}`}>
          Back to Home
        </Link>

        <nav aria-label="Other pages" className="mt-6 flex flex-wrap justify-center gap-3">
          {otherPages.map((link) => (
            <Link key={link.to} to={link.to} className={outlineButtonClass}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

export default NotFound;
