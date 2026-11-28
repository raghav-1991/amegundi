/**
 * Background Paths (21st.dev): flowing SVG lines drawn behind a section.
 * Absolutely positioned with z-index -1 inside the section's own stacking context.
 */
const paths = Array.from({ length: 14 }, (_, i) => {
  const o = i * 18;
  return `M-${380 - o} -${189 + i * 6}C-${380 - o} -${189 + i * 6} -${312 - o} ${216 - i * 6} ${152 - o} ${343 - i * 6}C${
    616 - o
  } ${470 - i * 6} ${684 - o} ${875 - i * 6} ${684 - o} ${875 - i * 6}`;
});

export default function BackgroundPaths() {
  return (
    <svg className="amg-bg-paths" viewBox="0 0 696 316" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={d} d={d} style={{ animationDelay: `${-i * 0.9}s`, strokeOpacity: 0.25 + (i % 5) * 0.12 }} />
      ))}
    </svg>
  );
}
