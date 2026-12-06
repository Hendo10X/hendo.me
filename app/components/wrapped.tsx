"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/* hendo '26: the year, wrapped. Seven cards, one bright colour and one
   idea each. Counts cover 2026 only (public repos, posts dated 2026). */

type Palette = {
  bg: string; // whole page while the card is active
  fg: string; // text
  ink: string; // handwriting: always a shade or tint of the same hue as bg
};

const PALETTES: Palette[] = [
  { bg: "#1f4fff", fg: "#ffffff", ink: "#cdd9ff" }, // blue, pale blue pen
  { bg: "#ff5a4d", fg: "#2a0705", ink: "#7a0d06" }, // coral, brick pen
  { bg: "#1fcf8a", fg: "#03291a", ink: "#075c3a" }, // green, forest pen
  { bg: "#ffd23f", fg: "#1b1403", ink: "#8a4b00" }, // yellow, amber pen
  { bg: "#6a45ff", fg: "#ffffff", ink: "#ded5ff" }, // violet, lilac pen
  { bg: "#ff5fa8", fg: "#2b0418", ink: "#85003f" }, // pink, berry pen
  { bg: "#111111", fg: "#fdfdfc", ink: "#7aa2ff" }, // ink, site blue pen
];

const vars = (p: Palette) =>
  ({ "--cbg": p.bg, "--cfg": p.fg, "--cink": p.ink }) as CSSProperties;

const lostGuard = [
  "Undo had one job.",
  "One song broke every save.",
  "My C: drive filled up.",
  "Claude won't run inside Claude.",
  "A one-line diff counted as four.",
  "Zip codes. Still.",
];

const cards: ReactNode[] = [
  <>
    <p className="w26-eyebrow">hendo &rsquo;26</p>
    <h1 className="w26-head">The year, wrapped.</h1>
    <p className="w26-sub">
      Twelve months of building things nobody asked for, with breaks for
      football and Sudoku.
    </p>
    <p className="w26-scribble">yes, again</p>
  </>,
  <>
    <p className="w26-eyebrow">things started</p>
    <p className="w26-huge">38</p>
    <p className="w26-sub">
      public projects this year, from payments plumbing to a dog you save by
      stacking blocks.
    </p>
    <p className="w26-scribble">who is going to use all of these??</p>
  </>,
  <>
    <p className="w26-eyebrow">languages spoken to computers</p>
    <p className="w26-huge">7</p>
    <p className="w26-sub">
      TypeScript, Rust, Go, Python, Kotlin, GDScript, and plain old JavaScript.
    </p>
    <p className="w26-scribble">Rust showed up uninvited and never left</p>
  </>,
  <>
    <p className="w26-eyebrow">the range</p>
    <h2 className="w26-head">6 lanes, one restless brain.</h2>
    <p className="w26-sub">
      Fintech infrastructure, a headless CMS, a whole code editor, three Godot
      games, and client work on the side.
    </p>
    <p className="w26-scribble">focus is a rumour</p>
  </>,
  <>
    <p className="w26-eyebrow">words, strung together</p>
    <p className="w26-huge">8</p>
    <p className="w26-sub">
      essays and roughly 8,700 words, on undo, learning, Mithril, and building
      an editor from scratch.
    </p>
    <p className="w26-scribble">one is entirely about Ctrl+Z</p>
  </>,
  <>
    <p className="w26-eyebrow">stoic in theory</p>
    <h2 className="w26-head">{lostGuard.length} times I lost my guard.</h2>
    <ul className="w26-ledger">
      {lostGuard.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    <p className="w26-scribble">Marcus Aurelius had no comment</p>
  </>,
  <>
    <p className="w26-eyebrow">that&rsquo;s &rsquo;26</p>
    <h2 className="w26-head">See you in &rsquo;27.</h2>
    <p className="w26-sub">
      Still building small, specific, thoughtfully engineered things. Thanks for
      scrolling.
    </p>
    <div className="w26-actions">
      <Link href="/works" className="w26-btn solid">
        See the works
      </Link>
      <Link href="/" className="w26-btn ghost">
        Back home
      </Link>
    </div>
    <p className="w26-scribble">always building, Hendo</p>
  </>,
];

export default function Wrapped() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The active card is whichever one crosses the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.i));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    wrap.current
      ?.querySelectorAll(".w26-card")
      .forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Arrows, space, Home and End move between cards.
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const target: Record<string, number> = {
        ArrowDown: active + 1,
        PageDown: active + 1,
        " ": active + 1,
        ArrowUp: active - 1,
        PageUp: active - 1,
        Home: 0,
        End: cards.length - 1,
      };
      const i = target[ev.key];
      if (i === undefined) return;
      ev.preventDefault();
      wrap.current
        ?.querySelector(`.w26-card[data-i="${i}"]`)
        ?.scrollIntoView({ block: "center" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const palette = PALETTES[active];

  return (
    <div className="w26" ref={wrap} style={vars(palette)}>
      {/* One colour for the whole page. Mobile browsers tint the status bar
          from theme-color or the html/body background, so all of them follow
          the active card; the cards themselves are transparent. Keep this a
          normal scrolling document: with a fixed full-screen scroller, in-app
          browsers (X) hold on to the previous colour. */}
      <meta name="theme-color" content={palette.bg} />
      <style>{`html,body{background:${palette.bg}}`}</style>

      <div className="w26-progress" aria-hidden="true">
        {cards.map((_, i) => (
          <span key={i} className={i <= active ? "on" : undefined} />
        ))}
      </div>

      <Link href="/" className="w26-close" aria-label="Close wrapped">
        ×
      </Link>

      {cards.map((card, i) => (
        <section key={i} className="w26-card" data-i={i}>
          <div className="w26-inner">{card}</div>
          {i === 0 && <span className="w26-cue">scroll</span>}
        </section>
      ))}
    </div>
  );
}
