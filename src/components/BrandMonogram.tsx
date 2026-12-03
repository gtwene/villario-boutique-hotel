interface BrandMonogramProps {
  className?: string;
}

export function BrandMonogram({ className = '' }: BrandMonogramProps) {
  return (
    <>
      <span className={`monogram-accent ${className}`.trim()} />
      <span className="monogram-letter">V</span>
    </>
  );
}
