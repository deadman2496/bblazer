// src/app/Section.tsx (or co-locate under app/)
"use client";
import { useSearchParams } from "next/navigation";
import { PropsWithChildren } from "react";

export default function Section({ when, children }: PropsWithChildren<{ when: string }>) {
  const view = useSearchParams().get("view");
  const active = (view ?? "featured") === when;
  return active ? <>{children}</> : null;
}
