"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { NewsletterProvider } from "./newsletter-provider";
import { SiteIntro } from "./site-intro";

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // This frame persists across client navigations. Leaving home ends eligibility
  // for this document, even if the visitor returns before the animation ends.
  const [canShowIntro, setCanShowIntro] = useState(pathname === "/");
  useEffect(() => {
    if (pathname !== "/") setCanShowIntro(false);
  }, [pathname]);

  return pathname.startsWith("/admin") ? (
    <>{children}</>
  ) : (
    <NewsletterProvider>
      {canShowIntro && pathname === "/" && <SiteIntro />}
      <Header />
      {children}
      <Footer />
    </NewsletterProvider>
  );
}
