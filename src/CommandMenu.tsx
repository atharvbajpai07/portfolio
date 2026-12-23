import { useEffect, useRef, useState } from "react";

export type Command = { label: string; hint: string; run: () => void };

/** ⌘K menu on the native <dialog>, which brings focus trapping and Escape for free. */
export default function CommandMenu({ commands }: { commands: Command[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const found = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

  const open = () => {
    setQuery("");
    setIndex(0);
    dialog.current?.showModal();
  };
  const run = (c?: Command) => {
    dialog.current?.close();
    c?.run();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button type="button" className="kbd-button" onClick={open}>Search <kbd>⌘K</kbd></button>
      <dialog ref={dialog} className="menu" aria-label="Command menu" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <input
          autoFocus
          value={query}
          placeholder="Jump to a job, filter by skill, copy email…"
          aria-label="Search commands"
          onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(i + 1, found.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
            if (e.key === "Enter") run(found[index]);
          }}
        />
        <ul>
          {found.map((c, i) => (
            <li key={c.label}>
              <button type="button" className={i === index ? "on" : ""} onClick={() => run(c)} onMouseEnter={() => setIndex(i)}>
                <span>{c.label}</span><small>{c.hint}</small>
              </button>
            </li>
          ))}
          {found.length === 0 && <li className="none">Nothing matches.</li>}
        </ul>
      </dialog>
    </>
  );
}
