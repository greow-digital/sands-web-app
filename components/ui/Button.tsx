import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/*
  Sajtens knapp. Alla knappar är pillerformade och minst 44 px höga.

  - primary: sidans huvudhandling, en per vy.
  - secondary: handling bredvid en primär, eller ensam på ljus yta.
  - inverse: vit knapp på mörk eller blå yta.
  - outline-inverse: sekundär handling på mörk eller blå yta.
  - glas: sekundär handling bredvid en primär på mörk yta eller bild.

  knapp-primar och knapp-glas är märken som app/globals.css hänger
  toningen, glöden och glasets ljuskant på (förslag dec 2026, gäller än
  så länge bara där sidan har data-glod).

  Texten sätts av sidan och följer CTA-reglerna i CLAUDE.md.
*/

type Variant = "primary" | "secondary" | "inverse" | "outline-inverse" | "glas";
type Size = "lg" | "md" | "sm";

const BAS =
  "group/knapp inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-sands active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

const VARIANT: Record<Variant, string> = {
  primary: "knapp-primar bg-action text-white shadow-action hover:bg-action-hover",
  secondary:
    "bg-white text-ink border border-line-strong hover:border-ink",
  inverse: "bg-white text-ink hover:bg-cream",
  "outline-inverse":
    "border border-white/45 text-white hover:bg-white hover:text-ink",
  glas: "knapp-glas border border-white/30 bg-white/10 text-white backdrop-blur-md hover:border-white/55 hover:bg-white/[0.18]",
};

// Pilen sitter i en rund bricka som glider åt höger när man pekar på knappen.
const BRICKA: Record<Variant, string> = {
  primary: "bg-white text-action",
  secondary: "bg-ink text-white",
  inverse: "bg-action text-white",
  "outline-inverse": "bg-white text-ink",
  glas: "bg-white/15 text-white",
};

function Pil({ variant = "primary", size = "md" }: { variant?: Variant; size?: Size }) {
  if (size === "sm") return <ArrowRight size={15} aria-hidden="true" />;
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
        size === "lg" ? "h-10 w-10 -mr-5" : "h-8 w-8 -mr-4"
      } ${BRICKA[variant]}`}
    >
      <ArrowRight
        size={17}
        className="transition-transform duration-300 ease-sands group-hover/knapp:translate-x-8"
      />
      <ArrowRight
        size={17}
        className="absolute -translate-x-8 transition-transform duration-300 ease-sands group-hover/knapp:translate-x-0"
      />
    </span>
  );
}

const SIZE: Record<Size, string> = {
  lg: "h-14 px-7 gap-3.5 text-base",
  md: "h-12 px-6 text-base",
  sm: "h-10 px-4 text-sm",
};

export function knappKlass({
  variant = "primary",
  size = "md",
  full = false,
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  className?: string;
} = {}) {
  return `${BAS} ${VARIANT[variant]} ${SIZE[size]} ${full ? "w-full" : ""} ${className}`;
}

type Gemensamt = {
  variant?: Variant;
  size?: Size;
  /** Full bredd, t.ex. i formulär och i mobilens fasta rad. */
  full?: boolean;
  /** Pil efter texten. På som standard för länkar. */
  pil?: boolean;
  children: ReactNode;
  className?: string;
};

type LankProps = Gemensamt &
  Omit<ComponentProps<typeof Link>, "className" | "children">;

/** Knapp som leder någonstans. */
export function ButtonLink({
  variant,
  size,
  full,
  pil = true,
  children,
  className,
  ...rest
}: LankProps) {
  return (
    <Link className={knappKlass({ variant, size, full, className })} {...rest}>
      {children}
      {pil && <Pil variant={variant} size={size} />}
    </Link>
  );
}

type KnappProps = Gemensamt &
  Omit<ComponentProps<"button">, "className" | "children">;

/** Knapp som gör något på sidan (skicka, öppna, välja). */
export function Button({
  variant,
  size,
  full,
  pil = false,
  children,
  className,
  type = "button",
  ...rest
}: KnappProps) {
  return (
    <button
      type={type}
      className={knappKlass({ variant, size, full, className })}
      {...rest}
    >
      {children}
      {pil && <Pil variant={variant} size={size} />}
    </button>
  );
}

/** Textlänk med pil, för vägar vidare som inte är sidans huvudhandling. */
export function ArrowLink({
  children,
  ljus = false,
  className = "",
  ...rest
}: {
  children: ReactNode;
  /** På mörk yta. */
  ljus?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link
      className={`group/lank inline-flex items-center gap-1.5 py-2 text-base font-bold ${
        ljus ? "text-brand-on-inverse" : "text-link hover:text-action-hover"
      } ${className}`}
      {...rest}
    >
      <span className="underline-offset-4 group-hover/lank:underline">
        {children}
      </span>
      <ArrowRight
        size={16}
        aria-hidden="true"
        className="transition-transform duration-150 ease-sands group-hover/lank:translate-x-0.5"
      />
    </Link>
  );
}
