import { useState } from "react";
import { media } from "@/lib/site";

export function GalleryWall({ files, title }: { files: string[]; title: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="moduletable">
      <h3>{title}</h3>
      <div className="wall">
        {files.map((file) => (
          <button key={file} type="button" onClick={() => setOpen(file)} aria-label={title}>
            <img src={media(file)} alt={title} />
          </button>
        ))}
      </div>
      {open ? (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <button className="close" type="button">
            close
          </button>
          <img src={media(open)} alt={title} />
        </div>
      ) : null}
    </div>
  );
}
