import { Menu, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { lockedHomeFooterCopy, navItems, navPrimaryCta } from "../data/siteContent";

const TICKER_ITEMS = ["AIORA TALKS", "AIORA VISION", "AIORA OS", "REAL ROI. RELIABLY."];

function BrandMark() {
  return (
    <Link className="brand" to="/" aria-label="AIORA home">
      <span className="brand-word">AIORA</span>
      <span className="brand-slash">/</span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef(false);
  const focusMainAfterNavigationRef = useRef(false);

  const closeMenu = useCallback((returnFocus = false) => {
    returnFocusRef.current = returnFocus;
    setOpen(false);
  }, []);

  useEffect(() => {
    closeMenu(false);
  }, [closeMenu, location.pathname]);

  useEffect(() => {
    if (open || !focusMainAfterNavigationRef.current) return;
    focusMainAfterNavigationRef.current = false;
    window.requestAnimationFrame(() => document.getElementById("main-content")?.focus());
  }, [location.pathname, open]);

  useEffect(() => {
    const regions = [document.querySelector("main"), document.querySelector("footer")].filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );

    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      regions.forEach((region) => {
        region.inert = true;
        region.setAttribute("aria-hidden", "true");
      });
      window.requestAnimationFrame(() => navRef.current?.querySelector<HTMLElement>("a[href]")?.focus());
    } else {
      regions.forEach((region) => {
        region.inert = false;
        region.removeAttribute("aria-hidden");
      });
      if (returnFocusRef.current) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    }

    return () => {
      document.body.style.overflow = "";
      regions.forEach((region) => {
        region.inert = false;
        region.removeAttribute("aria-hidden");
      });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = navRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeMenu, open]);

  return (
    <header className="site-header">
      <BrandMark />
      <nav id="primary-navigation" ref={navRef} className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary navigation">
        <div className="mobile-nav-head">
          <BrandMark />
          <button type="button" onClick={() => closeMenu(true)} aria-label="Close navigation"><X size={20} /></button>
        </div>
        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              onClick={() => { focusMainAfterNavigationRef.current = true; }}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
        <Link className="nav-cta mobile-nav-cta" to={navPrimaryCta.href} onClick={() => { focusMainAfterNavigationRef.current = true; }}>
          <span>{navPrimaryCta.text}</span><span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <Link className="nav-cta desktop-nav-cta" to={navPrimaryCta.href} onClick={() => { focusMainAfterNavigationRef.current = true; }}>
        <span>{navPrimaryCta.text}</span><span aria-hidden="true">↗</span>
      </Link>
      <button
        ref={menuButtonRef}
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="primary-navigation"
        aria-label="Open navigation"
        onClick={() => setOpen(true)}
      >
        <Menu size={21} />
      </button>
    </header>
  );
}

function Ticker() {
  return (
    <div className="site-ticker" aria-hidden="true">
      <div>{[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => <span key={`${item}-${index}`}>{item}<b>◆</b></span>)}</div>
    </div>
  );
}

function Footer() {
  return (
    <>
      <Ticker />
      <footer className="site-footer">
        <div className="footer-statement">
          <BrandMark />
          <h2>Build the AI system your operation can prove.</h2>
          <p>{lockedHomeFooterCopy}</p>
          <Link className="button button-light" to="/contact"><span>BOOK A MEETING</span><span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-links">
          <div><span>NAVIGATION</span>{navItems.slice(0, 4).map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div>
          <div><span>AIORA</span>{navItems.slice(4).map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}<Link to="/contact">BOOK A STRATEGY CALL</Link></div>
        </div>
        <div className="footer-bottom"><span>AIORA / PUNE, INDIA</span><span>OUTCOME-LED AI SYSTEMS</span></div>
      </footer>
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient-field" aria-hidden="true"><i /><i /><i /></div>
      <div className="site-frame">
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </div>
    </>
  );
}
