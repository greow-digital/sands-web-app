"use client";

import dynamic from "next/dynamic";
import type { DensityCell, ProjektPin } from "./ProjektKarta";

const ProjektKarta = dynamic(() => import("./ProjektKarta"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] md:h-[520px] bg-cream animate-pulse" />
  ),
});

export default function ProjektKartaWrapper({
  pins,
  densityCells,
}: {
  pins: ProjektPin[];
  densityCells?: DensityCell[];
}) {
  return <ProjektKarta pins={pins} densityCells={densityCells} />;
}
