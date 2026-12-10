const MARQUEE_PHOTOS = [1760, 1842, 1764, 1777, 1752, 1831, 1766, 1813, 1857, 1761, 1843, 1769];

export function PhotoMarquee() {
  const row = [...MARQUEE_PHOTOS, ...MARQUEE_PHOTOS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((id, i) => (
          <img key={`${id}-${i}`} src={`/photos/img_${id}.jpg`} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}
