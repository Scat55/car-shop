import type { CSSProperties } from 'react';

const pictureIcons = new Set(['header', 'mascot']);

type IconProps = {
  name: string;
  className?: string;
  alt?: string;
  onClick?: () => void;
};

export function Icon({ name, className, alt, onClick }: IconProps) {
  const src = `/icons/${name}.svg`;

  if (pictureIcons.has(name)) {
    return <img src={src} alt={alt ?? ''} className={className} />;
  }

  const mask: CSSProperties = {
    maskImage: `url(${src})`,
    maskRepeat: 'no-repeat',
    maskPosition: 'center',
    maskSize: 'contain',
    WebkitMaskImage: `url(${src})`,
    WebkitMaskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    WebkitMaskSize: 'contain',
  };

  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      className={`inline-block size-6 shrink-0 bg-current ${className ?? ''}`}
      style={mask}
      onClick={onClick}
    />
  );
}
