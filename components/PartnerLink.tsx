"use client";

import { ArrowUpRight } from "lucide-react";

type GtagFn = (event: string, name: string, params: object) => void;

/**
 * Utgående länk till ett samarbetsbolag, med GA4-event 'partner_link_click'.
 *
 * Länkarna är redaktionella rekommendationer, inte köpta placeringar, så de
 * ska INTE ha rel="nofollow" eller rel="sponsored".
 */
export default function PartnerLink({
  href,
  partner,
  location,
  children,
  ljus = false,
}: {
  href: string;
  /** GA4-parameter, t.ex. "svensk_takinspektion". */
  partner: string;
  /** GA4-parameter, var på sajten klicket skedde. */
  location: string;
  children: React.ReactNode;
  /** På mörk yta. */
  ljus?: boolean;
}) {
  function fire() {
    if (typeof window === "undefined" || !("gtag" in window)) return;
    (window as unknown as { gtag: GtagFn }).gtag("event", "partner_link_click", {
      event_category: "engagement",
      partner,
      location,
    });
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={fire}
      className={`group/lank inline-flex items-center gap-1.5 py-1 font-bold underline-offset-4 hover:underline ${
        ljus ? "text-brand-on-inverse" : "text-link hover:text-action-hover"
      }`}
    >
      {children}
      <ArrowUpRight
        size={16}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-150 ease-sands group-hover/lank:-translate-y-0.5 group-hover/lank:translate-x-0.5"
      />
    </a>
  );
}
