import { useCallback, useEffect, useState } from "react";
import ContactForm from "./ContactForm";
import CommandMenu, { type Command } from "./CommandMenu";
import SkillMap from "./SkillMap";
import { achievements, education, mappedSkills, me, numbers, projects, roles, roleUses, skillGroups, uses, type Role } from "./data";
import mapSource from "./SkillMap.tsx?raw";
import menuSource from "./CommandMenu.tsx?raw";
import appSource from "./App.tsx?raw";

const sources = { "SkillMap.tsx": mapSource, "CommandMenu.tsx": menuSource, "App.tsx": appSource };

const month = (ym: string) => new Date(`${ym}-01T00:00`).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const index = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5)) - 1;
const now = new Date().toISOString().slice(0, 7);
const start = index(roles[roles.length - 1].from);
const span = index(now) - start + 1;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ block: "start" });

/** The skill filter lives in the URL, so a filtered view can be shared. */
function useSkill() {
  const read = () => new URLSearchParams(location.search).get("skill") ?? "";
  const [skill, setSkill] = useState(read);
  useEffect(() => {
    const onPop = () => setSkill(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const pick = useCallback((next: string) => {
    setSkill((current) => {
      const value = current === next ? "" : next;
      history.replaceState(null, "", value ? `?skill=${encodeURIComponent(value)}` : location.pathname);
      return value;
    });
  }, []);
  return [skill, pick] as const;
}

/** Real numbers from this visitor's browser, not claims. */
function useVitals() {
  const [vitals, setVitals] = useState({ paint: 0, shift: 0, kb: 0 });
  useEffect(() => {
    const observers: PerformanceObserver[] = [];
    const watch = (type: string, onEntry: (e: PerformanceEntry & { value?: number; hadRecentInput?: boolean }) => void) => {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) return;
      const o = new PerformanceObserver((list) => list.getEntries().forEach(onEntry));
      o.observe({ type, buffered: true });
      observers.push(o);
    };
    watch("largest-contentful-paint", (e) => setVitals((v) => ({ ...v, paint: e.startTime })));
    watch("layout-shift", (e) => !e.hadRecentInput && setVitals((v) => ({ ...v, shift: v.shift + (e.value ?? 0) })));
    watch("resource", (e) => {
      const r = e as PerformanceResourceTiming;
      if (r.initiatorType === "script") setVitals((v) => ({ ...v, kb: v.kb + r.encodedBodySize / 1024 }));
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);
  return vitals;
}

/** Bold the parts of a sentence that match the chosen skill. */
function Marked({ text, skill }: { text: string; skill: string }) {
  if (!skill || !uses(text, skill)) return <>{text}</>;
  const at = text.toLowerCase().indexOf(skill.toLowerCase().replace("rest apis", "rest"));
  if (at < 0) return <>{text}</>;
  const end = at + (skill === "REST APIs" ? 4 : skill.length);
  return <>{text.slice(0, at)}<mark>{text.slice(at, end)}</mark>{text.slice(end)}</>;
}

function Timeline({ skill }: { skill: string }) {
  return (
    <div className="timeline" aria-label="Career timeline">
      {roles.map((r) => (
        <button
          type="button"
          key={r.id}
          onClick={() => go(r.id)}
          className={skill && !roleUses(r, skill) ? "dim" : ""}
          style={{ marginLeft: `${((index(r.from) - start) / span) * 100}%`, width: `${((index(r.to ?? now) - index(r.from) + 1) / span) * 100}%` }}
          title={`${r.title}, ${r.company}: ${month(r.from)} – ${r.to ? month(r.to) : "now"}`}
        >
          <span className={index(r.from) - start > span * 0.55 ? "left" : ""}>{r.company}</span>
        </button>
      ))}
      <div className="years">{[2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
        <i key={y} style={{ left: `${Math.max(0, ((y * 12 - start) / span) * 100)}%` }}>{y}</i>
      ))}</div>
    </div>
  );
}

function Job({ role, skill }: { role: Role; skill: string }) {
  const match = !skill || roleUses(role, skill);
  return (
    <article id={role.id} className={`job${match ? "" : " dim"}`}>
      <header>
        <p className="when">{month(role.from)} – {role.to ? month(role.to) : "Present"}</p>
        <h3>{role.title}</h3>
        <p className="where">{role.company}</p>
        {role.about && <p className="about">{role.about}</p>}
      </header>
      <ul>
        {role.bullets.map((b) => (
          <li key={b} className={skill && match && !uses(b, skill) ? "faded" : ""}><Marked text={b} skill={skill} /></li>
        ))}
      </ul>
    </article>
  );
}

export default function App() {
  const [skill, pick] = useSkill();
  const [file, setFile] = useState<keyof typeof sources>("SkillMap.tsx");
  const [copied, setCopied] = useState(false);
  const vitals = useVitals();
  const copy = useCallback(() => {
    navigator.clipboard.writeText(me.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, []);
  const inProjects = (p: (typeof projects)[number]) => uses(`${p.stack} ${p.did}`, skill);
  const dimProjects = skill !== "" && projects.some(inProjects);
  const matches = roles.filter((r) => skill && roleUses(r, skill)).length;

  const commands: Command[] = [
    { label: "Copy email address", hint: me.email, run: copy },
    { label: "Open resume (PDF)", hint: "download", run: () => window.open(me.resume, "_blank", "noopener") },
    ...roles.map((r) => ({ label: `${r.title}, ${r.company}`, hint: "experience", run: () => go(r.id) })),
    ...mappedSkills.map((s) => ({ label: `Show work using ${s}`, hint: "skill filter", run: () => { if (skill !== s) pick(s); go(roles.find((r) => roleUses(r, s))!.id); } })),
    ...["projects", "skills", "education", "source", "contact"].map((id) => ({ label: `Go to ${id}`, hint: "section", run: () => go(id) })),
  ];

  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <nav>
        <a href="#top" className="brand">{me.name}</a>
        <div>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#source">Source</a>
          <a href="#contact">Contact</a>
        </div>
        <CommandMenu commands={commands} />
      </nav>

      <main id="top">
        <header className="hero">
          <div>
            <p className="status">Immediate joiner · {me.location}</p>
            <h1>I lead frontend.<br /><em>I ship it.</em></h1>
            <p className="lede"><strong>{me.name}</strong>, {me.title}. React, Next.js, React Native and TypeScript, 4+ years.</p>
            <div className="actions">
              <a className="button solid" href={me.resume} target="_blank" rel="noopener">Resume PDF</a>
              <button type="button" className="button" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
              <a className="button" href={me.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="button" href={me.github} target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
          <dl className="numbers">
            {numbers.map(([n, what]) => (
              <div key={n}><dt>{n}</dt><dd>{what}</dd></div>
            ))}
          </dl>
        </header>

        <p className="summary">{me.summary}</p>

        <section id="skills">
          <h2>Pick a skill. See where I used it.</h2>
          <p className="note">Skills are linked when the same job used both. Click or drag a dot, or use the buttons.</p>
          <SkillMap active={skill} onPick={pick} />
          {skillGroups.map(([group, list]) => (
            <div key={group} className="group">
              <h3>{group}</h3>
              <ul>
                {list.map((s) => (
                  <li key={s}>
                    {mappedSkills.includes(s)
                      ? <button type="button" aria-pressed={skill === s} onClick={() => pick(s)}>{s}</button>
                      : <span>{s}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <p className="note" aria-live="polite">
            {skill ? <>{matches} of {roles.length} roles used <strong>{skill}</strong>. <button type="button" className="link" onClick={() => pick(skill)}>Clear</button></> : "Newest first. Tap a bar to jump to that job."}
          </p>
          <Timeline skill={skill} />
          {roles.map((r) => <Job key={r.id} role={r} skill={skill} />)}
        </section>

        <section id="projects">
          <h2>Shipped work</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className={dimProjects && !inProjects(p) ? "dim" : ""}>
                <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" />
                <h3>{p.name}</h3>
                <p>{p.did}</p>
                <p className="stack">{p.stack}</p>
                <p className="links">{p.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener">{label} ↗</a>)}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <div className="college">
            <div>
              <p className="when">{education.years}</p>
              <h3>{education.college}</h3>
              <p>{education.degree}</p>
            </div>
            <p className="cgpa"><strong>{education.cgpa}</strong><span>CGPA out of 10</span></p>
          </div>
          <ul className="wins">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>

        <section id="source">
          <h2>Read the code behind this page</h2>
          <p className="note">React 19 and TypeScript. The skill map, command menu and filter are hand-written, with no UI, chart or animation library.</p>
          {import.meta.env.PROD && <p className="vitals">
            In your browser just now: {vitals.paint ? `largest paint ${(vitals.paint / 1000).toFixed(2)} s · ` : ""}layout shift {vitals.shift.toFixed(3)}{vitals.kb ? ` · ${Math.round(vitals.kb)} KB of JavaScript` : ""}
          </p>}
          <div className="tabs" role="tablist">
            {(Object.keys(sources) as (keyof typeof sources)[]).map((name) => (
              <button type="button" role="tab" aria-selected={file === name} key={name} onClick={() => setFile(name)}>{name}</button>
            ))}
          </div>
          <pre tabIndex={0}><code>{sources[file]}</code></pre>
        </section>

        <footer id="contact">
          <h2>Hiring a frontend lead?</h2>
          <p><a className="mail" href={`mailto:${me.email}`}>{me.email}</a></p>
          <p>{me.phone} · {me.location} · Immediate joiner</p>
          <ContactForm />
        </footer>
      </main>
    </>
  );
}
