"use client";

import { useEffect, useRef, useState } from "react";

/** Image that fades in once loaded. */
export function FadeImg({ src, srcSet, sizes, alt, position, priority }: { src: string; srcSet?: string; sizes?: string; alt: string; position?: string; priority?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={loaded ? "loaded" : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const set = (d: boolean) => {
    const el = document.documentElement;
    if (d) el.dataset.theme = "dark";
    else delete el.dataset.theme;
    try {
      localStorage.setItem("io-theme", d ? "dark" : "light");
    } catch {}
    // Force Chrome to repaint inherited colours, then put the scroll position back.
    const x = window.scrollX, y = window.scrollY;
    el.style.display = "none";
    void el.offsetHeight;
    el.style.display = "";
    window.scrollTo({ left: x, top: y, behavior: "instant" });
    setDark(d);
  };
  return (
    <div className="xs" role="group" aria-label="Theme">
      <button type="button" onClick={() => set(false)} className={dark ? "faint" : undefined} aria-pressed={!dark}>
        Light
      </button>
      <span className="faint"> / </span>
      <button type="button" onClick={() => set(true)} className={dark ? undefined : "faint"} aria-pressed={dark}>
        Dark
      </button>
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="xs mono faint"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        });
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc" data-open={open}>
      <button type="button" className="acc-head" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <span className="acc-plus" aria-hidden>
          +
        </span>
      </button>
      <div className="acc-panel" inert={!open}>
        <div>{children}</div>
      </div>
    </div>
  );
}

export function Toc({ items }: { items: { id: string; nav: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    // The current section is the last one whose heading has passed 40% of the viewport.
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let cur = els[0]?.id;
      for (const e of els) if (e.getBoundingClientRect().top <= line) cur = e.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);
  return (
    <nav className="toc" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id}>
          {i.nav}
        </a>
      ))}
    </nav>
  );
}

/** Muted looping video that only plays while on screen, and not at all with reduced motion. */
export function AutoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      onLoadedData={() => setReady(true)}
      data-ready={ready}
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
    />
  );
}
