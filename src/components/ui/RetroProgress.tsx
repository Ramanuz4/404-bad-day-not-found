type RetroProgressProps = {
  value: number;
  label?: string;
};

export function RetroProgress({ value, label }: RetroProgressProps) {
  const boundedValue = Math.min(100, Math.max(0, value));

  return (
    <div>
      {label ? (
        <div className="mb-1 flex justify-between text-xs">
          <span>{label}</span>
          <span>{boundedValue}%</span>
        </div>
      ) : null}
      <div
        className="retro-progress-track"
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={boundedValue}
      >
        <div className="retro-progress-fill" style={{ width: `${boundedValue}%` }} />
      </div>
    </div>
  );
}
