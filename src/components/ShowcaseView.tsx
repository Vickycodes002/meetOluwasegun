import Image from "next/image";
import Link from "next/link";
import {
  booking,
  displayName,
  projectHref,
  site,
  type Project,
  type Showcase,
} from "@/lib/content";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import { StreamVideo } from "./StreamVideo";

const behance = site.socials.find((s) => s.label === "Behance")?.href;

/**
 * Behance-style case study: a short written header, then every board and
 * animation in one continuous scroll, then the way out to the next project.
 * The boards already carry their own headings and copy, so the page adds
 * as little text as it can between them.
 */
export function ShowcaseView({
  project,
  showcase,
  next,
  more,
}: {
  project: Project;
  showcase: Showcase;
  next?: Project;
  more: Project[];
}) {
  const stills = showcase.frames.filter((f) => f.type === "image").length;
  const clips = showcase.frames.length - stills;

  return (
    <article>
      <div aria-hidden className="read-progress" />

      {/* ---------- Header ---------- */}
      <header className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <Link
          href="/#work"
          className="text-sm text-muted transition-colors hover:text-ink"
        >
          ← All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {project.label && (
            <span className="label rounded-full bg-ink px-3 py-1 text-paper">
              {project.label}
            </span>
          )}
          <span className="label rounded-full border border-ink/25 px-3 py-1">
            {project.year}
          </span>
        </div>

        <h1 className="display display-tight mt-5 text-[clamp(3.6rem,12vw,11rem)]">
          {displayName(project.title)}
          <span className="dot" />
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <p className="max-w-xl text-2xl leading-snug sm:text-3xl">
              {project.summary}
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-muted">Role</dt>
                <dd className="mt-1 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="text-muted">In this scroll</dt>
                <dd className="mt-1 font-medium">
                  {stills} boards{clips ? `, ${clips} animations` : ""}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <div className="space-y-5 text-lg leading-relaxed text-ink/80">
              {showcase.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Scope">
              {showcase.scope.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-ink/25 px-3 py-1 text-xs font-medium"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="label mt-14 flex items-center gap-3 text-muted">
          <span
            aria-hidden
            className="bob inline-block h-2.5 w-2.5 rounded-full bg-accent ring-[1.5px] ring-ink"
          />
          Scroll through the whole project
        </p>
      </header>

      {/* ---------- The boards, edge to edge, no gaps (like Behance) ---------- */}
      <section
        aria-label={`${project.title} case study boards`}
        style={{ background: showcase.background }}
      >
        <div className="mx-auto max-w-[1440px]">
          {showcase.frames.map((f, i) =>
            f.type === "image" ? (
              <Image
                key={f.src}
                src={f.src}
                alt={f.alt}
                width={f.width}
                height={f.height}
                quality={85}
                sizes="(min-width: 1440px) 1440px, 100vw"
                preload={i === 0}
                loading={i < 2 ? "eager" : "lazy"}
                className="block h-auto w-full"
              />
            ) : (
              <StreamVideo
                key={f.src}
                src={f.src}
                poster={f.poster}
                alt={f.alt}
                width={f.width}
                height={f.height}
              />
            ),
          )}
        </div>
      </section>

      {/* ---------- The end of the scroll ---------- */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-8 border-b border-line pb-14">
          <div>
            <p className="label text-muted">That&apos;s the whole project</p>
            <p className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">
              Thanks for scrolling.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-[1.5px] border-ink bg-accent px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:-rotate-2"
            >
              Book a call ↗
            </a>
            {behance && (
              <a
                href={behance}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-[1.5px] border-ink px-5 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                More on Behance ↗
              </a>
            )}
          </div>
        </Reveal>
      </section>

      {/* ---------- Next project, as a big preview ---------- */}
      {next && (
        <nav
          aria-label="Next project"
          className="mx-auto max-w-7xl px-5 pb-24 pt-6 sm:px-8"
        >
          <Link
            href={projectHref(next)}
            className="group block"
            data-cursor="Next project"
          >
            <p className="label text-muted">Next project</p>
            <div className="mt-5 grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
              <Reveal variant="wipe">
                <div className="relative aspect-[16/10] overflow-hidden bg-line cut-d">
                  <Image
                    src={next.cover}
                    alt={`${next.title} cover`}
                    fill
                    sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
              <div>
                <p className="display text-[clamp(3rem,7vw,6rem)] transition-colors group-hover:text-violet">
                  {displayName(next.title)}
                  <span
                    aria-hidden
                    className="ml-3 inline-block transition-transform group-hover:translate-x-2"
                  >
                    →
                  </span>
                </p>
                <p className="mt-4 max-w-md text-muted">{next.summary}</p>
              </div>
            </div>
          </Link>
        </nav>
      )}

      {/* ---------- More work (only when there is more than the next project) ---------- */}
      {more.length > 0 && (
        <section
          aria-labelledby="more-work"
          className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8"
        >
          <Heading
            id="more-work"
            text="More work."
            className="text-[clamp(2.6rem,6vw,5rem)]"
          />
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={projectHref(p)} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-line">
                    <Image
                      src={p.cover}
                      alt={`${p.title} cover`}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <p className="display mt-4 text-3xl">
                    {displayName(p.title)}
                  </p>
                  <p className="mt-1 text-sm text-muted">{p.summary}</p>
                </Link>
              </li>
            ))}
            {behance && (
              <li>
                <a
                  href={behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex aspect-[4/3] flex-col justify-between bg-plum p-7 text-paper"
                >
                  <span className="label text-paper/60">Behance</span>
                  <span>
                    <span className="display block text-4xl text-accent">
                      Older work ↗
                    </span>
                    <span className="mt-2 block text-sm text-paper/70">
                      Arbex, Kinto, HexaGuard and more brand projects.
                    </span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </section>
      )}
    </article>
  );
}
