type LogoProps = {
  className?: string;
  height?: number;
};

export function Logo({ className, height = 44 }: LogoProps) {
  const width = Math.round(height * (400 / 331));

  return (
    <picture>
      <source
        srcSet="/images/optimized/logo-pousada-200.webp 200w, /images/optimized/logo-pousada-400.webp 400w"
        sizes={`${width}px`}
        type="image/webp"
      />
      <img
        src="/images/optimized/logo-pousada-200.webp"
        alt="Espaço Água da Vida"
        height={height}
        width={width}
        className={className}
        style={{ height, width: 'auto' }}
        decoding="async"
      />
    </picture>
  );
}
