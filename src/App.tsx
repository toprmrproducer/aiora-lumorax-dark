import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Lenis from "lenis";
import { SiteShell } from "./components/SiteShell";
import { ActionButton, Eyebrow } from "./components/TemplateComponents";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { ContactPage } from "./pages/ContactPage";
import { productPages } from "./data/siteContent";

const routeMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "AIORA | Outcome-led AI systems",
    description: "AIORA builds outcome-led Voice, Vision, and operations systems for real business workflows.",
  },
  "/talks": {
    title: "AIORA Talks | AI voice workflows",
    description: "AIORA Talks handles inbound calls, captures intent, and moves customers toward an approved next step.",
  },
  "/vision": {
    title: "AIORA Vision | Reviewable camera alerts",
    description: "AIORA Vision surfaces configured camera events with context so teams can review and respond faster.",
  },
  "/os": {
    title: "AIORA OS | Business workflow control",
    description: "AIORA OS connects customer conversations and operational work to the systems your team already uses.",
  },
  "/case-studies": {
    title: "AIORA Case Studies | Workflow proof",
    description: "Review AIORA deployment context with measured results kept separate from evidence still awaiting approval.",
  },
  "/contact": {
    title: "Contact AIORA | Map one workflow",
    description: "Share the repeated workflow, operating owner, baseline, and review window you want AIORA to assess.",
  },
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPathname = pathname.replace(/\/+$/, "") || "/";
    const metadata = routeMetadata[normalizedPathname] ?? {
      title: "Page not found | AIORA",
      description: "The requested AIORA page could not be found.",
    };
    document.title = metadata.title;

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = metadata.description;
  }, [pathname]);

  return null;
}

function ScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchInertiaExponent: 1.7,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    const handleVisibility = () => {
      if (document.hidden) lenis.stop();
      else lenis.start();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", handleVisibility);
      lenis.destroy();
    };
  }, []);

  return null;
}

function NotFoundPage() {
  return (
    <section className="inner-hero">
      <div>
        <Eyebrow>AIORA / 404</Eyebrow>
        <h1>That page is not part of the system.</h1>
        <p>The address may be outdated. Return to AIORA or choose a product from the navigation.</p>
        <div className="button-row"><ActionButton to="/">RETURN HOME</ActionButton></div>
      </div>
      <div className="inner-hero-art" aria-hidden="true" />
    </section>
  );
}

export default function App() {
  return (
    <SiteShell>
      <ScrollReset />
      <SmoothScroll />
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/talks" element={<ProductPage page={productPages.talks} />} />
        <Route path="/vision" element={<ProductPage page={productPages.vision} />} />
        <Route path="/os" element={<ProductPage page={productPages.os} />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteShell>
  );
}
