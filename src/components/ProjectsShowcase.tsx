"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export interface ShowcaseProject {
  project: ProjectItem;
  trackLabel: "SAP ABAP" | "Python · AI";
}

interface ProjectsShowcaseProps {
  items: ShowcaseProject[];
}

export function ProjectsShowcase({ items }: ProjectsShowcaseProps) {
  const [activeId, setActiveId] = useState(items[0]?.project.id ?? "");
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const hoverTimerRef = useRef<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lightboxTriggerRef = useRef<HTMLAnchorElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const selectedEntry =
    items.find((entry) => entry.project.id === activeId) ?? items[0];
  const activeProject = selectedEntry.project;
  const isActiveMint = selectedEntry.trackLabel === "SAP ABAP";

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const triggerEl = lightboxTriggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [isLightboxOpen]);

  const scheduleHoverSelect = (id: string) => {
    if (pinnedId && pinnedId !== id) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
    }, 90);
  };

  const cancelHoverSelect = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const handleTileClick = (id: string) => {
    cancelHoverSelect();
    setActiveId(id);
    setPinnedId(id);

    window.requestAnimationFrame(() => {
      const stage = stageRef.current;
      if (!stage) return;
      stage.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
      stage.focus({ preventScroll: true });
    });
  };

  const handleBackToProjects = () => {
    setPinnedId(null);
    const grid = gridRef.current;
    if (!grid) return;
    grid.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  };

  return (
    <div className="mt-8 space-y-5">
      {/* Compact 4×2 selector grid — zero overlap, every card always visible */}
      <div
        ref={gridRef}
        role="list"
        aria-label="All projects"
        className="grid scroll-mt-24 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map(({ project, trackLabel }) => {
          const isMint = trackLabel === "SAP ABAP";
          const isSelected = project.id === activeProject.id;
          const isPinned = pinnedId === project.id;

          return (
            <div
              key={project.id}
              role="listitem"
              onMouseEnter={() => scheduleHoverSelect(project.id)}
              onMouseLeave={cancelHoverSelect}
              className={`relative flex flex-col rounded-[18px] border p-4 transition-colors duration-150 ${
                isSelected
                  ? isMint
                    ? "border-[#8EF0C0]/60 bg-[#111917]"
                    : "border-[#7DD3FC]/60 bg-[#10171D]"
                  : "border-[#26262B] bg-[#0F0F11] hover:border-[#3A3A44] hover:bg-[#131317]"
              }`}
            >
              <button
                type="button"
                onClick={() => handleTileClick(project.id)}
                onFocus={() => {
                  if (!pinnedId) setActiveId(project.id);
                }}
                aria-pressed={isPinned}
                aria-controls="project-preview-stage"
                className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium ${
                      isSelected
                        ? isMint
                          ? "text-[#8EF0C0]"
                          : "text-[#7DD3FC]"
                        : "text-[#9A9DA3]"
                    }`}
                  >
                    {project.index}
                  </span>

                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                      isMint
                        ? "border-[#8EF0C0]/25 bg-[#8EF0C0]/10 text-[#8EF0C0]"
                        : "border-[#7DD3FC]/25 bg-[#7DD3FC]/10 text-[#7DD3FC]"
                    }`}
                  >
                    {trackLabel}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[15px] leading-snug font-semibold tracking-tight text-[#F2F2EE]">
                  {project.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9A9DA3]">
                  {project.summary}
                </p>
              </button>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 font-mono text-[10px] text-[#9A9DA3]">
                <span
                  className={
                    isPinned
                      ? isMint
                        ? "text-[#8EF0C0]"
                        : "text-[#7DD3FC]"
                      : undefined
                  }
                >
                  {isPinned
                    ? "Selected"
                    : isSelected
                      ? "Previewing"
                      : "View details"}
                </span>

                {project.blogLinks?.length || project.liveUrl ? (
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {project.blogLinks?.map((blog) => (
                      <a
                        key={blog.url}
                        href={blog.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                          isMint
                            ? "border-[#8EF0C0]/35 bg-[#8EF0C0]/10 text-[#8EF0C0] hover:border-[#8EF0C0]/65 hover:bg-[#8EF0C0]/20"
                            : "border-[#7DD3FC]/35 bg-[#7DD3FC]/10 text-[#7DD3FC] hover:border-[#7DD3FC]/65 hover:bg-[#7DD3FC]/20"
                        }`}
                      >
                        {blog.label}
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                      </a>
                    ))}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 rounded-full border border-[#7DD3FC]/35 bg-[#7DD3FC]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#7DD3FC] transition-colors hover:border-[#7DD3FC]/65 hover:bg-[#7DD3FC]/20"
                      >
                        Live
                        <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dedicated fixed preview stage — never covers neighboring cards */}
      <div
        ref={stageRef}
        id="project-preview-stage"
        tabIndex={-1}
        aria-live="polite"
        className={`grid scroll-mt-20 grid-cols-1 gap-6 p-5 focus:outline-none sm:p-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-8 lg:p-7 ${
          isActiveMint ? "skill-card-mint" : "skill-card-sky"
        }`}
      >
        <a
          ref={lightboxTriggerRef}
          href={activeProject.screenshot.src}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            event.preventDefault();
            setIsLightboxOpen(true);
          }}
          aria-label={`Enlarge screenshot for ${activeProject.title}`}
          className={`group relative block overflow-hidden rounded-2xl border border-[#26262B] bg-[#0A0A0C] transition-colors ${
            isActiveMint
              ? "hover:border-[#8EF0C0]/55"
              : "hover:border-[#7DD3FC]/55"
          }`}
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#0A0A0C]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeProject.screenshot.src}
              alt={activeProject.screenshot.alt}
              width={activeProject.screenshot.width}
              height={activeProject.screenshot.height}
              className="h-full w-full object-contain"
            />
          </div>

          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[#26262B] bg-[#0A0A0C]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F2F2EE] backdrop-blur-sm">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            Click to enlarge
          </span>
        </a>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-[#9A9DA3]">
              <span
                className={`font-medium ${
                  isActiveMint ? "text-[#8EF0C0]" : "text-[#7DD3FC]"
                }`}
              >
                {activeProject.index}
              </span>
              <span className="truncate">{activeProject.category}</span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {activeProject.year ? (
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    isActiveMint
                      ? "border-[#8EF0C0]/25 bg-[#8EF0C0]/10 text-[#8EF0C0]"
                      : "border-[#7DD3FC]/25 bg-[#7DD3FC]/10 text-[#7DD3FC]"
                  }`}
                >
                  {activeProject.year}
                </span>
              ) : null}

              {activeProject.blogLinks?.map((blog) => (
                <a
                  key={blog.url}
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    isActiveMint
                      ? "border-[#8EF0C0]/40 bg-[#8EF0C0]/12 text-[#8EF0C0] hover:border-[#8EF0C0]/70 hover:bg-[#8EF0C0]/20"
                      : "border-[#7DD3FC]/40 bg-[#7DD3FC]/12 text-[#7DD3FC] hover:border-[#7DD3FC]/70 hover:bg-[#7DD3FC]/20"
                  }`}
                >
                  {blog.label === "Blog" ? "Read Blog" : blog.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}

              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#7DD3FC]/40 bg-[#7DD3FC]/12 px-3 py-1 font-mono text-[11px] font-medium text-[#7DD3FC] transition-colors hover:border-[#7DD3FC]/70 hover:bg-[#7DD3FC]/20"
                >
                  Live Demo
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F2F2EE]">
            {activeProject.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#D7D9DC]">
            {activeProject.summary}
          </p>

          {activeProject.bullets && activeProject.bullets.length > 0 ? (
            <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[#9A9DA3] sm:text-[13px]">
              {activeProject.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      isActiveMint ? "bg-[#8EF0C0]" : "bg-[#7DD3FC]"
                    }`}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-4 rounded-xl border border-[#26262B] bg-[#0A0A0C] p-3.5">
            <p className="font-mono text-[10px] font-medium tracking-[0.06em] text-[#9A9DA3] uppercase">
              Data flow
            </p>
            <ol
              aria-label={`${activeProject.title} data flow`}
              className="mt-2 flex flex-wrap items-center gap-1.5"
            >
              {activeProject.flowSteps.map((step, stepIndex) => (
                <Fragment key={step}>
                  <li className="rounded-md border border-[#26262B] bg-[#151519] px-2 py-0.5 font-mono text-[11px] text-[#F2F2EE]">
                    {step}
                  </li>
                  {stepIndex < activeProject.flowSteps.length - 1 ? (
                    <li
                      aria-hidden="true"
                      className={
                        isActiveMint ? "text-[#8EF0C0]" : "text-[#7DD3FC]"
                      }
                    >
                      <ArrowRight className="h-3 w-3" />
                    </li>
                  ) : null}
                </Fragment>
              ))}
            </ol>
            <p className="mt-2 font-mono text-[11px] text-[#9A9DA3]">
              {activeProject.flowCaption}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-1.5">
              {activeProject.tags.map((tag) => (
                <li
                  key={tag}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                    isActiveMint
                      ? "border-[#8EF0C0]/20 bg-[#121917] text-[#E6F4ED]"
                      : "border-[#7DD3FC]/20 bg-[#11171D] text-[#E6F0F8]"
                  }`}
                >
                  {tag}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={handleBackToProjects}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#26262B] bg-[#151519] px-3 py-1.5 font-mono text-[11px] text-[#D7D9DC] transition-colors hover:border-[#8EF0C0]/45 hover:text-[#F2F2EE]"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              All projects
            </button>
          </div>
        </div>
      </div>

      {/* Full-size screenshot lightbox (portaled above sticky header) */}
      {isLightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} enlarged screenshot`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6 md:p-10"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsLightboxOpen(false);
              }
            }}
          >
            <div className="flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-[22px] border border-[#26262B] bg-[#0F0F11]">
              <div className="flex items-center justify-between gap-4 border-b border-[#26262B] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-semibold text-[#F2F2EE] sm:text-lg">
                    {activeProject.title}
                  </h3>
                  <p className="truncate text-xs text-[#9A9DA3] sm:text-sm">
                    {activeProject.screenshot.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {activeProject.blogLinks?.map((blog) => (
                    <a
                      key={blog.url}
                      href={blog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`hidden items-center gap-1 rounded-xl border px-3 py-2 text-xs font-medium transition-colors sm:inline-flex ${
                        isActiveMint
                          ? "border-[#8EF0C0]/40 bg-[#8EF0C0]/12 text-[#8EF0C0] hover:bg-[#8EF0C0]/20"
                          : "border-[#7DD3FC]/40 bg-[#7DD3FC]/12 text-[#7DD3FC] hover:bg-[#7DD3FC]/20"
                      }`}
                    >
                      {blog.label === "Blog" ? "Read Blog" : blog.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1 rounded-xl border border-[#7DD3FC]/40 bg-[#7DD3FC]/12 px-3 py-2 text-xs font-medium text-[#7DD3FC] transition-colors hover:bg-[#7DD3FC]/20 sm:inline-flex"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  <a
                    href={activeProject.screenshot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-1.5 rounded-xl border border-[#26262B] bg-[#151519] px-3 py-2 text-xs font-medium text-[#F2F2EE] transition-colors hover:border-[#8EF0C0]/50 sm:inline-flex"
                  >
                    Open full size
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    aria-label="Close screenshot preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#26262B] bg-[#151519] text-[#F2F2EE] transition-colors hover:border-[#8EF0C0]/50 hover:text-[#8EF0C0]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto bg-[#0A0A0C] p-3 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProject.screenshot.src}
                  alt={activeProject.screenshot.alt}
                  width={activeProject.screenshot.width}
                  height={activeProject.screenshot.height}
                  className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
