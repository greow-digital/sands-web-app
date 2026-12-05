"use client";

import type { ReactNode } from "react";

/*
  Bara för den interna översiktssidan /byggstenar. Stoppar formulären
  innan de skickas, så att ingen råkar skicka ett riktigt lead när
  byggstenarna granskas i förhandsvisningen.
*/
export default function Visning({ children }: { children: ReactNode }) {
  return (
    <div
      onSubmitCapture={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {children}
    </div>
  );
}
