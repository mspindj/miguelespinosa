import { useCallback, useEffect, useRef, useState } from "react";
import { useMotion } from "../context";
import { Link } from "react-router-dom";
import { site } from "../content/site";
import { earlier, readyProjects, ROLE_LABEL, SOURCE_LABEL, type Media, type Project } from "../content/work";
import DocHead from "../DocHead";
import { Ext } from "../ui";
import { usePageChrome } from "../usePageChrome";

/** Unlisted page: keep it out of every index while it is mounted. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

const pad = (n: number) => String(n).padStart(2, "0");

/** A silent loop that plays only while motion is on (status-bar switch and prefers-reduced-motion). */
function Loop({ m, controls = false }: { m: Media; controls?: boolean }) {
  const { animate } = useMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (animate && inView) v.play().catch(() => {});
    else v.pause();
  }, [animate, inView]);
  return (
    <video
      ref={ref}
      src={m.video}
      poster={m.src}
      width={m.width}
      height={m.height}
      muted
      loop
      playsInline
      preload="metadata"
      controls={controls}
      aria-label={m.alt}
    />
  );
}

function Figure({ m, onOpen }: { m: Media; onOpen: (m: Media, el: HTMLElement) => void }) {
  return (
    <figure className="tb-work-fig" data-span={m.span ?? "wide"} data-tone={m.tone ?? "paper"}>
      <button
        type="button"
        className="tb-work-zoom"
        onClick={(e) => onOpen(m, e.currentTarget)}
        aria-label={`Enlarge: ${m.caption}`}
      >
        {m.video ? (
          <Loop m={m} />
        ) : (
          <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" />
        )}
      </button>
      <figcaption>
        <span className="tb-work-src" data-source={m.source}>
          {SOURCE_LABEL[m.source]}
        </span>
        <span>{m.caption}</span>
      </figcaption>
    </figure>
  );
}

function ProjectSection({ p, n, onOpen }: { p: Project; n: number; onOpen: (m: Media, el: HTMLElement) => void }) {
  const hid = `tb-work-${p.slug}-h`;
  return (
    <section id={p.slug} className="tb-sec tb-work" data-tb-section={p.title} aria-labelledby={hid} tabIndex={-1}>
      <header className="tb-work-head">
        <span className="tb-work-n">W/{pad(n)}</span>
        <span className="tb-work-years">{p.years}</span>
        <h2 id={hid} className="tb-work-title">
          {p.title}
        </h2>
        <span className="tb-work-role" data-role={p.role}>
          {ROLE_LABEL[p.role]}
        </span>
      </header>

      <div className="tb-work-grid">
        <aside className="tb-work-meta" aria-label={`${p.title}: context and results`}>
          <p className="tb-work-org">
            {p.org} · {p.position}
          </p>
          <p className="tb-work-lede">{p.lede}</p>
          <dl className="tb-work-dl">
            <div>
              <dt className="tb-label">Context</dt>
              <dd>{p.context}</dd>
            </div>
            <div>
              <dt className="tb-label">Problem</dt>
              <dd>{p.problem}</dd>
            </div>
            <div>
              <dt className="tb-label">Key decisions</dt>
              <dd>
                <ul className="tb-work-list">
                  {p.decisions.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="tb-label">Worked with</dt>
              <dd>{p.team}</dd>
            </div>
          </dl>
          <div className="tb-work-results" aria-label="Results">
            {p.results.map((r) => (
              <div key={r.label} className="tb-work-metric">
                <span className="tb-work-metric-v">{r.value}</span>
                <span className="tb-work-metric-l">{r.label}</span>
              </div>
            ))}
          </div>
          {(p.resultsNote || p.credits) && (
            <p className="tb-work-note">{[p.resultsNote, p.credits].filter(Boolean).join(" ")}</p>
          )}
          <ul className="tb-work-links">
            {p.record && (
              <li>
                <Link to={`/case-study/${p.record.slug}`} className="tb-inline-link">
                  {p.record.id}: the full decision record
                </Link>
              </li>
            )}
            {p.links?.map((l) =>
              l.href.startsWith("/") ? (
                <li key={l.href}>
                  <Link to={l.href} className="tb-inline-link">
                    {l.label}
                  </Link>
                </li>
              ) : (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="tb-inline-link">
                    {l.label}
                    <Ext />
                  </a>
                </li>
              ),
            )}
          </ul>
        </aside>

        <div className="tb-work-media">
          {p.media.map((m) => (
            <Figure key={m.src} m={m} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WorkPage() {
  usePageChrome();
  useNoIndex();
  const list = readyProjects();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<Media | null>(null);

  const onOpen = useCallback((m: Media, el: HTMLElement) => {
    opener.current = el;
    setOpen(m);
  }, []);
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const onClose = () => {
    setOpen(null);
    opener.current?.focus();
  };

  return (
    <>
      <DocHead
        id="work-top"
        section="Work"
        back={{ to: "/", label: "Index" }}
        crumb="Work"
        title="Selected work"
        titleLen={8}
        lede="Product design since 2013. Since 2025 I design and build products myself; from 2016 to 2025 I led the design teams behind banking, lending and a design system for 500,000+ people. Each project says which one it was."
      >
        <div className="tb-work-index">
          <dl className="tb-work-legend">
            <div>
              <dt>
                <span className="tb-work-role" data-role="built">
                  {ROLE_LABEL.built}
                </span>
              </dt>
              <dd>I designed it and built it.</dd>
            </div>
            <div>
              <dt>
                <span className="tb-work-role" data-role="direction">
                  {ROLE_LABEL.direction}
                </span>
              </dt>
              <dd>I set the direction and led the team. Credits say who made the screens.</dd>
            </div>
          </dl>
          <ol className="tb-work-toc">
            {list.map((p, i) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="tb-work-toc-link">
                  <span className="tb-work-n">W/{pad(i + 1)}</span>
                  <span className="tb-work-toc-title">{p.title}</span>
                  <span className="tb-work-toc-years">{p.years}</span>
                  <span className="tb-work-role" data-role={p.role}>
                    {ROLE_LABEL[p.role]}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </DocHead>

      {list.map((p, i) => (
        <ProjectSection key={p.slug} p={p} n={i + 1} onOpen={onOpen} />
      ))}

      <section id="earlier" className="tb-sec tb-work-earlier" data-tb-section="Earlier" aria-labelledby="tb-work-earlier-h" tabIndex={-1}>
        <h2 id="tb-work-earlier-h" className="tb-label">
          Earlier
        </h2>
        <ul>
          {earlier.map((e) => (
            <li key={e.org}>
              <span className="tb-work-years">{e.years}</span>
              <span className="tb-work-earlier-org">
                {e.org} · {e.role}
              </span>
              <span className="tb-work-earlier-note">
                {e.note}
                {e.record && (
                  <>
                    {" "}
                    <Link to={`/case-study/${e.record.slug}`} className="tb-inline-link">
                      {e.record.id}
                    </Link>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="tb-work-contact">
          More in conversation: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </p>
      </section>

      <dialog ref={dialogRef} className="tb-work-lightbox" onClose={onClose} aria-label={open?.caption ?? "Image"}>
        {open && (
          <>
            <button type="button" className="tb-work-lightbox-close" onClick={() => dialogRef.current?.close()}>
              Close <span aria-hidden="true">×</span>
            </button>
            {open.video ? (
              <Loop m={open} controls />
            ) : (
              <img src={open.src} alt={open.alt} width={open.width} height={open.height} />
            )}
            <p className="tb-work-lightbox-cap">
              <span className="tb-work-src" data-source={open.source}>
                {SOURCE_LABEL[open.source]}
              </span>{" "}
              {open.caption}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
