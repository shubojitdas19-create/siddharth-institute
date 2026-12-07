"use client";

import { useEffect, useState } from "react";
import { INSTITUTE } from "@/data/institute";

export interface PortalLinks {
  studentPortalUrl: string;
  staffPortalUrl: string;
  adminPortalUrl: string;
}

const DEFAULT_LINKS: PortalLinks = {
  studentPortalUrl: INSTITUTE.studentPortalUrl,
  staffPortalUrl: INSTITUTE.staffPortalUrl,
  adminPortalUrl: INSTITUTE.adminPortalUrl,
};

const LOCAL_PORTAL_BASE = "http://localhost:3000";

export function usePortalLinks(): PortalLinks {
  const [links, setLinks] = useState<PortalLinks>(DEFAULT_LINKS);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PORTAL_URL) return;
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      queueMicrotask(() => {
        setLinks({
          studentPortalUrl: `${LOCAL_PORTAL_BASE}/student/login`,
          staffPortalUrl: `${LOCAL_PORTAL_BASE}/staff/login`,
          adminPortalUrl: `${LOCAL_PORTAL_BASE}/login?next=%2Fadmin%2Facademic-management`,
        });
      });
    }
  }, []);

  return links;
}
