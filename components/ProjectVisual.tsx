import type { Project } from "@/data/projects";
import { Cover } from "./Covers";

/** Intrinsic size of the screenshots and video poster, so the browser reserves the space (no layout shift). */
const W = 1280;
const H = 800;

/**
 * The picture on a project card: the first item in `media`, or the drawn
 * artwork when a project has none. A video shows its poster with a play mark;
 * it plays in the case-study drawer.
 */
export function ProjectVisual({ project }: { project: Project }) {
  const first = project.media?.[0];
  if (!first) return <Cover slug={project.slug} />;

  const src = first.type === "video" ? first.poster : first.src;
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-surface">
      <img
        src={src}
        alt={first.alt}
        width={W}
        height={H}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
      {first.type === "video" && (
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-3 w-3"
            fill="currentColor"
          >
            <path d="M8 5.5v13l10-6.5Z" />
          </svg>
          Demo video
        </span>
      )}
    </div>
  );
}

/** Every media item, full width, for the case-study drawer. */
export function ProjectGallery({ project }: { project: Project }) {
  const media = project.media ?? [];
  if (media.length === 0) {
    return (
      <div className="aspect-[16/8]">
        <Cover slug={project.slug} />
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {media.map((item) =>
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
            className="h-auto w-full rounded-xl border border-line bg-black"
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
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-xl border border-line"
          />
        ),
      )}
    </div>
  );
}
