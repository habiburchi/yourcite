type Props = {
  title: string;
  items: readonly string[];
  isOn: (item: string) => boolean;
  onToggle: (item: string) => void;
  disabled?: boolean;
};

/** Judul + deretan chip filter (dipakai di Collection dan ProductDetail). */
export function FilterChips({
  title,
  items,
  isOn,
  onToggle,
  disabled = false,
}: Props) {
  return (
    <>
      <h3>{title}</h3>
      <div className="chips">
        {items.map((item) => (
          <button
            key={item}
            className={isOn(item) ? "on" : ""}
            aria-pressed={isOn(item)}
            onClick={() => onToggle(item)}
            disabled={disabled}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}
