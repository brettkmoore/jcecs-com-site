import { useEffect, useMemo, useRef, useState } from "react";
import {
  allPhotos,
  bathroomPhotos,
  deckPhotos,
  homePhotos,
  indoorPhotos,
  kitchenPhotos,
  commercialPhotos,
  media,
  outdoorKitchenPhotos,
  outdoorPhotos,
  photoLabel,
  poolPhotos,
  storagePhotos,
} from "@/lib/site";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { beforeAfterPairs } from "@/data/before-after";
import thumbVariants from "@/generated/thumbs.json";

const groups = [
  { id: "all", label: "All", files: allPhotos },
  { id: "kitchens", label: "Kitchens", files: kitchenPhotos },
  { id: "bathrooms", label: "Bathrooms", files: bathroomPhotos },
  { id: "indoor", label: "Indoor Spaces", files: indoorPhotos },
  { id: "outdoor", label: "Outdoor Spaces", files: outdoorPhotos },
  { id: "decks", label: "Decks", files: deckPhotos },
  { id: "outdoor-kitchens", label: "Outdoor Kitchens", files: outdoorKitchenPhotos },
  { id: "pools", label: "Pools", files: poolPhotos },
  { id: "storage", label: "Storage", files: storagePhotos },
  { id: "home", label: "Home Build", files: homePhotos },
  { id: "commercial", label: "Commercial", files: commercialPhotos },
] as const;

const remodelFilters = new Set(["kitchens", "bathrooms", "indoor", "outdoor-kitchens"]);
const thumbSizes = "(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1100px) 33vw, 25vw";

function thumbSrcSet(file: string) {
  const variants = (thumbVariants as Record<string, { file: string; w: number }[]>)[file];
  if (!variants?.length) return undefined;
  return variants.map((item) => `${media(item.file)} ${item.w}w`).join(", ");
}

export function PortfolioFilter({ initial = "all", limit }: { initial?: string; limit?: number }) {
  const [filter, setFilter] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const files = useMemo(() => {
    const match = groups.find((g) => g.id === filter);
    const unique = [...new Set(match ? match.files : [])];
    return typeof limit === "number" ? unique.slice(0, limit) : unique;
  }, [filter, limit]);
  const pairs = remodelFilters.has(filter)
    ? beforeAfterPairs.filter((pair) => pair.category === filter)
    : [];

  const step = (dir: 1 | -1) => {
    setOpen((index) => (index === null ? 0 : (index + dir + files.length) % files.length));
  };

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, files.length]);

  return (
    <div>
      <div className="filters" role="tablist" aria-label="Project categories">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={filter === g.id}
            className={filter === g.id ? "on" : ""}
            onClick={() => setFilter(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>
      {pairs.length > 0 ? (
        <section className="before-after-strip" aria-label="Before and after">
          <h2>Before & After</h2>
          <div className="before-after-grid">
            {pairs.map((pair) => (
              <BeforeAfterSlider
                key={pair.id}
                before={pair.before}
                after={pair.after}
                title={pair.title}
              />
            ))}
          </div>
        </section>
      ) : null}
      <div className="grid">
        {files.map((file, index) => (
          <button key={file} type="button" onClick={() => setOpen(index)}>
            <img
              src={media(file)}
              srcSet={thumbSrcSet(file)}
              alt={photoLabel(file)}
              width={3}
              height={2}
              loading="lazy"
              decoding="async"
              sizes={thumbSizes}
            />
            <span className="cap">{photoLabel(file)}</span>
          </button>
        ))}
      </div>
      {open !== null && files[open] ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photoLabel(files[open])}
          onClick={() => {
            if (swiped.current) {
              swiped.current = false;
              return;
            }
            setOpen(null);
          }}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null) return;
            const dx = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) < 48 || files.length < 2) return;
            swiped.current = true;
            step(dx < 0 ? 1 : -1);
          }}
        >
          <button
            ref={closeRef}
            className="close"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setOpen(null);
            }}
          >
            Close
          </button>
          {files.length > 1 ? (
            <button
              className="nav prev"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
            >
              Previous
            </button>
          ) : null}
          <img
            src={media(files[open])}
            alt={photoLabel(files[open])}
            decoding="async"
            onClick={(event) => event.stopPropagation()}
          />
          {files.length > 1 ? (
            <button
              className="nav next"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
            >
              Next
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}