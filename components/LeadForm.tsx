"use client";

import {
  useForm,
  type RegisterOptions,
  type UseFormRegisterReturn,
} from "react-hook-form";
import { useId, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { leadSourceFor } from "@/lib/lead-source";
import { telefonFel } from "@/lib/telefon";

type FormData = {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  address?: string;
};

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

// Google gtag stores click IDs as: _gcl_aw / _gcl_gb / _gcl_wb
// Format: "GCL.<timestamp>.<clickId>", we want the click ID part.
function parseGclCookie(name: string): string | undefined {
  const raw = getCookie(name);
  if (!raw) return undefined;
  const parts = raw.split(".");
  return parts.length >= 3 ? parts.slice(2).join(".") : undefined;
}

function getClickId(ourCookie: string, gtagCookie: string): string | undefined {
  return getCookie(ourCookie) || parseGclCookie(gtagCookie);
}

interface LeadFormProps {
  variant?: "hero" | "section";
  /** Identifierar formulärinstansen i GA4 (form_start/field/submit). */
  formId?: string;
  /** "minimal" = endast Namn + kontaktväg (för kalkylator-bron). */
  fields?: "full" | "minimal";
  /**
   * "phone-or-email" gör telefon frivilligt: användaren fyller i telefon
   * ELLER e-post och väljer själv hur vi hör av oss. Den som researchar
   * pris är sällan redo för ett säljsamtal, och krav på telefonnummer är
   * den dyraste friktionen i formuläret.
   */
  contact?: "phone" | "phone-or-email" | "phone-and-email";
  /**
   * Renderar formuläret utan egen kort-chrome (bakgrund, ram, skugga,
   * padding). Används när det ligger inuti ett annat kort, t.ex. sista
   * steget i Takräknaren.
   */
  flat?: boolean;
  /**
   * Fält, etiketter och knapp för mörk yta: glasfält med vit text och
   * pillknapp med pilbricka. Används i offertflödet på /offert.
   */
  mork?: boolean;
  /**
   * Lägre fält och knapp, där knappen ska synas utan skroll på 375×667:
   * frågeflödet på /lp och resultatsteget i offertflödet (/priser,
   * /taktest).
   */
  kompakt?: boolean;
  /**
   * Telefon och e-post på var sin rad under sm. Två kolumner på en
   * mobilskärm klipper exempeltexten i telefonfältet.
   */
  stapla?: boolean;
  /** Visar fritextfältet även i minimal-läge. */
  showMessage?: boolean;
  /** Extra data som följer med i leadens payload, t.ex. taktyp + yta. */
  extraPayload?: Record<string, string | undefined>;
  /** Override för submit-knappens text. */
  ctaText?: string;
  /**
   * Dölj formulärets egen rubrik (när omslaget redan har en). "mobile"
   * döljer den bara under lg, där heron annars trycker ner första fältet
   * under vikningen och sidans H1 redan säger vad formuläret gäller.
   */
  hideHeader?: boolean | "mobile";
  /** Liten bekräftelserad ovanför fälten, t.ex. "Gäller: betongpannor, ca 150 m²". */
  confirmation?: string;
  /** "Prisförslaget är kostnadsfritt och inte bindande." under knappen. */
  notBindingNote?: boolean;
  /** Körs efter lyckad submit, innan redirect (t.ex. för calc_bridge_submit). */
  onSubmitSuccess?: () => void;
  /** Med showMessage: fritexten ligger bakom en länk i stället för öppen. */
  meddelandeSomLank?: boolean;
  /** Innehåll direkt ovanför knappen, t.ex. betyg och ett kundcitat. */
  ovanforKnapp?: React.ReactNode;
  /**
   * Visar ett frivilligt adressfält (frågeflödet, när besökaren valt
   * takkontroll på plats). Adressen följer med i meddelandet till Sands,
   * eftersom arkets kolumner sätts av Apps Script.
   */
  adress?: boolean;
  /** Egen rubrik och etikett i huvudet, för sidor som inte handlar om tak. */
  rubrik?: string;
  etikett?: string;
  /** Egen exempeltext i fritextfältet. */
  meddelandeExempel?: string;
}

export default function LeadForm({
  variant = "hero",
  formId = "offert",
  fields = "full",
  contact = "phone",
  flat = false,
  mork = false,
  kompakt = false,
  showMessage = false,
  stapla = false,
  extraPayload,
  ctaText,
  hideHeader = false,
  confirmation,
  notBindingNote = false,
  onSubmitSuccess,
  meddelandeSomLank = false,
  ovanforKnapp,
  adress = false,
  rubrik = "Få prisförslag på ditt tak",
  etikett = "Kostnadsfri takkontroll",
  meddelandeExempel = "Kupor, läckage, eternit eller annat",
}: LeadFormProps) {
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  // LeadForm renderas flera gånger på samma sida (hero + sektion), så id:n
  // måste vara unika per instans. Utan det pekar två label htmlFor på samma
  // id och webbläsaren kopplar fel fält, vilket både bryter etiketten och
  // försvagar autofyllens gissning.
  const uid = useId();
  const fid = (namn: string) => `${uid}-${namn}`;

  const valfriKontakt = contact === "phone-or-email";
  // "phone-and-email": båda krävs (annonslandningssidan, beslut 27 okt 2026).
  const bådaKrav = contact === "phone-and-email";
  const visaEpostFalt = valfriKontakt || bådaKrav;
  const [visaMeddelande, setVisaMeddelande] = useState(!meddelandeSomLank);

  // Minst en kontaktväg måste vara ifylld, men användaren väljer vilken.
  function harKontaktvag() {
    const { phone, email } = getValues();
    return Boolean(phone?.trim() || email?.trim());
  }

  const KONTAKT_KRAV = "Fyll i telefon eller e-post, du väljer själv";

  const telefonFormat = (v?: string) => telefonFel(v) ?? true;

  // Numret kontrolleras redan när fältet lämnas, inte först vid submit, så
  // att ett nummer med en siffra för lite syns medan användaren är kvar i
  // formuläret. Tomt fält lämnas i fred tills submit, annars får den som
  // hoppar förbi telefon för att fylla i e-post ett fel i onödan. När ett
  // fel väl visas kontrolleras fältet om vid varje ändring, så att
  // meddelandet försvinner så fort numret är rätt.
  const telefonLive = {
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
      if (e.target.value.trim()) trigger("phone");
    },
  };

  const telefonRegler: RegisterOptions<FormData, "phone"> = valfriKontakt
    ? {
        validate: {
          kontakt: () => harKontaktvag() || KONTAKT_KRAV,
          format: telefonFormat,
        },
      }
    : {
        required: "Ange telefonnummer",
        validate: { format: telefonFormat },
      };

  const [submitted, setSubmitted] = useState(false);

  // "Boka kostnadsfri takkontroll" bryts på två rader i den kompakta
  // knappen på 375 px. Långa knapptexter får därför lite mindre text och
  // mindre luft till vänster.
  const langKnapp = kompakt && (ctaText?.length ?? 0) > 22;

  // Field-by-field tracking: fire form_field_complete för varje fält
  // när det förlorar fokus med ett ifyllt värde. completedFields-ref
  // ser till att samma fält bara räknas en gång per session: om
  // användaren redigerar och blurrar igen registreras det inte två
  // gånger. Identifierar var användare droppar av i formuläret.
  const completedFields = useRef(new Set<string>());

  // form_start: fyras en gång när användaren först interagerar med
  // formuläret (fokuserar valfritt fält). Markerar toppen av
  // formulär-funneln i GA4, så drop-off mellan start och submit kan mätas.
  const formStarted = useRef(false);

  function fireEvent(name: string, params: object) {
    if (typeof window === "undefined" || !("gtag" in window)) return;
    const w = window as unknown as {
      gtag: (event: string, name: string, params: object) => void;
    };
    w.gtag("event", name, {
      event_category: "engagement",
      event_label: "leadform",
      form_id: formId,
      form_variant: variant,
      ...params,
    });
  }

  function fireFormStart() {
    if (formStarted.current) return;
    formStarted.current = true;
    fireEvent("form_start", {});
  }

  function fireFieldComplete(fieldName: string) {
    if (completedFields.current.has(fieldName)) return;
    completedFields.current.add(fieldName);
    fireEvent("form_field_complete", { field_name: fieldName });
  }

  function trackField(
    fieldName: string,
    reg: UseFormRegisterReturn
  ): UseFormRegisterReturn {
    const originalOnBlur = reg.onBlur;
    return {
      ...reg,
      onBlur: async (e) => {
        const result = await originalOnBlur(e);
        const target = e.target as HTMLInputElement | HTMLTextAreaElement;
        if (target.value?.trim()) fireFieldComplete(fieldName);
        return result;
      },
    };
  }

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...extraPayload,
          // Ett meddelande från omslaget (t.ex. frågeflödets svar) och det
          // kunden själv skrivit slås ihop. Annars skrev det ena över det andra.
          message:
            [
              extraPayload?.message,
              data.address?.trim() ? `Adress: ${data.address.trim()}` : "",
              data.message?.trim(),
            ]
              .filter(Boolean)
              .join("\n\n") || undefined,
          formId,
          leadSource: leadSourceFor(formId),
          source:
            typeof window !== "undefined"
              ? window.location.pathname
              : "sandsab.se",
          gclid: getClickId("gclid", "_gcl_aw"),
          gbraid: getClickId("gbraid", "_gcl_gb"),
          wbraid: getClickId("wbraid", "_gcl_wb"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");

      setSubmitted(true);
      reset();
      onSubmitSuccess?.();

      // Generera unikt transaction_id för konverteringen och spara i
      // sessionStorage. /tack-sidan läser samma id, så refresh på /tack
      // räknas som SAMMA konvertering (Google deduplicerar på matching
      // transaction_id). Ny formulär-submit ger nytt id automatiskt
      // eftersom sessionStorage skrivs över här.
      if (typeof window !== "undefined") {
        const txn = `lead_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`;
        try {
          sessionStorage.setItem("sands_lead_txn", txn);
          // Source-tracking: /tack laser denna och skickar med pa
          // form_submit + generate_lead - sa vi kan i GA4 se vilken
          // yta som driver konverteringar (hero vs offert-sida).
          sessionStorage.setItem("sands_lead_source", window.location.pathname);
          sessionStorage.setItem("sands_lead_variant", variant);
          sessionStorage.setItem("sands_lead_formid", formId);
          // Kanal-dimension, läses av /tack och skickas som lead_source till GA4.
          sessionStorage.setItem("sands_lead_leadsource", leadSourceFor(formId));
          // Suppression: visa inte inaktivitets-popupen för någon som
          // redan skickat ett formulär (30 dagar).
          document.cookie =
            "sands_submitted=1; max-age=2592000; path=/; samesite=lax";
        } catch {
          // sessionStorage kan vara blockerat (privat läge etc).
          // /tack faller då tillbaka på client-side-genererat id.
        }
      }
      window.location.href = "/tack";
    } catch {
      alert(
        "Något gick fel. Försök igen eller ring oss direkt på 08-28 38 88."
      );
    }
  };

  if (submitted) {
    return (
      <div
        className={`rounded-panel p-8 text-center ${
          mork
            ? "border border-white/15 bg-white/[0.07] backdrop-blur-md text-white"
            : "bg-white shadow-float border border-cream-strong"
        }`}
      >
        <span
          aria-hidden="true"
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-action text-white"
        >
          <Check size={24} strokeWidth={3} />
        </span>
        <h3 className={`type-h4 mb-2 ${mork ? "text-white" : "text-ink"}`}>
          Tack! Vi återkommer inom 24h.
        </h3>
        <p className={`type-body-sm ${mork ? "text-white/80" : "text-muted"}`}>
          Du kan även nå oss direkt på{" "}
          <a href="tel:08283888" className={`font-semibold ${mork ? "text-brand-on-inverse" : "text-link"}`}>
            08-28 38 88
          </a>
        </p>
      </div>
    );
  }

  const inputCls = (hasError: boolean) =>
    mork
      ? `w-full ${kompakt ? "h-12" : "h-14"} px-4 rounded-option text-[16px] text-white placeholder:text-white/45 outline-none border backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-150 ${
          hasError
            ? "border-danger-inverse-line bg-danger-inverse-line/15"
            : "border-white/20 bg-white/10 hover:border-white/45 focus:border-white focus:bg-white/[0.16] focus:ring-2 focus:ring-white/25"
        }`
      : `w-full ${kompakt ? "h-12 rounded-field text-[15px]" : "h-14 rounded-option text-[16px]"} px-4 text-ink placeholder:text-subtle outline-none border transition-[border-color,box-shadow,background-color] duration-150 ${
          hasError
            ? "border-danger bg-danger-soft"
            : "border-line-strong bg-white hover:border-control focus:border-action focus:ring-2 focus:ring-blue-200"
        }`;
  const textCls = mork
    ? "w-full px-4 py-3 rounded-option text-[16px] text-white placeholder:text-white/45 outline-none border border-white/20 bg-white/10 backdrop-blur-md hover:border-white/45 focus:border-white focus:bg-white/[0.16] focus:ring-2 focus:ring-white/25 transition-[border-color,box-shadow,background-color] duration-150 resize-none"
    : "w-full px-4 py-3.5 rounded-option text-[16px] text-ink placeholder:text-subtle outline-none border border-line-strong bg-white hover:border-control focus:border-action focus:ring-2 focus:ring-blue-200 transition-[border-color,box-shadow] duration-150 resize-none";
  const labelCls = kompakt
    ? "block text-[13px] leading-4 font-semibold mb-1"
    : "block text-[14px] leading-5 font-semibold mb-1.5";
  const labelStyle = {
    color: mork ? "#fff" : "var(--color-ink)",
  };
  const felCls = mork ? "text-xs font-medium text-danger-inverse mt-1.5" : "text-xs font-medium text-danger mt-1";
  const valfrittCls = mork ? "text-white/55 font-normal" : "text-subtle font-normal";

  return (
    <div
      className={
        flat
          ? ""
          : `rounded-panel ${
              mork
                ? "border border-white/15 bg-navy-deep/55 backdrop-blur-xl"
                : "bg-white shadow-float border border-cream-strong"
            } ${variant === "hero" ? "p-7 lg:p-9" : "p-6 sm:p-8 lg:p-10"}`
      }
    >
      {hideHeader !== true && (
        <div className={hideHeader === "mobile" ? "hidden lg:block mb-6" : "mb-6"}>
          <p className={`type-eyebrow flex items-center gap-2.5 mb-3 ${mork ? "text-white/80" : "text-muted"}`}>
            <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
            {etikett}
          </p>
          <h2 className={`type-h3 ${mork ? "text-white" : "text-ink"}`}>
            {rubrik}
          </h2>
        </div>
      )}

      {confirmation && (
        <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${mork ? "bg-white/10 text-white/85" : "bg-cream text-muted"}`}>
          {confirmation}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        onFocus={fireFormStart}
        className="space-y-4"
        noValidate
      >
        {/* Namn */}
        <div>
          <label htmlFor={fid("name")} className={labelCls} style={labelStyle}>
            Namn *
          </label>
          <input
            id={fid("name")}
            type="text"
            autoComplete="name"
            placeholder="Ditt namn"
            className={inputCls(Boolean(errors.name))}
            {...trackField(
              "name",
              register("name", { required: "Ange ditt namn" })
            )}
          />
          {errors.name && (
            <p className={felCls}>{errors.name.message}</p>
          )}
        </div>

        {fields === "minimal" ? (
          <div
            className={
              visaEpostFalt
                ? stapla
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
                  : "grid grid-cols-2 gap-3"
                : ""
            }
          >
            <div className="min-w-0">
              <label
                htmlFor={fid("phone")}
                className={labelCls}
                style={labelStyle}
              >
                Telefon {valfriKontakt ? "" : "*"}
              </label>
              <input
                id={fid("phone")}
                type="tel"
                autoComplete="tel"
                placeholder="070-000 00 00"
                className={inputCls(Boolean(errors.phone))}
                {...trackField(
                  "phone",
                  register("phone", {
                    ...telefonRegler,
                    ...telefonLive,
                    onChange: () => {
                      if (errors.phone) trigger("phone");
                      if (valfriKontakt && errors.email) trigger("email");
                    },
                  })
                )}
              />
              {errors.phone && (
                <p className={felCls}>
                  {errors.phone.message}
                </p>
              )}
            </div>
            {visaEpostFalt && (
              <div className="min-w-0">
                <label
                  htmlFor={fid("email")}
                  className={labelCls}
                  style={labelStyle}
                >
                  E-post{bådaKrav ? " *" : ""}
                </label>
                <input
                  id={fid("email")}
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="din@epost.se"
                  className={inputCls(Boolean(errors.email))}
                  {...trackField(
                    "email",
                    register("email", {
                      ...(bådaKrav && { required: "Ange din e-post" }),
                      validate: {
                        kontakt: () => bådaKrav || harKontaktvag() || KONTAKT_KRAV,
                        format: (v?: string) =>
                          !v?.trim() ||
                          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
                          "Ogiltig e-post",
                      },
                      onChange: () => {
                        if (errors.phone) trigger("phone");
                      },
                    })
                  )}
                />
                {/* Kravet på minst en kontaktväg visas bara en gång, under
                    telefonfältet, annars står samma mening två gånger. */}
                {errors.email && errors.email.type !== "kontakt" && (
                  <p className={felCls}>
                    {errors.email.message}
                  </p>
                )}
              </div>
            )}
            {/* Ingen hjälptext under fälten. Att telefon och e-post saknar
                asterisk säger redan att de är valfria, och den som lämnar
                båda tomma får kravet som felmeddelande precis när det
                behövs. */}
          </div>
        ) : (
          <>
            {/* Telefon + E-post */}
            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0">
                <label
                  htmlFor={fid("phone")}
                  className={labelCls}
                  style={labelStyle}
                >
                  Telefon *
                </label>
                <input
                  id={fid("phone")}
                  type="tel"
                  autoComplete="tel"
                  placeholder="070-000 00 00"
                  className={inputCls(Boolean(errors.phone))}
                  {...trackField(
                    "phone",
                    register("phone", {
                      required: "Ange telefonnummer",
                      validate: { format: telefonFormat },
                      ...telefonLive,
                      onChange: () => {
                        if (errors.phone) trigger("phone");
                      },
                    })
                  )}
                />
                {errors.phone && (
                  <p className={felCls}>
                    {errors.phone.message}
                  </p>
                )}
              </div>
              <div className="min-w-0">
                <label
                  htmlFor={fid("email")}
                  className={labelCls}
                  style={labelStyle}
                >
                  E-post{" "}
                  <span className={valfrittCls}>(valfritt)</span>
                </label>
                <input
                  id={fid("email")}
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="din@epost.se"
                  className={inputCls(Boolean(errors.email))}
                  {...trackField(
                    "email",
                    register("email", {
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Ogiltig e-post",
                      },
                    })
                  )}
                />
                {errors.email && (
                  <p className={felCls}>
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Detaljer (valfritt) */}
            <div>
              <label
                htmlFor={fid("message")}
                className={labelCls}
                style={labelStyle}
              >
                Detaljer{" "}
                <span className={valfrittCls}>(valfritt)</span>
              </label>
              <textarea
                id={fid("message")}
                rows={2}
                placeholder="Ange taktyp, kvm eller annat"
                className={textCls}
                {...trackField("message", register("message"))}
              />
            </div>
          </>
        )}

        {adress && (
          <div>
            <label htmlFor={fid("address")} className={labelCls} style={labelStyle}>
              Adress för takkontrollen{" "}
              <span className={valfrittCls}>(valfritt)</span>
            </label>
            <input
              id={fid("address")}
              type="text"
              autoComplete="street-address"
              placeholder="Gatuadress och ort"
              className={inputCls(false)}
              {...trackField("address", register("address"))}
            />
          </div>
        )}

        {fields === "minimal" && showMessage && visaMeddelande && (
          <div>
            <label
              htmlFor={fid("message")}
              className={labelCls}
              style={labelStyle}
            >
              Något vi bör veta{" "}
              <span className={valfrittCls}>(valfritt)</span>
            </label>
            <textarea
              id={fid("message")}
              rows={2}
              placeholder={meddelandeExempel}
              className={textCls}
              {...trackField("message", register("message"))}
            />
          </div>
        )}

        {/* Länken direkt under sista fältet, ovanför knappen (beslut 2 nov
            2026), tätt under fältet den hör till. Fältet öppnas på samma
            plats när man trycker. */}
        {showMessage && !visaMeddelande && (
          <button
            type="button"
            className={`block -mt-3 font-bold hover:underline underline-offset-4 ${mork ? "text-[13px] text-brand-on-inverse" : "text-xs text-link"}`}
            onClick={() => {
              setVisaMeddelande(true);
              setTimeout(() => document.getElementById(fid("message"))?.focus(), 0);
            }}
          >
            + Lägg till ett meddelande (valfritt)
          </button>
        )}

        {ovanforKnapp}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={
            mork
              ? `group/knapp knapp-primar w-full ${kompakt ? "h-12 pr-1.5 justify-between" : "sm:w-auto h-14 pr-2.5 justify-center"} ${langKnapp ? "pl-6 text-[16px] whitespace-nowrap" : "pl-8 text-[17px]"} rounded-full bg-action text-white font-bold inline-flex items-center gap-4 shadow-action transition-[background-color,transform] duration-200 ease-sands hover:bg-action-hover active:scale-[0.99] disabled:opacity-70`
              : `group/knapp knapp-primar w-full ${kompakt ? "h-12 pr-1.5 text-base" : "h-14 pr-2.5 text-[17px]"} pl-8 rounded-full bg-action text-white font-bold inline-flex items-center justify-between gap-4 shadow-action transition-[background-color,transform] duration-200 ease-sands hover:bg-action-hover active:scale-[0.99] disabled:opacity-70`
          }
        >
          {isSubmitting
            ? "Skickar..."
            : ctaText || "Få prisförslag"}
          {/* Samma pilbricka som sajtens övriga huvudknappar. */}
          <span
            aria-hidden="true"
            className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-action ${kompakt ? "h-9 w-9" : "h-10 w-10"}`}
          >
            <ArrowRight size={17} className="transition-transform duration-300 ease-sands group-hover/knapp:translate-x-8" />
            <ArrowRight
              size={17}
              className="absolute -translate-x-8 transition-transform duration-300 ease-sands group-hover/knapp:translate-x-0"
            />
          </span>
        </button>

        {notBindingNote && (
          <p className={`type-caption text-center ${mork ? "text-white/60" : "text-subtle"}`}>
            Prisförslaget är kostnadsfritt och inte bindande.
          </p>
        )}

        {/* Ingen GDPR-rad och ingen "Eller ring oss" under formulären.
            Integritetspolicyn nås från footern på varje sida, och
            telefonnumret står i headern. Två rader smått under varje
            knapp gjorde formulären plottriga utan att tillföra något. */}
      </form>
    </div>
  );
}
