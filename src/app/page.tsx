"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import FeedbackForm from "@/components/trip-feedback/FeedbackForm";
import Dashboard from "@/components/trip-feedback/Dashboard";
import { trips } from "@/lib/trip-feedback/data";
import type { Submission } from "@/lib/trip-feedback/types";

export default function TripFeedbackPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  const addSubmission = (s: Submission) => {
    setSubmissions((prev) => [...prev, s]);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <PageHeader title="Trip Feedback - Traveler Submission & Manager Aggregation" />

      <div className="mx-auto grid max-w-6xl gap-6 p-6 md:grid-cols-2">
        <FeedbackForm
          trips={trips}
          submissions={submissions}
          onSubmit={addSubmission}
        />

        <Dashboard trips={trips} submissions={submissions} />
      </div>
    </main>
  );
}
