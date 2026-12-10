"use client";

import { useState } from "react";
import type { Rating } from "@/lib/trip-feedback/types";

type StarRatingProps = {
  value: Rating | 0;
  onChange: (value: Rating) => void;
};

const Stars: Rating[] = [1, 2, 3, 4, 5];

export default function StarRating({ value, onChange }: StarRatingProps) {
  const [hover, setHover] = useState<Rating | 0>(0);
  const display = hover || value;

  return (
    <div onMouseLeave={() => setHover(0)} className="flex gap-1 text-3xl">
      {Stars.map((star) => (
        <button
          key={star}
          onFocus={() => setHover(star)}
          onBlur={() => setHover(0)}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          type="button"
          className={display >= star ? "text-yellow-400" : "text-gray-400"}
        >
          ★
        </button>
      ))}
    </div>
  );
}
