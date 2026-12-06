"use client";

import { useState, type ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { LoginModal, type PortalRole } from "./LoginModal";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

export function SiteShell({ children }: { children: ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<PortalRole>("student");
  const [modalKey, setModalKey] = useState(0);

  function handleOpenLogin(role: PortalRole) {
    setLoginRole(role);
    setModalKey((k) => k + 1);
    setLoginOpen(true);
  }

  return (
    <>
      <AnnouncementBar />
      <Header onOpenLogin={handleOpenLogin} />
      <main className="flex-1">{children}</main>
      <Footer onOpenLogin={handleOpenLogin} />
      <FloatingWhatsApp />
      <LoginModal
        key={modalKey}
        open={loginOpen}
        onOpenChange={setLoginOpen}
        initialRole={loginRole}
      />
    </>
  );
}
