import { useState } from "react";

// Auto-loads every image in assets/photos/. Drop files there, refresh — done.
const photos = Object.values(
  import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp,svg}", {
    eager: true,
    import: "default",
  })
);

// Splits the page into an even grid of zones and drops one photo per zone
// (skipping through zones evenly if there are fewer photos than zones), with
// jitter + rotation so it reads as a scattered scrapbook, not a plain grid.
function buildLayout(count) {
  const leftCount = Math.ceil(count / 2);
  const rightCount = count - leftCount;

  return Array.from({ length: count }, (_, i) => {
    const isLeft = i < leftCount;

    const indexInColumn = isLeft ? i : i - leftCount;
    const itemsInColumn = isLeft ? leftCount : rightCount;

    // evenly spaced slots
    const slotHeight = 90 / itemsInColumn;
    const top =
      10 +
      indexInColumn * slotHeight +
      Math.random() * 6; // small jitter only

    return {
      top,
      left: isLeft
        ? 5 + Math.random() * 8
        : 87 + Math.random() * 8,
      rotate: (Math.random() - 0.5) * 50,
      size: 200 + Math.random() * 30,
    };
  });
}

export default function PhotoCollage() {
  const [layout] = useState(() => buildLayout(photos.length));

  return (
    <div className="photo-collage" aria-hidden="true">
      {photos.map((src, i) => {
        const { top, left, rotate, size } = layout[i];
        return (
          <div
            key={i}
            className="collage-frame"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: `${size}px`,
              transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
            }}
          >
            <img src={src} alt="" />
          </div>
        );
      })}
    </div>
  );
}
