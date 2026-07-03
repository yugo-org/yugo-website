export function BrandLogo({
  className,
  alt = "Yugo",
  priority = false,
}: {
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <img
      src="/logo-full.svg"
      alt={alt}
      width={644}
      height={276}
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
