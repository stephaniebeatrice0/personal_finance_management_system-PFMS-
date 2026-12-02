"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PageLoader } from "@/components/page-loader";

const MIN_VISIBLE_MS = 600; 
const MAX_VISIBLE_MS = 10000;

export function NavigationLoader() {
  const pathname = usePathname();
  // Starts visible so it is already on screen during first load / reload
  const [visible, setVisible] = useState(true);
  const visibleRef = useRef(true);
  const startedAt = useRef(Date.now());
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const firstRun = useRef(true);

  const show = () => {
    startedAt.current = Date.now();
    visibleRef.current = true;
    setVisible(true);
    clearTimeout(hideTimer.current);
    clearTimeout(safetyTimer.current);
    safetyTimer.current = setTimeout(hide, MAX_VISIBLE_MS);
  };

  const hide = () => {
    clearTimeout(hideTimer.current);
    clearTimeout(safetyTimer.current);
    visibleRef.current = false;
    setVisible(false);
  };

  const scheduleHide = () => {
    clearTimeout(hideTimer.current);
    const remaining = Math.max(
      0,
      MIN_VISIBLE_MS - (Date.now() - startedAt.current),
    );
    hideTimer.current = setTimeout(hide, remaining);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const anchor = (e.target as Element | null)?.closest?.("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      show();
    };
    const onPopState = () => show(); // browser back / forward

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimeout(hideTimer.current);
      clearTimeout(safetyTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Route changed (covers links, router.push, redirects) or initial mount
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      startedAt.current = Date.now();
      if (document.readyState === "complete") {
        scheduleHide();
      } else {
        const onLoad = () => scheduleHide();
        window.addEventListener("load", onLoad, { once: true });
        return () => window.removeEventListener("load", onLoad);
      }
      return;
    }
    if (!visibleRef.current) show();
    scheduleHide();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-background,#fff)]"
      aria-busy="true"
    >
      <PageLoader />
    </div>
  );
}
