import Image from 'next/image';

interface BrandMonogramProps {
  showWordmark?: boolean;
}

export function BrandMonogram({ showWordmark = true }: BrandMonogramProps) {
  return (
    <span className="brand-lockup">
      <span className="brand-logo-badge">
        <Image
          src="/assets/villa-rio-logo.png"
          alt="Villa Rio Boutique Hotel logo"
          width={36}
          height={36}
          sizes="36px"
          priority
        />
      </span>
      {showWordmark && <span className="brand-name">Villa Rio</span>}
    </span>
  );
}
