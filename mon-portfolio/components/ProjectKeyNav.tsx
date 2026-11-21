"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** ← → pour passer d'un projet à l'autre, Échap pour revenir à la galerie. */
export default function ProjectKeyNav({
  prev,
  next,
}: {
  prev: string;
  next: string;
}) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") router.push(`/projets/${prev}`);
      else if (e.key === "ArrowRight") router.push(`/projets/${next}`);
      else if (e.key === "Escape") router.push("/projets");
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, prev, next]);

  return null;
}