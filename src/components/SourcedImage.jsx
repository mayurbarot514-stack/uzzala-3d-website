import { useState } from "react";

function SourcedImage({
  src,
  alt,
  company,
  sourceUrl,
  className = "",
  sizes = "100vw",
  priority = false,
  style,
}) {
  const [status, setStatus] = useState("loading");

  return (
    <figure
      className={`sourced-photo ${className}${status === "loaded" ? " is-loaded" : ""}`}
      aria-busy={status === "loading"}
      style={style}
    >
      {status !== "error" && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          data-parallax-image
        />
      )}
      {status === "loading" && (
        <span className="sourced-photo__loading" aria-hidden="true" />
      )}
      {status === "error" && (
        <span className="sourced-photo__fallback">
          <span>IMAGE TEMPORARILY UNAVAILABLE</span>
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            View {company} source <span aria-hidden="true">↗</span>
          </a>
        </span>
      )}
      {status !== "error" && company && (
        <span className="sourced-photo__credit">{company} · official site</span>
      )}
    </figure>
  );
}

export default SourcedImage;
