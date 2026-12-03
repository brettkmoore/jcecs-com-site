import { useMemo, useState } from "react";
import {
  allPhotos,
  bathroomPhotos,
  deckPhotos,
  homePhotos,
  indoorPhotos,
  kitchenPhotos,
  media,
  outdoorKitchenPhotos,
  outdoorPhotos,
  photoLabel,
  poolPhotos,
  storagePhotos,
} from "@/lib/site";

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
] as const;

export function PortfolioFilter({ initial = "all", limit }: { initial?: string; limit?: number }) {
  const [filter, setFilter] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);
  const files = useMemo(() => {
    const match = groups.find((g) => g.id === filter);
    const unique = [...new Set(match ? match.files : [])];
    return typeof limit === "number" ? unique.slice(0, limit) : unique;
  }, [filter, limit]);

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
      <div className="grid">
        {files.map((file, index) => (
          <button key={file} type="button" onClick={() => setOpen(index)}>
            <img src={media(file)} alt={photoLabel(file)} />
            <span className="cap">{photoLabel(file)}</span>
          </button>
        ))}
      </div>
      {open !== null && files[open] ? (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <button className="close" type="button">
            Close
          </button>
          {files.length > 1 ? (
            <button
              className="nav prev"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setOpen((index) => (index === null ? 0 : (index + files.length - 1) % files.length));
              }}
            >
              Previous
            </button>
          ) : null}
          <img src={media(files[open])} alt={photoLabel(files[open])} onClick={(event) => event.stopPropagation()} />
          {files.length > 1 ? (
            <button
              className="nav next"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setOpen((index) => (index === null ? 0 : (index + 1) % files.length));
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
