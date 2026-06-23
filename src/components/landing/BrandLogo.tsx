export function BrandLogo({
  className,
  alt = "Yugo",
}: {
  className?: string;
  alt?: string;
}) {
  return <img src="/logo-full.svg" alt={alt} className={className} />;
}
