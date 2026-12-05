import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import thumbVariants from "@/generated/thumbs.json";
import { media } from "@/lib/site";

const sizes = "(max-width: 900px) 100vw, 50vw";

function thumbSrcSet(file: string) {
  const variants = (thumbVariants as Record<string, { file: string; w: number }[]>)[file];
  if (!variants?.length) return undefined;
  return variants.map((item) => `${media(item.file)} ${item.w}w`).join(", ");
}

type Side = { src: string; alt: string; width: number; height: number };

export function BeforeAfterSlider({
  before,
  after,
  title,
}: {
  before: Side;
  after: Side;
  title?: string;
}) {
  const [value, setValue] = useState(50);
  const [frameWidth, setFrameWidth] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const track = useRef<{ id: number; x: number; y: number; mode: "pending" | "drag" | "scroll" } | null>(
    null,
  );

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const update = () => setFrameWidth(frame.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const setFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = Math.round(((clientX - rect.left) / rect.width) * 100);
    setValue(Math.min(100, Math.max(0, next)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const mode = event.pointerType === "mouse" ? "drag" : "pending";
    track.current = { id: event.pointerId, x: event.clientX, y: event.clientY, mode };
    if (mode === "drag") {
      event.currentTarget.setPointerCapture(event.pointerId);
      setFromClientX(event.clientX);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = track.current;
    if (!current || current.id !== event.pointerId || current.mode === "scroll") return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (current.mode === "pending") {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        current.mode = "scroll";
        return;
      }
      if (Math.abs(dx) <= 10) return;
      current.mode = "drag";
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setFromClientX(event.clientX);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const current = track.current;
    if (!current || current.id !== event.pointerId) return;
    if (current.mode === "pending") setFromClientX(event.clientX);
    track.current = null;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let next = value;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = value - 5;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = value + 5;
    else if (event.key === "PageDown") next = value - 25;
    else if (event.key === "PageUp") next = value + 25;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 100;
    else return;
    event.preventDefault();
    setValue(Math.min(100, Math.max(0, next)));
  };

  const beforeNarrow = frameWidth > 0 && (value / 100) * frameWidth < 72;
  const afterNarrow = frameWidth > 0 && ((100 - value) / 100) * frameWidth < 72;

  return (
    <figure className="before-after">
      <div
        ref={frameRef}
        className="before-after-frame"
        style={{ ["--ba" as string]: `${value}%` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="before-after-stage" style={{ aspectRatio: `${before.width} / ${before.height}` }}>
          <img
            src={media(before.src)}
            srcSet={thumbSrcSet(before.src)}
            sizes={sizes}
            alt={before.alt}
            width={before.width}
            height={before.height}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <img
            className="before-after-after"
            src={media(after.src)}
            srcSet={thumbSrcSet(after.src)}
            sizes={sizes}
            alt={after.alt}
            width={after.width}
            height={after.height}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <span className={beforeNarrow ? "before-after-label before is-faded" : "before-after-label before"}>
            Before
          </span>
          <span className={afterNarrow ? "before-after-label after is-faded" : "before-after-label after"}>
            After
          </span>
        </div>
        <button
          type="button"
          className="before-after-handle"
          role="slider"
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value} percent before photo visible`}
          onKeyDown={onKeyDown}
        />
      </div>
      {title ? <figcaption>{title}</figcaption> : null}
    </figure>
  );
}
