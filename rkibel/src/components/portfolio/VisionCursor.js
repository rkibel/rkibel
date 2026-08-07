"use client";

import { useEffect } from "react";

const interactiveSelector = "a, button, input, textarea, select, [role='button']";

export default function VisionCursor() {
  useEffect(() => {
    const supportsCursor = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!supportsCursor) return undefined;

    const root = document.documentElement;

    const handlePointerMove = (event) => {
      root.style.setProperty("--vision-x", `${event.clientX}px`);
      root.style.setProperty("--vision-y", `${event.clientY}px`);
      root.classList.add("vision-cursor-visible");
      root.classList.toggle(
        "vision-cursor-target",
        event.target instanceof Element && Boolean(event.target.closest(interactiveSelector)),
      );
    };

    const hideCursor = () => {
      root.classList.remove("vision-cursor-visible", "vision-cursor-target", "vision-cursor-pressed");
    };

    const pressCursor = () => root.classList.add("vision-cursor-pressed");
    const releaseCursor = () => root.classList.remove("vision-cursor-pressed");

    root.classList.add("vision-cursor-enabled");
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerdown", pressCursor, { passive: true });
    document.addEventListener("pointerup", releaseCursor, { passive: true });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", pressCursor);
      document.removeEventListener("pointerup", releaseCursor);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      root.classList.remove(
        "vision-cursor-enabled",
        "vision-cursor-visible",
        "vision-cursor-target",
        "vision-cursor-pressed",
      );
      root.style.removeProperty("--vision-x");
      root.style.removeProperty("--vision-y");
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="vision-spotlight" />
      <div className="vision-cursor">
        <span className="vision-cursor-mask" />
        <span className="vision-cursor-corner vision-cursor-corner-tl" />
        <span className="vision-cursor-corner vision-cursor-corner-tr" />
        <span className="vision-cursor-corner vision-cursor-corner-bl" />
        <span className="vision-cursor-corner vision-cursor-corner-br" />
      </div>
    </div>
  );
}
