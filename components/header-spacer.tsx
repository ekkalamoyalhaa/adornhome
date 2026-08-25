"use client";

import { useEffect, useState } from "react";

export function HeaderSpacer() {
  const [height, setHeight] = useState(72);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => setHeight(Number(data.header_height) || 72))
      .catch(() => {});
  }, []);

  return <div className="w-full shrink-0" style={{ height }} />;
}