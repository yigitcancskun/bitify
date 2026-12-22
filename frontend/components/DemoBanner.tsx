"use client";

import { Info } from "lucide-react";
import { usePathname } from "next/navigation";
import { isDemo } from "@/lib/demo";

export function DemoBanner() {
  const pathname = usePathname();
  // The /auth page already shows the same notice in full.
  if (!isDemo || pathname === "/auth") return null;
  return (
    <aside className="px-4 pt-4 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-start gap-3 rounded-2xl border border-amber-400/50 bg-amber-100/80 px-4 py-3 text-sm">
        <Info size={18} className="mt-0.5 shrink-0" />
        <p>
          <strong>Hackathon project, no longer developed.</strong> You are browsing a demo with sample data: no backend
          or AI model is called, and what you type stays in your browser.
        </p>
      </div>
    </aside>
  );
}
