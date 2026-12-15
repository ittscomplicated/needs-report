import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";

const QUIET_MS = 800; // page counts as loaded after this long with no new requests

const sumBytes = (entries) =>
  entries.reduce((total, e) => total + (e.transferSize || 0), 0);

export default function usePageCost() {
  const router = useRouter();
  const [bytes, setBytes] = useState(0);
  const [loadMs, setLoadMs] = useState(null);

  const since = useRef(0); // only count resources that started after this
  const navStart = useRef(0); // when the current client navigation began
  const lastEnd = useRef(0); // latest responseEnd seen for this page
  const routeDone = useRef(true);
  const quietTimer = useRef(null);

  const finishWhenQuiet = () => {
    clearTimeout(quietTimer.current);
    quietTimer.current = setTimeout(() => {
      const end = Math.max(lastEnd.current, performance.now() - QUIET_MS);
      setLoadMs(Math.max(0, Math.round(end - navStart.current)));
    }, QUIET_MS);
  };

  // Hard load + live resource counting
  useEffect(() => {
    if (typeof PerformanceObserver === "undefined") return;
    try {
      performance.setResourceTimingBufferSize(1000);
    } catch {}

    setBytes(
      sumBytes(performance.getEntriesByType("navigation")) +
        sumBytes(performance.getEntriesByType("resource")),
    );
    const readHardLoad = () => {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav && nav.loadEventEnd > 0) setLoadMs(Math.round(nav.loadEventEnd));
    };
    if (document.readyState === "complete") readHardLoad();
    else
      window.addEventListener("load", () => setTimeout(readHardLoad, 0), {
        once: true,
      });

    const observer = new PerformanceObserver((list) => {
      const fresh = list
        .getEntries()
        .filter((e) => e.startTime >= since.current);
      if (!fresh.length) return;
      setBytes((b) => b + sumBytes(fresh));
      lastEnd.current = Math.max(
        lastEnd.current,
        ...fresh.map((e) => e.responseEnd),
      );
      if (routeDone.current && navStart.current > 0) finishWhenQuiet(); // still loading; push the timer back
    });
    observer.observe({ type: "resource" });

    return () => {
      observer.disconnect();
      clearTimeout(quietTimer.current);
    };
  }, []);

  // Client-side page changes
  useEffect(() => {
    const onStart = (url, { shallow } = {}) => {
      if (shallow) return;
      clearTimeout(quietTimer.current);
      since.current = performance.now();
      navStart.current = since.current;
      lastEnd.current = since.current;
      routeDone.current = false;
      setBytes(0);
      setLoadMs(null);
    };
    const onComplete = () => {
      routeDone.current = true;
      lastEnd.current = Math.max(lastEnd.current, performance.now());
      finishWhenQuiet();
    };

    router.events.on("routeChangeStart", onStart);
    router.events.on("routeChangeComplete", onComplete);
    router.events.on("routeChangeError", onComplete);
    return () => {
      router.events.off("routeChangeStart", onStart);
      router.events.off("routeChangeComplete", onComplete);
      router.events.off("routeChangeError", onComplete);
    };
  }, [router.events]);

  return { bytes, loadMs };
}
