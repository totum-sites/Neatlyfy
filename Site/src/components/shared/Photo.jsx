import { PORTRAIT_MEDIA, PORTRAIT_SIZES } from "../../lib/heroPhoto";

// `photo` comes from lib/photos.js. `eager` is for what is visible on arrival,
// `priority` for heroes, `portrait` switches to the phone crop when there is one.
// `contents` keeps <picture> out of layout, so the <img> classes work as before.
export default function Photo({ photo, sizes, alt, eager = false, priority = false, portrait = false, ...props }) {
  const crop = portrait ? photo.portrait : null;
  return (
    <picture className="contents">
      {crop &&
        ["avif", "webp"].map((format) => (
          <source
            key={format}
            media={PORTRAIT_MEDIA}
            type={`image/${format}`}
            srcSet={crop[format]}
            sizes={PORTRAIT_SIZES}
            width={crop.width}
            height={crop.height}
          />
        ))}
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <img
        {...props}
        alt={alt}
        width={photo.width}
        height={photo.height}
        loading={eager || priority ? "eager" : "lazy"}
        decoding={priority ? undefined : "async"}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        srcSet={photo.webp}
        src={photo.src}
      />
    </picture>
  );
}
