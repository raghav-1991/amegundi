/**
 * Template section heading:
 * <div class="section-main-title"><div class="section-title"><h1><span>tag</span> line 1</h1><h1>line 2</h1></div></div>
 */
export default function SectionTitle({ tag, line1, line2, center = false, className = "", titleClass = "", children }) {
  return (
    <div className={["section-main-title", center && "text-center", className].filter(Boolean).join(" ")}>
      <div className={["section-title", titleClass].filter(Boolean).join(" ")}>
        <h1 className="text-effect text-white">
          {tag && <span>{tag}</span>} {line1}
        </h1>
        {line2 && (
          <>
            {" "}
            <h1 className="text-effect text-white">{line2}</h1>
          </>
        )}
      </div>
      {children}
    </div>
  );
}
