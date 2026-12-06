import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LICENSE } from "@/lib/site";
import { openConsentSettings } from "@/lib/consent";

const WORDMARK = "/images/wix/05a926_ebb111416e6841a5bf276ffa9a1b322c.png";

function current(path: string, href: string) {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(href + "/");
}

export function SiteFrame({ children, home }: { children: ReactNode; home?: boolean }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!home);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        toggleRef.current?.focus();
      }
      return;
    }
    const scrollY = window.scrollY;
    body.dataset.menuScroll = String(scrollY);
    root.classList.add("menu-open");
    body.classList.add("menu-open");
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    wasOpen.current = true;
    menuRef.current?.querySelector("a")?.focus();
    return () => {
      const y = Number(body.dataset.menuScroll || "0");
      root.classList.remove("menu-open");
      body.classList.remove("menu-open");
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      delete body.dataset.menuScroll;
      window.scrollTo(0, y);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
      | "/dream-bathroom"
      | "/can-we-build"
      | "/privacy",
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
            <img src={WORDMARK} alt="JC Enterprises" width={600} height={50} />
          </Link>
          <nav id="top-menu" ref={menuRef} className={open ? "open" : ""}>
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
              {item("/can-we-build", "Can We Build?")}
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
              ref={toggleRef}
              className="nav-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="top-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <button className="menu-backdrop" type="button" aria-label="Close menu" onClick={() => setOpen(false)} />
      ) : null}
      <main>{children}</main>
      <footer id="footer-row">
        <div id="footer">
          <div>
            <img src={WORDMARK} alt="" width={600} height={50} />
            <p className="motto">Seattle’s premier home builder and remodeler since 1984</p>
          </div>
          <div>
            <h2>Visit</h2>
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
            <h2>Pages</h2>
            <p>
              <Link to="/">Home</Link>
            </p>
            <p>
              <Link to="/jc-gallery" search={{ filter: "all" }}>Work</Link>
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
              <Link to="/can-we-build">Can We Build?</Link>
            </p>
            <p>
              <Link to="/contact-us">Contact</Link>
            </p>
          </div>
          <p className="legal">
            <Link to="/privacy">Privacy</Link>
            <button type="button" onClick={() => openConsentSettings()}>
              Cookie settings
            </button>
          </p>
          <p className="copy">JC Enterprises Construction Services · Bellevue, Washington</p>
        </div>
      </footer>
    </div>
  );
}
