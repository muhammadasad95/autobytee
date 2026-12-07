import type { Project } from "@/data/projects";

/** Intrinsic size of the pictures, so the browser reserves the space (no layout shift). */
const W = 1280;
const H = 800;

/** The picture on a project card: the first item in `media`. A video shows its poster with a play mark. */
export function ProjectVisual({ project, eager = false }: { project: Project; eager?: boolean }) {
  const first = project.media?.[0];
  if (!first) return <div className="h-full w-full rounded-xl bg-raised" />;

  const src = first.type === "video" ? first.poster : first.src;
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-raised">
      <img
        src={src}
        alt={first.alt}
        width={W}
        height={H}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
      {first.type === "video" && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3 w-3" fill="currentColor">
            <path d="M8 5.5v13l10-6.5Z" />
          </svg>
          Demo video
        </span>
      )}
    </div>
  );
}

/** Every media item, full width, for the case-study page. */
export function ProjectGallery({ project }: { project: Project }) {
  const media = project.media ?? [];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {media.map((item, i) =>
        item.type === "video" ? (
          <video
            key={item.src}
            controls
            playsInline
            preload="none"
            poster={item.poster}
            width={W}
            height={720}
            aria-label={item.alt}
            className="h-auto w-full rounded-2xl border border-line-mid bg-black md:col-span-2"
          >
            <source src={item.src} type="video/mp4" />
          </video>
        ) : (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={W}
            height={H}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
            className={`h-auto w-full rounded-2xl border border-line-mid ${
              // The first picture is full width, and so is the last when it would otherwise sit alone.
              i === 0 || (i === media.length - 1 && media.length % 2 === 0) ? "md:col-span-2" : ""
            }`}
          />
        ),
      )}
    </div>
  );
}
