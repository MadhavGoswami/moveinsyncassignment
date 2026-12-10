const MAX_RATING = 5;

type ChartRow = {
  driverId: string;
  driverName: string;
  avg: number | null;
  ratingCount: number;
};

type RatingChartProps = {
  rows: ChartRow[];
  threshold: number;
};

export default function RatingChart({ rows, threshold }: RatingChartProps) {
  const thresholdPct = (threshold / MAX_RATING) * 100;

  return (
    <figure className="mt-4 rounded border p-3">
      <figcaption className="mb-3 text-sm font-medium text-gray-600">
        Avg rating per driver
      </figcaption>

      <div className="space-y-2">
        {rows.map((d) => {
          const isLow = d.avg !== null && d.avg < threshold;
          const widthPct = d.avg === null ? 0 : (d.avg / MAX_RATING) * 100;
          const tooltip =
            d.avg === null
              ? `${d.driverName}: no ratings yet`
              : `${d.driverName}: ${d.avg.toFixed(2)} ★ from ${d.ratingCount} rating(s)`;

          return (
            <div key={d.driverId} className="flex items-center gap-2 text-sm" title={tooltip}>
              <span className="w-24 shrink-0 truncate">{d.driverName}</span>

              <div className="relative h-4 flex-1 rounded bg-gray-100">
                {d.avg !== null && (
                  <div
                    className={`h-full rounded-r ${isLow ? "bg-red-600" : "bg-blue-600"}`}
                    style={{ width: `${widthPct}%` }}
                  />
                )}
                <div
                  className="absolute inset-y-0 border-l-2 border-dashed border-gray-500"
                  style={{ left: `${thresholdPct}%` }}
                  aria-hidden="true"
                />
              </div>

              <span className="w-16 shrink-0 text-right tabular-nums">
                {d.avg === null ? (
                  <span className="text-gray-400">-</span>
                ) : (
                  <>
                    {d.avg.toFixed(2)}
                    {isLow && <span className="ml-1 font-semibold text-red-700">low</span>}
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-gray-500">
        Scale 0-{MAX_RATING} | dashed line = {threshold} threshold
      </p>
    </figure>
  );
}
