type IconProps = {
  name: string;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  return <img src={`/icons/${name}.svg`} alt="" className={className} />;
}
