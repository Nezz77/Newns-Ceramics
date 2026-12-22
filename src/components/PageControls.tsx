"use client";
import {useEffect, useRef, type MouseEvent} from "react";
import {usePathname} from "next/navigation";

function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = theme;
    try { localStorage.setItem("ceramics-theme", theme); } catch { /* Private browsing */ }
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  const box = event.currentTarget.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x,innerWidth-x), Math.max(y,innerHeight-y));
  root.style.setProperty("--origin", x+"px "+y+"px");
  root.style.setProperty("--reach", radius+50+"px");
  document.startViewTransition(apply);
}

export default function PageControls() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - innerHeight;
      const fraction = height > 0 ? Math.max(0, Math.min(1, scrollY / height)) : 0;
      if (bar.current) bar.current.style.transform = "scaleX("+fraction+")";
      if (top.current) {
        top.current.hidden = scrollY < 240;
        top.current.style.setProperty("--progress", fraction*360+"deg");
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  return <>
    <button className="theme-toggle" onClick={toggleTheme}>
      <span className="to-dark"><span className="sr-only">Switch to dark mode</span>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/></svg>
      </span>
      <span className="to-light"><span className="sr-only">Switch to light mode</span>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
      </span>
    </button>
    <div className="reading-progress" ref={bar} aria-hidden="true"/>
    <button hidden ref={top} className="back-top" aria-label="Back to top" onClick={() => {
      window.scrollTo({top:0});
      document.querySelector<HTMLAnchorElement>(".header-logo")?.focus({preventScroll:true});
    }}>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
    </button>
  </>;
}
