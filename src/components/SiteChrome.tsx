"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import AIAssistant from "./AIAssistant";
import Footer from "./Footer";
import LiveChat from "./LiveChat";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Standalone pages (e.g. the /links link-in-bio page) render full-screen,
  // without the site header, footer or chat widgets.
  if (pathname === "/links") {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <AIAssistant />

      <main className="flex-grow relative pt-8">
        {/* Subtle background glow effect like the V2 site */}
        <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#ff2a70]/20 blur-[120px]"></div>
          <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#00f2fe]/10 blur-[120px]"></div>
        </div>
        {children}
      </main>
      <Footer />
      <LiveChat />
    </>
  );
}
