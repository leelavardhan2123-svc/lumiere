/** Subtle animated film grain overlay — pure CSS/SVG, no assets. */
export default function Grain({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
      style={{ opacity }}
      aria-hidden
    >
      <div
        className="absolute -inset-[12%]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
          animation: 'grainShift 1.4s steps(3) infinite',
        }}
      />
    </div>
  );
}
