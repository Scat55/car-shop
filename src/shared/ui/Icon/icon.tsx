type IconProps = {
  name: string;
  className?: string;
  alt?: string;
};

export function Icon({ name, className, alt }: IconProps) {
  const imageALt = alt ?? `${name}-icon`;
  return (
    <img src={`/icons/${name}.svg`} alt={imageALt} className={className} />
  );
}
