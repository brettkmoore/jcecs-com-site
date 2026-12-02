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
      <img src={image} alt="" />
      <div>
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
