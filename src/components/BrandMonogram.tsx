interface BrandMonogramProps {
  showWordmark?: boolean;
}

export function BrandMonogram({ showWordmark = true }: BrandMonogramProps) {
  return (
    <span className="brand-lockup">
      <span className="brand-logo-badge">
        <img
          src="/assets/villa-rio-logo.png"
          alt="Villa Rio Boutique Hotel logo"
        />
      </span>
      {showWordmark && <span className="brand-name">Villa Rio</span>}
    </span>
  );
}
