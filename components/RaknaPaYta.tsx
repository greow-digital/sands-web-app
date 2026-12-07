"use client";

import { ArrowUpRight } from "lucide-react";

/*
  Knapp i tabellen "pris efter takyta" på /priser. Förinställer ytan i
  offertflödet högst upp på sidan och skrollar dit, så att den som sökt på
  "kostnad byta tak 150 kvm" kommer in i flödet med sin yta redan vald.
  Offertflödet lyssnar på händelsen sands:takyta.
*/
export default function RaknaPaYta({ kvm }: { kvm: number }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("sands:takyta", { detail: kvm }))}
      className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 font-bold text-link underline-offset-4 hover:underline whitespace-nowrap"
    >
      Räkna på {kvm} m²
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}
