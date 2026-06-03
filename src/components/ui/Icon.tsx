type Props = {
  name: string;
  className?: string;
  size?: number;
};

export function Icon({ name, className = "", size = 24 }: Props) {
  return (
    <span
      className={["material-symbols-outlined", className].join(" ")}
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
