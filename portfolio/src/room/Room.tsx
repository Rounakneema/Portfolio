"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowUpRight,
  X,
  Check,
  Phone,
  BriefcaseBusiness,
  Wrench,
  Monitor,
  Layers,
  Server,
  GitPullRequest,
  Boxes,
} from "lucide-react";
import { stations } from "./stations";
import type { studio } from "./studio";
import styles from "./room.module.css";

const icons = [
  Monitor,
  GitPullRequest,
  Layers,
  Boxes,
  Server,
  Phone,
  Wrench,
  BriefcaseBusiness,
];
const pins = [
  [17, 27],
  [27, 6],
  [50, 6],
  [74, 6],
  [84, 28],
  [12, 52],
  [87, 50],
  [81, 69],
];

export default function Room() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const game = useRef<ReturnType<typeof studio> | null>(null);
  const [state, load] = useState("loading");
  const [active, select] = useState(0);
  const [near, nearest] = useState(0);
  const [seen, mark] = useState<number[]>([]);
  const inspect = useCallback((id: number) => {
    game.current?.stop();
    select(id);
    mark((s) => (s.includes(id) ? s : [...s, id]));
    dialog.current?.showModal();
  }, []);
  useEffect(() => {
    let cancelled = false;
    const el = canvas.current!;
    const viewport = el.parentElement!.parentElement!;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    function fallback() {
      game.current?.dispose();
      game.current = null;
      load("list");
    }
    el.addEventListener("webglcontextlost", fallback);
    import("./studio")
      .then(({ studio }) => {
        if (cancelled) return;
        game.current = studio(el, inspect, nearest);
        load("ready");
      })
      .catch(() => {
        if (!cancelled) fallback();
      });
    return () => {
      cancelled = true;
      el.removeEventListener("webglcontextlost", fallback);
      game.current?.dispose();
      game.current = null;
    };
  }, [inspect]);
  const item = stations[active];
  return (
    <section aria-label="Interactive portfolio" className="mb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <div>
          <h2 className="font-black uppercase tracking-tighter text-3xl md:text-4xl">
            Rounak Neema <span className="text-blue-600">/</span> Studio
          </h2>
          <p className="text-gray-600 text-sm">
            DevOps &amp; cloud engineering · Explore my workspace
          </p>
        </div>
        <a
          className="text-sm font-bold rounded-full border border-gray-300 px-4 py-2 hover:border-black"
          href="#profile"
        >
          Read profile ↓
        </a>
      </div>
      <div className={styles.viewport} hidden={state === "list"}>
        <div
          className={styles.stage}
          tabIndex={0}
          aria-label="Studio. Focus here to move with WASD. Press E to inspect or T for contact."
          onBlur={() => game.current?.stop()}
          onKeyDown={(e) => {
            if (dialog.current?.open || e.ctrlKey || e.metaKey || e.altKey)
              return;
            const k = e.key.toLowerCase();
            if (["w", "a", "s", "d"].includes(k)) game.current?.move(k, true);
            if (!e.repeat && (k === "e" || k === "t"))
              inspect(k === "t" ? 5 : near);
          }}
          onKeyUp={(e) => game.current?.move(e.key.toLowerCase(), false)}
        >
          <canvas
            ref={canvas}
            aria-hidden="true"
            onPointerDown={(e) =>
              e.currentTarget.parentElement?.focus({ preventScroll: true })
            }
          />
          {state === "loading" ? (
            <span className="absolute inset-0 grid place-items-center pointer-events-none">
              Loading studio…
            </span>
          ) : (
            stations.map((s, i) => {
              const Icon = seen.includes(i) ? Check : icons[i];
              return (
                <button
                  type="button"
                  key={s.name}
                  onClick={() => inspect(i)}
                  className={styles.pin}
                  style={{ left: pins[i][0] + "%", top: pins[i][1] + "%" }}
                >
                  <Icon size={16} />
                  {s.name}
                </button>
              );
            })
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-between items-center gap-3 text-sm my-4">
        <span className="font-mono text-blue-700">
          {seen.length} / {stations.length} explored
        </span>
        {state === "ready" && (
          <>
            <span className="hidden lg:block">
              Click the floor to walk · Focus the room for WASD, E and T
              (contact)
            </span>
            <span className="lg:hidden">Swipe to explore · Tap a label</span>
            <button
              className="font-bold cursor-pointer hover:text-blue-600"
              onClick={() => inspect(near)}
            >
              Inspect {stations[near].name} [E]
            </button>
          </>
        )}
      </div>
      <div
        className={
          state === "list"
            ? "grid grid-cols-2 gap-2 sm:grid-cols-4"
            : "grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden"
        }
      >
        {stations.map((s, i) => (
          <button
            type="button"
            key={s.name}
            className="cursor-pointer rounded-lg border border-gray-200 p-3 text-sm font-bold hover:bg-blue-50"
            onClick={() => inspect(i)}
          >
            {seen.includes(i) ? "✓ " : ""}
            {s.name}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="station-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-blue-700 uppercase text-xs">
              {item.name}
            </span>
            <button
              aria-label="Close"
              className="p-2 cursor-pointer"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <h3
            className="font-black tracking-tight text-3xl my-4"
            id="station-title"
          >
            {item.title}
          </h3>
          <p className="text-gray-600 mb-6">{item.body}</p>
          {item.links.map(([title, url]) => (
            <a
              className="flex items-center justify-between gap-2 border-t border-gray-200 py-4 font-semibold hover:text-blue-700"
              href={url}
              key={url}
              onClick={() => dialog.current?.close()}
            >
              {title}
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </dialog>
    </section>
  );
}
