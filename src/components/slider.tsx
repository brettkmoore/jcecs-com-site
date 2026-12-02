import { useEffect, useState, type ReactNode } from "react";
import { media, slides } from "@/lib/site";

export function Slider({ children }: { children?: ReactNode }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, []);
  const file = slides[i] ?? "";
  const src = file.startsWith("/") || file.startsWith("http") ? file : media(file);
  return (
    <div className="hero">
      <img src={src} alt="" />
      {children}
      <div className="slide-nav">
        {slides.map((name, n) => (
          <button
            key={name + n}
            type="button"
            className={n === i ? "on" : ""}
            aria-label={`Slide ${n + 1}`}
            onClick={() => setI(n)}
          />
        ))}
      </div>
    </div>
  );
}
