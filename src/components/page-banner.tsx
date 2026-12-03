export function PageBanner({
  image,
  kicker,
  title,
}: {
  image: string;
  kicker: string;
  title: string;
}) {
  return (
    <section className="page-banner">
      <img src={image} alt="" width={1600} height={1067} decoding="async" />
      <div>
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
