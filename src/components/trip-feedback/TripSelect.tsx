import type { Trip } from "@/lib/trip-feedback/types";

type TripSelectProps = {
  trips: Trip[];
  ratedTripIds: Set<string>;
  value: string;
  onChange: (tripId: string) => void;
};

export default function TripSelect({
  trips,
  ratedTripIds,
  value,
  onChange,
}: TripSelectProps) {
  const selectedTrip = trips.find((t) => t.tripId === value);
  return (
    <div>
      <label htmlFor="trip" className="block text-sm font-medium">
        Trip *
      </label>
      <select
        id="trip"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded border p-2"
      >
        <option value="">Select a trip...</option>
        {trips.map((t) => {
          const rated = ratedTripIds.has(t.tripId);
          return (
            <option key={t.tripId} value={t.tripId} disabled={rated}>
              {t.tripId} - {t.driverName}
              {rated ? " (already rated)" : ""}
            </option>
          );
        })}
      </select>
      {selectedTrip && (
        <p className="mt-1 text-sm text-gray-500">
          Driver: {selectedTrip.driverName} ({selectedTrip.driverId})
        </p>
      )}
    </div>
  );
}
