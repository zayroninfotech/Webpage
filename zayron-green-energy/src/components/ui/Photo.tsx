export function Photo({
  id,
  alt = "",
  hero = false,
}: {
  id: string;
  alt?: string;
  hero?: boolean;
}) {
  return (
    <img
      alt={alt}
      loading={hero ? "eager" : "lazy"}
      src={"/" + id + "1920.webp"}
      srcSet={"/" + id + "800.webp 800w, /" + id + "1920.webp 1920w"}
      sizes={
        hero
          ? "(max-width:760px) 1450px, 100vw"
          : "(max-width:760px) 100vw, 45vw"
      }
    />
  );
}
