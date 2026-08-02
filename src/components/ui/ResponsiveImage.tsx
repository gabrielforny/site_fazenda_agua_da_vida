const WIDTHS = [480, 768, 1200, 1920];

type ResponsiveImageProps = {
  id: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
};

function srcSet(id: string, extension: 'avif' | 'webp', maxWidth: number) {
  return WIDTHS.filter((w) => w <= maxWidth || w === WIDTHS[0])
    .map((w) => `/images/optimized/${id}-${w}.${extension} ${w}w`)
    .join(', ');
}

export function ResponsiveImage({
  id,
  alt,
  width,
  height,
  sizes = '100vw',
  className,
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResponsiveImageProps) {
  const fallbackWidth = Math.min(1200, width);

  return (
    <picture>
      <source srcSet={srcSet(id, 'avif', width)} sizes={sizes} type="image/avif" />
      <source srcSet={srcSet(id, 'webp', width)} sizes={sizes} type="image/webp" />
      <img
        src={`/images/optimized/${id}-${fallbackWidth}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
