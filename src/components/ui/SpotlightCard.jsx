"use client";

import { useRef } from "react";

/**
 * Card with a cursor-following spotlight highlight.
 */
export default function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
}) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight ${className}`}
    >
      {children}
    </Tag>
  );
}
