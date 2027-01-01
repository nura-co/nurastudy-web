"use client";

import { useEffect } from "react";

export default function CursorTrail() {
  useEffect(() => {
    const dot = document.querySelector(".cursor-dot") as HTMLElement;
    const outline = document.querySelector(".cursor-outline") as HTMLElement;
    const hoverables = document.querySelectorAll(".hover");

    const moveCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      if (dot) {
        dot.style.top = `${clientY}px`;
        dot.style.left = `${clientX}px`;
      }
      if (outline) {
        outline.animate(
          {
            left: `${clientX}px`,
            top: `${clientY}px`,
          },
          { duration: 500, fill: "forwards" },
        );
      }
    };

    const onMouseHover = () => {
      outline.style.height = "50px";
      outline.style.width = "50px";
    };

    const onMouseHoverOut = () => {
      outline.style.height = "30px";
      outline.style.width = "30px";
    };

    for (let i = 0; i < hoverables.length; i++) {
      hoverables[i].addEventListener("mouseenter", onMouseHover);
      hoverables[i].addEventListener("mouseleave", onMouseHoverOut);
    }

    document.addEventListener("mousemove", moveCursor);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      for (let i = 0; i < hoverables.length; i++) {
        hoverables[i].removeEventListener("mouseenter", onMouseHover);
        hoverables[i].removeEventListener("mouseleave", onMouseHoverOut);
      }
    };
  });

  return (
    <>
      <div className="cursor-dot " />
      <div className="cursor-outline transition-all" />
    </>
  );
}
