"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

export function HomeContinueButton() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem("mk-last-step"));
    if (Number.isFinite(saved) && saved > 0) {
      setStep(saved);
    }
  }, []);

  return (
    <Link href={`/steps?step=${step}`} className="mk-button gap-2">
      دەستپێکردنی فێرکاری
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
