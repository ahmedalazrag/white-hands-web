"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { BrandPreloader, PageTransition } from "@/components/motion/MotionPrimitives";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

/**
 * Renders the public editorial shell (Header, Footer, MobileBottomNav, Preloader, Analytics)
 * on visitor routes, while keeping `/admin` 100% isolated from public chrome and analytics.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <BrandPreloader />
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <MobileBottomNav />
      </div>
      <Analytics />
    </>
  );
}
