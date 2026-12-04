import { useEffect, useState } from "preact/hooks";
import type { NavChapter } from "@data/types";

interface Props {
  chapters: NavChapter[];
  pdfPath: string;
  pdfFileName: string;
}

export default function StickyChapterNav({
  chapters,
  pdfPath,
  pdfFileName,
}: Props) {
  const [activeId, setActiveId] = useState<string>(
    chapters[0]?.id ?? "overview",
  );
  const [isVisible, setIsVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -65% 0px",
        threshold: 0.01,
      },
    );

    sections.forEach((sec) => observer.observe(sec));

    const heroEl = document.getElementById("overview");

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)),
        );
      }

      if (heroEl) {
        const passedHero = heroEl.getBoundingClientRect().bottom <= 64;
        setIsVisible(passedHero);
        if (!passedHero) {
          setDrawerOpen(false);
        }
      } else {
        setIsVisible(window.scrollY > 400);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [chapters]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <header
      aria-hidden={!isVisible}
      class={`no-print fixed inset-x-0 top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-all duration-300 ease-out ${
        isVisible
          ? "visible translate-y-0 opacity-100 shadow-sm"
          : "invisible pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#overview"
          class="flex shrink-0 items-center gap-2.5 rounded-md py-0.5 focus-visible:outline-2 focus-visible:outline-brand-primary"
          aria-label="Digby Annual Report 2034 — Back to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 393.28 166.83"
            class="h-8 w-auto text-brand-primary"
            role="img"
            aria-label="Digby logo"
            fill="currentColor"
          >
            <path d="M312.46,62.26C238.21,27.78,137.32,1.02,55.4,10.76c-15.97,2.45-47.25,8.96-45.53,29.65.74,6.51,4.2,12.22,8.18,17.44,0,0-7.92,6.1-7.92,6.1C5.19,57.43.91,49.72.14,41.34-1.76,22.33,16.01,11.22,31.63,6.59,67.84-3.7,107.4-.09,144.11,4.96c58.9,9.33,117.08,26.34,169.71,54.65,0,0-1.36,2.65-1.36,2.65h0Z" />
            <g>
              <path d="M70.93,67.1c6.48,0,11.83.62,16.06,1.87,4.22,1.25,7.54,2.95,9.94,5.11,2.4,2.16,4.09,4.62,5.08,7.38.98,2.76,1.48,5.65,1.48,8.68s-.55,5.92-1.66,8.68c-1.1,2.76-2.92,5.22-5.44,7.38-2.52,2.16-5.86,3.86-10.01,5.11-4.15,1.25-9.3,1.87-15.44,1.87H19.09v-46.08h51.84ZM37.09,98.78h33.12c2.69,0,4.97-.18,6.84-.54,1.87-.36,3.37-.9,4.5-1.62,1.13-.72,1.94-1.62,2.45-2.7.5-1.08.76-2.34.76-3.78s-.25-2.7-.76-3.78c-.5-1.08-1.32-1.98-2.45-2.7-1.13-.72-2.63-1.26-4.5-1.62s-4.15-.54-6.84-.54h-33.12v17.28Z" />
              <path d="M113.92,67.1h18v46.08h-18v-46.08Z" />
              <path d="M185.05,114.62c-6.24,0-11.96-.37-17.17-1.12-5.21-.74-9.72-2.02-13.54-3.82-3.82-1.8-6.77-4.26-8.86-7.38-2.09-3.12-3.13-7.06-3.13-11.81s1.06-8.72,3.17-11.92c2.11-3.19,5.15-5.74,9.11-7.63,3.96-1.9,8.69-3.25,14.18-4.07,5.5-.82,11.63-1.22,18.4-1.22,8.88,0,16.33.82,22.36,2.45,6.02,1.63,10.62,3.95,13.79,6.95,3.17,3,4.87,6.56,5.11,10.69h-18.72c-.58-1.06-1.63-2.08-3.17-3.06-1.54-.98-3.84-1.79-6.91-2.41-3.07-.62-7.22-.94-12.46-.94-6.14,0-11.14.37-14.98,1.12-3.84.74-6.65,1.93-8.42,3.56-1.78,1.63-2.66,3.79-2.66,6.48,0,2.35.91,4.3,2.74,5.83,1.82,1.54,4.75,2.69,8.78,3.46,4.03.77,9.36,1.15,15.98,1.15,4.66,0,8.7-.2,12.13-.61,3.43-.41,6.55-1.04,9.36-1.91s5.6-1.94,8.39-3.24l1.73,2.09c-2.98,5.62-7.39,9.91-13.25,12.89-5.86,2.98-13.18,4.46-21.96,4.46ZM215.36,113.18c0-1.44.19-3.07.58-4.9.38-1.82.88-3.73,1.48-5.72.6-1.99,1.19-3.88,1.76-5.65h-28.08v-7.56h38.38v23.83h-14.11Z" />
              <path d="M239.56,113.18v-46.08h45.36c9.31,0,16.18.91,20.59,2.74,4.42,1.83,6.62,4.99,6.62,9.5,0,2.88-.95,5.09-2.84,6.62-1.9,1.54-4.61,2.6-8.14,3.2-3.53.6-7.77.97-12.71,1.12l.58-.58c3.6,0,6.94.1,10.01.29,3.07.19,5.76.62,8.06,1.3,2.3.67,4.1,1.7,5.4,3.1,1.3,1.39,1.94,3.31,1.94,5.76,0,2.98-1.06,5.42-3.17,7.34-2.11,1.92-5.11,3.35-9,4.28-3.89.94-8.47,1.4-13.75,1.4h-48.96ZM257.56,86.68h27.94c2.54,0,4.38-.24,5.51-.72,1.13-.48,1.69-1.25,1.69-2.3s-.56-1.88-1.69-2.34c-1.13-.46-2.96-.68-5.51-.68h-27.94v6.05ZM257.56,99.64h30.96c2.54,0,4.38-.24,5.51-.72,1.13-.48,1.69-1.25,1.69-2.3,0-.72-.25-1.3-.76-1.73-.5-.43-1.28-.76-2.34-.97-1.06-.22-2.42-.32-4.1-.32h-30.96v6.05Z" />
              <path d="M393.28,67.1l-29.16,34.34v11.74h-18v-11.74l-29.16-34.34h21.24l23.69,29.88h-13.32l23.47-29.88h21.24Z" />
            </g>
            <path d="M98.47,115.71c69.63,29.11,164.91,52.06,240.12,40.76,12.38-2.35,26.2-5.86,35.32-14.49,4.41-4.08,6.08-9.71,6.25-15.42.23-6.07-2.94-10.55-6.76-15.24,0,0,7.7-6.38,7.7-6.38,6.92,8,10.4,17.14,7.83,27.84-4.33,22.02-30.2,28.59-49,31.74-55.39,7.2-111.39-3.59-164.67-18.08-26.59-7.57-52.71-16.85-77.87-28.28l1.09-2.46h0Z" />
            <path d="M124.69,27.12l1.12,4.01c1.25,4.48,4.68,8.02,9.11,9.42l3.57,1.13c.65.2.65,1.12,0,1.32l-3.57,1.13c-4.43,1.4-7.86,4.94-9.11,9.42l-1.12,4.01c-.19.68-1.15.68-1.33,0l-1.12-4.01c-1.25-4.48-4.68-8.02-9.11-9.42l-3.57-1.13c-.65-.2-.65-1.12,0-1.32l3.57-1.13c4.43-1.4,7.86-4.94,9.11-9.42l1.12-4.01c.19-.68,1.15-.68,1.33,0Z" />
          </svg>
          <span class="hidden border-l border-slate-200 pl-2.5 text-[11px] font-bold tracking-wide text-ink-muted sm:inline">
            FY 2034
          </span>
        </a>

        {/* Desktop chapter scroll-spy bar */}
        <nav
          aria-label="Chapter navigation"
          class="hidden min-w-0 flex-1 items-center justify-center lg:flex"
        >
          <ul class="flex items-center gap-1 overflow-x-auto py-0.5">
            {chapters.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    aria-current={isActive ? "location" : undefined}
                    class={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-brand-primary text-white shadow-xs"
                        : "text-ink-muted hover:bg-brand-tint hover:text-brand-primary"
                    }`}
                  >
                    {chapter.shortLabel}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div class="flex shrink-0 items-center gap-2">
          {/*<button
            type="button"
            onClick={handlePrint}
            data-interactive-only
            class="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand-primary/40 hover:bg-brand-tint hover:text-brand-primary sm:inline-flex"
            aria-label="Print this annual report"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9V2h12v7" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print
          </button>*/}

          <a
            href={pdfPath}
            download={pdfFileName}
            class="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark"
          >
            <svg
              class="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={drawerOpen ? "Close chapter menu" : "Open chapter menu"}
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-ink-primary transition-colors hover:bg-brand-tint hover:text-brand-primary lg:hidden"
          >
            {drawerOpen ? (
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div class="h-0.5 w-full bg-slate-100" aria-hidden="true">
        <div
          class="h-full bg-brand-primary transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          id="mobile-chapter-drawer"
          data-mobile-drawer
          class="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <p class="mb-2.5 text-[11px] font-bold tracking-wider text-ink-muted uppercase">
            Report Chapters
          </p>
          <ul class="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {chapters.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    class={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-primary text-white"
                        : "text-ink-primary hover:bg-brand-tint hover:text-brand-primary"
                    }`}
                  >
                    <span>{chapter.label}</span>
                    {/*<span
                      class={`text-xs ${isActive ? "text-blue-100" : "text-ink-muted"}`}
                    >
                      {chapter.pageRef}
                    </span>*/}
                  </a>
                </li>
              );
            })}
          </ul>
          <div class="mt-3 flex gap-2 border-t border-slate-100 pt-3">
            {/*<button
              type="button"
              onClick={handlePrint}
              class="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-ink-secondary hover:bg-brand-tint"
            >
              Print Report
            </button>*/}
            <a
              href={pdfPath}
              download={pdfFileName}
              class="flex-1 rounded-lg bg-brand-primary px-3 py-2 text-center text-xs font-bold text-white hover:bg-brand-dark"
            >
              Download PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
