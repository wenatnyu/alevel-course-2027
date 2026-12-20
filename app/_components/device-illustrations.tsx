import type { ReactNode } from "react";

// Reuse the same keyboard-accessible selection pattern across the device demonstrations.
export function DeviceChoices({ label, options, value, onSelect }: {
  label: string;
  options: string[];
  value: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="device-choices" role="group" aria-label={label}>
      {options.map((name, index) =>
        <button key={name} type="button" aria-pressed={value === index} onClick={() => onSelect(index)}>{name}</button>)}
    </div>
  );
}

export function DevicePath({ stages }: { stages: [string, string][] }) {
  return (
    <figure className="device-path" aria-live="polite" aria-atomic="true">
      {stages.map(([name, detail]) => <div key={name}><strong>{name}</strong><span>{detail}</span></div>)}
    </figure>
  );
}

// Coordinates are in the source reader's 1061 × 1446 pixel space.
const illustrations = {
  disk: [1, 94, 957, 536, 322, "Hard disk platters, read/write heads and a track divided into sectors"],
  printer: [6, 102, 295, 410, 350, "Paper path past a photoreceptor drum and fuser in a laser printer"],
  ear: [6, 106, 1076, 308, 228, "A printed bionic ear held in a dish"],
} as const;

export function DeviceFigure({ subject, highlight, children }: {
  subject: keyof typeof illustrations;
  highlight?: readonly [cx: number, cy: number, rx: number, ry: number];
  children: ReactNode;
}) {
  const [page, left, top, width, height, label] = illustrations[subject];
  const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/textbook/rendered/lesson-13/page-0${page}.webp`;
  return (
    <figure className="device-figure" data-subject={subject}>
      <svg viewBox={[left, top, width, height].join(" ")} role="img" aria-label={label}>
        <image href={src} width="1061" height="1446" />
        {highlight && (
          <ellipse cx={left + highlight[0]} cy={top + highlight[1]} rx={highlight[2]} ry={highlight[3]}
            fill="none" stroke="var(--accent)" strokeWidth="3.5" />
        )}
      </svg>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
