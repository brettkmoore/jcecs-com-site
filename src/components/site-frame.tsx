import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LICENSE } from "@/lib/site";

const WORDMARK = "/images/wix/05a926_ebb111416e6841a5bf276ffa9a1b322c.png";

function current(path: string, href: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href + "/");
}

export function SiteFrame({ children, home }: { children: ReactNode; home?: boolean }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!home);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);
  const servicesOn =
    current(path, "/what-we-do") ||
    current(path, "/luxury-custom-builds") ||
    current(path, "/remodeling-and-renovations") ||
    current(path, "/maintenance") ||
    current(path, "/dream-bathroom");

  const item = (
    href:
      | "/"
      | "/about-us"
      | "/why-us"
      | "/what-we-do"
      | "/jc-gallery"
      | "/contact-us"
      | "/luxury-custom-builds"
      | "/remodeling-and-renovations"
      | "/maintenance"
      | "/dream-bathroom",
    label: string,
  ) => (
    <li className={current(path, href) ? "current" : ""}>
      <Link to={href} onClick={() => setOpen(false)}>
        {label}
      </Link>
    </li>
  );

  return (
    <div className={home ? "is-home" : "is-page"}>
      <header id="header" className={solid || open ? "is-solid" : ""}>
        <div className="header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src={WORDMARK} alt="JC Enterprises" />
          </Link>
          <nav id="top-menu" className={open ? "open" : ""}>
            <ul>
              <li className="mobile-call">
                <a href="tel:+14256437986">(425) 643-7986</a>
              </li>
              {item("/", "Home")}
              {item("/jc-gallery", "Work")}
              <li className={servicesOn ? "current" : ""}>
                <Link to="/what-we-do" onClick={() => setOpen(false)}>
                  Services
                </Link>
                <ul>
                  {item("/luxury-custom-builds", "Custom Homes")}
                  {item("/remodeling-and-renovations", "Remodels")}
                  {item("/dream-bathroom", "Bathrooms")}
                  <li>
                    <Link to="/jc-gallery" search={{ filter: "decks" }} onClick={() => setOpen(false)}>
                      Decks
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/jc-gallery"
                      search={{ filter: "outdoor-kitchens" }}
                      onClick={() => setOpen(false)}
                    >
                      Outdoor Kitchens
                    </Link>
                  </li>
                  {item("/maintenance", "Maintenance")}
                </ul>
              </li>
              {item("/about-us", "About")}
              {item("/why-us", "Why Us")}
              {item("/contact-us", "Contact")}
            </ul>
          </nav>
          <div className="header-end">
            <a className="header-phone" href="tel:+14256437986">
              <span className="phone-full">(425) 643-7986</span>
              <span className="phone-short">Call</span>
            </a>
            <Link className="btn header-cta" to="/contact-us">
              Start a conversation
            </Link>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {children}
      <footer id="footer-row">
        <div id="footer">
          <div>
            <img src={WORDMARK} alt="" />
            <p className="motto">Seattle’s premier home builder and remodeler since 1984</p>
          </div>
          <div>
            <h3>Visit</h3>
            <p>
              1489 130th Ave NE #2398
              <br />
              Bellevue, WA 98005
              <br />
              Mon–Fri, 7am–4pm
            </p>
            <p>
              <a href="tel:+14256437986">(425) 643-7986</a>
              <br />
              Fax (425) 562-6904
            </p>
            <p>WA Contractor License #{LICENSE}</p>
          </div>
          <div>
            <h3>Pages</h3>
            <p>
              <Link to="/">Home</Link>
            </p>
            <p>
              <Link to="/jc-gallery">Work</Link>
            </p>
            <p>
              <Link to="/what-we-do">Services</Link>
            </p>
            <p>
              <Link to="/about-us">About</Link>
            </p>
            <p>
              <Link to="/why-us">Why Us</Link>
            </p>
            <p>
              <Link to="/contact-us">Contact</Link>
            </p>
          </div>
          <p className="copy">JC Enterprises Construction Services · Bellevue, Washington</p>
        </div>
      </footer>
    </div>
  );
}
