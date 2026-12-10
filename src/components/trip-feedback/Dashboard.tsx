"use client";

import { Fragment, useMemo, useState } from "react";
import Chip from "@/components/ui/Chip";
import RatingChart from "@/components/trip-feedback/RatingChart";
import type { Submission, Trip } from "@/lib/trip-feedback/types";

const LOW_RATING_THRESHOLD = 3.5;

type DriverStats = {
  driverId: string;
  driverName: string;
  tripCount: number;
  ratingCount: number;
  avg: number | null;
  submissions: Submission[];
};

type Filter = "all" | "low";

type DashboardProps = {
  trips: Trip[];
  submissions: Submission[];
};

const isLowRating = (avg: number | null) =>
  avg !== null && avg < LOW_RATING_THRESHOLD;

export function computeDriverStats(
  trips: Trip[],
  submissions: Submission[],
): DriverStats[] {
  const tripToDriver = new Map<string, string>();
  const byDriver = new Map<string, DriverStats & { sum: number }>();

  for (const t of trips) {
    tripToDriver.set(t.tripId, t.driverId);
    const d = byDriver.get(t.driverId) ?? {
      driverId: t.driverId,
      driverName: t.driverName,
      tripCount: 0,
      ratingCount: 0,
      avg: null,
      submissions: [],
      sum: 0,
    };
    d.tripCount += 1;
    byDriver.set(t.driverId, d);
  }

  for (const s of submissions) {
    const driverId = tripToDriver.get(s.tripId);
    if (!driverId) continue;
    const d = byDriver.get(driverId);
    if (!d) continue;
    d.ratingCount += 1;
    d.sum += s.rating;
    d.submissions.push(s);
  }

  return Array.from(byDriver.values()).map(({ sum, ...d }) => ({
    ...d,
    avg: d.ratingCount > 0 ? sum / d.ratingCount : null,
  }));
}

export default function Dashboard({ trips, submissions }: DashboardProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const stats = useMemo(
    () => computeDriverStats(trips, submissions),
    [trips, submissions],
  );

  const overallAvg =
    submissions.length > 0
      ? submissions.reduce((sum, s) => sum + s.rating, 0) / submissions.length
      : null;

  const visible =
    filter === "low" ? stats.filter((d) => isLowRating(d.avg)) : stats;

  const toggleRow = (driverId: string) =>
    setExpandedId((prev) => (prev === driverId ? null : driverId));

  return (
    <div className="bg-white border-2 p-4">
      <h2 className="mb-3 text-lg font-semibold">
        Transport Manager - Driver Aggregates
      </h2>

      <div className="mb-3 flex items-center gap-2 text-sm">
        <label htmlFor="driver-filter" className="font-medium">
          Show:
        </label>
        <select
          id="driver-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value as Filter)}
          className="rounded border p-1"
        >
          <option value="all">All drivers</option>
          <option value="low">Below {LOW_RATING_THRESHOLD} only</option>
        </select>
      </div>

      <table className="w-full border text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Driver</th>
            <th className="p-2">Trips</th>
            <th className="p-2">Ratings</th>
            <th className="p-2">Avg ★</th>
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 && (
            <tr>
              <td colSpan={4} className="p-3 text-center text-gray-500">
                No drivers below {LOW_RATING_THRESHOLD}.
              </td>
            </tr>
          )}

          {visible.map((d) => {
            const isLow = isLowRating(d.avg);
            const isOpen = expandedId === d.driverId;
            return (
              <Fragment key={d.driverId}>
                <tr className="border-t">
                  <td className="p-2">
                    <button
                      type="button"
                      onClick={() => toggleRow(d.driverId)}
                      aria-expanded={isOpen}
                      className="text-left hover:underline"
                    >
                      <span className="inline-block w-4">
                        {isOpen ? "▾" : "▸"}
                      </span>
                      {d.driverName} ({d.driverId})
                    </button>
                  </td>
                  <td className="p-2">{d.tripCount}</td>
                  <td className="p-2">{d.ratingCount}</td>
                  <td className="p-2">
                    {d.avg === null ? (
                      <span className="text-gray-400">-</span>
                    ) : isLow ? (
                      <Chip className="border-red-600 bg-red-600 text-white">
                        {d.avg.toFixed(2)} low
                      </Chip>
                    ) : (
                      d.avg.toFixed(2)
                    )}
                  </td>
                </tr>

                {isOpen && (
                  <tr className="bg-gray-50">
                    <td colSpan={4} className="p-3">
                      {d.submissions.length === 0 ? (
                        <p className="text-gray-500">No feedback yet.</p>
                      ) : (
                        <ul className="space-y-1">
                          {d.submissions.map((s) => (
                            <li key={s.tripId}>
                              <span className="font-medium">{s.tripId}</span> |{" "}
                              <span className="text-yellow-500">
                                {"★".repeat(s.rating)}
                              </span>{" "}
                              | {s.onTime ? "On time" : "Late"}
                              | {s.cabClean ? "Clean cab" : "Cab not clean"}
                              {s.comment && (
                                <span className="text-gray-600">
                                  {" "}
                                  | {`"${s.comment}"`}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>

      <p className="mt-3 text-sm font-semibold">
        All trips aggregate:{" "}
        {overallAvg === null ? "-" : `${overallAvg.toFixed(2)} ★`}{" "}
        <span className="font-normal text-gray-600">
          ({submissions.length}{" "}
          {submissions.length === 1 ? "response" : "responses"})
        </span>
      </p>

      <RatingChart rows={visible} threshold={LOW_RATING_THRESHOLD} />
    </div>
  );
}
