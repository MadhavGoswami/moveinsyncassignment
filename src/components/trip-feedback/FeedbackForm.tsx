"use client";

import { useMemo, useState } from "react";
import StarRating from "@/components/trip-feedback/StarRating";
import TripSelect from "@/components/trip-feedback/TripSelect";
import YesNoToggle from "@/components/trip-feedback/YesNoToggle";
import CommentBox from "@/components/trip-feedback/CommentBox";
import type { Rating, Submission, Trip } from "@/lib/trip-feedback/types";

const MAX_COMMENT = 200;

const fakeSave = () => new Promise<void>((resolve) => setTimeout(resolve, 600));

type FeedbackFormProps = {
  trips: Trip[];
  submissions: Submission[];
  onSubmit: (s: Submission) => void;
};

export default function FeedbackForm({
  trips,
  submissions,
  onSubmit,
}: FeedbackFormProps) {
  const [tripId, setTripId] = useState("");
  const [rating, setRating] = useState<Rating | 0>(0);
  const [onTime, setOnTime] = useState(true);
  const [cabClean, setCabClean] = useState(true);
  const [comment, setComment] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const ratedTripIds = useMemo(
    () => new Set(submissions.map((s) => s.tripId)),
    [submissions],
  );

  const commentTooLong = comment.length > MAX_COMMENT;
  const alreadyRated = tripId !== "" && ratedTripIds.has(tripId);
  const canSubmit =
    tripId !== "" &&
    rating !== 0 &&
    !commentTooLong &&
    !alreadyRated &&
    !isSubmitting;

  const resetForm = () => {
    setTripId("");
    setRating(0);
    setOnTime(true);
    setCabClean(true);
    setComment("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    setSuccessMsg("");
    await fakeSave();

    const trimmed = comment.trim();
    onSubmit({
      tripId,
      rating,
      onTime,
      cabClean,
      ...(trimmed && { comment: trimmed }),
    });

    setSuccessMsg(`Thanks! Feedback for ${tripId} submitted.`);
    resetForm();
    setIsSubmitting(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-white border-2 p-4"
    >
      <h2 className="text-lg font-semibold">
        Submit Feedback{tripId && ` - Trip ${tripId}`}
      </h2>

      <TripSelect
        trips={trips}
        ratedTripIds={ratedTripIds}
        value={tripId}
        onChange={setTripId}
      />

      <div>
        <span className="block text-sm font-medium">Overall rating *</span>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <YesNoToggle
        question="Was the driver on time?"
        value={onTime}
        onChange={setOnTime}
      />

      <YesNoToggle
        question="Was the cab clean?"
        value={cabClean}
        onChange={setCabClean}
      />

      <CommentBox
        label="Comments (optional)"
        value={comment}
        onChange={setComment}
        max={MAX_COMMENT}
      />

      <button
        type="submit"
        disabled={!canSubmit}
        className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit Feedback"}
      </button>

      <ul className="text-sm text-red-600">
        {tripId === "" && <li>⚠ Select a trip</li>}
        {alreadyRated && (
          <li>⚠ Duplicate submission for {tripId} is blocked</li>
        )}
        {rating === 0 && <li>⚠ Choose a rating</li>}
        {commentTooLong && (
          <li>⚠ Comment must be {MAX_COMMENT} characters or fewer</li>
        )}
      </ul>

      {successMsg && (
        <p className="text-sm text-green-700" role="status">
          ✓ {successMsg}
        </p>
      )}
    </form>
  );
}
