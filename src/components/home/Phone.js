import Image from "next/image";

// A capture in a plain dark frame. iPhone captures leave the island empty, so
// the frame draws it; Android captures bring their own camera cut-out.
export function Phone({ src, alt, sizes = "(max-width: 640px) 290px, 400px", android = false, eager = false }) {
  return (
    <div className={`ph${android ? " an" : ""}`}>
      <Image src={src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} />
      {!android && <i />}
    </div>
  );
}

export function Pad({ src, alt, sizes, eager = false }) {
  return (
    <div className="pad">
      <Image src={src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
    </div>
  );
}

export function DocIcon({ width }) {
  return (
    <svg width={width} viewBox="0 0 26 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 2h14l8 8v20H2zM16 2v8h8" />
    </svg>
  );
}
