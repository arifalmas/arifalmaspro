"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

const format = () =>
  `${new Intl.DateTimeFormat("en-US", { timeZone: SITE.timeZone, hour: "numeric", minute: "2-digit" }).format(new Date())} local time`;

export function LocalTime() {
  const [time, setTime] = useState("UTC+6");

  useEffect(() => {
    setTime(format());
    const timer = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="c-clock">
      {SITE.location} · {time}
    </p>
  );
}
