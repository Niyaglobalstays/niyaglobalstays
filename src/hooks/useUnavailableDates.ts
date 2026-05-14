"use client";

import { useState, useEffect } from "react";
import type { DateRange } from "@/lib/dates";

export function useUnavailableDates() {
  const [ranges, setRanges] = useState<DateRange[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings/unavailable-dates")
      .then((r) => r.json())
      .then((data) => setRanges(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { ranges, loading };
}
