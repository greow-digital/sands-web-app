"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { telefonFel } from "@/lib/telefon";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function KontaktForm() {
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();
  const [sent, setSent] = useState(false);
  const startedRef = useRef(false);

  function fireFormStart() {
    if (startedRef.current) return;
    startedRef.current = true;
    if (typeof window === "undefined" || !("gtag" in window)) return;
    (
      window as unknown as {
        gtag: (e: string, n: string, p: object) => void;
      }
    ).gtag("event", "form_start", {
      event_category: "engagement",
      event_label: "leadform",
      form_id: "kontakt",
    });
  }

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "/kontakt" }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
      reset();
    } catch {
      alert("Något gick fel. Försök igen eller ring oss på 08-28 38 88.");
    }
  };

  // Glasfält på mörk yta, samma mått som LeadForm i mörkt läge.
  const falt = (fel: boolean) =>
    `w-full h-14 px-4 rounded-option text-[16px] text-white placeholder:text-white/45 outline-none border backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-150 ${
      fel
        ? "border-danger-inverse-line bg-danger-inverse-line/15"
        : "border-white/20 bg-white/10 hover:border-white/45 focus:border-white focus:bg-white/[0.16] focus:ring-2 focus:ring-white/25"
    }`;
  const etikett = "block text-[14px] leading-5 font-semibold text-white mb-1.5";
  const ruta = "rounded-panel border border-white/15 bg-white/[0.07] backdrop-blur-md";

  if (sent) {
    return (
      <div className={`${ruta} p-8 text-center text-white`}>
        <span
          aria-hidden="true"
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-action text-white"
        >
          <Check size={24} strokeWidth={3} />
        </span>
        <h3 className="type-h4 text-white mb-2">Tack! Vi återkommer snart.</h3>
        <p className="type-body-sm text-white/80">Normalt svarar vi inom 24 timmar.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={fireFormStart}
      className={`${ruta} p-6 sm:p-8 space-y-4`}
      noValidate
    >
      <h2 className="type-h3 text-white mb-5">Skicka ett meddelande</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="kontakt-namn" className={etikett}>
            Namn *
          </label>
          <input
            id="kontakt-namn"
            type="text"
            autoComplete="name"
            className={falt(Boolean(errors.name))}
            {...register("name", { required: true })}
          />
        </div>
        <div>
          <label htmlFor="kontakt-telefon" className={etikett}>
            Telefon *
          </label>
          <input
            id="kontakt-telefon"
            type="tel"
            autoComplete="tel"
            className={falt(Boolean(errors.phone))}
            {...register("phone", {
              required: true,
              validate: (v) => telefonFel(v) ?? true,
              // Samma beteende som LeadForm: kontroll när fältet lämnas
              // med ett värde, och om igen vid ändring när fel visas.
              onBlur: (e) => {
                if (e.target.value.trim()) trigger("phone");
              },
              onChange: () => {
                if (errors.phone) trigger("phone");
              },
            })}
          />
          {errors.phone?.message && (
            <p className="text-xs font-medium text-danger-inverse mt-1.5">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="kontakt-epost" className={etikett}>
          E-post
        </label>
        <input
          id="kontakt-epost"
          type="email"
          autoComplete="email"
          className={falt(false)}
          {...register("email")}
        />
      </div>

      <div>
        <label htmlFor="kontakt-meddelande" className={etikett}>
          Meddelande *
        </label>
        <textarea
          id="kontakt-meddelande"
          rows={5}
          placeholder="Beskriv ditt ärende..."
          className={`${falt(Boolean(errors.message))} h-auto py-3 resize-none`}
          {...register("message", { required: true })}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group/knapp w-full h-14 pl-8 pr-2.5 rounded-full bg-action text-white font-bold text-[17px] inline-flex items-center justify-between gap-4 shadow-action transition-[background-color,transform] duration-200 ease-sands hover:bg-action-hover active:scale-[0.99] disabled:opacity-70"
      >
        {isSubmitting ? "Skickar..." : "Skicka meddelande"}
        <span
          aria-hidden="true"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-action"
        >
          <ArrowRight size={17} className="transition-transform duration-300 ease-sands group-hover/knapp:translate-x-8" />
          <ArrowRight
            size={17}
            className="absolute -translate-x-8 transition-transform duration-300 ease-sands group-hover/knapp:translate-x-0"
          />
        </span>
      </button>
    </form>
  );
}

export default function KontaktPage() {
  return (
    <>
      <Header overHero />
      {/*
        /kontakt, omgjord dec 2026 (fas G). Samma uppgifter och samma
        formulär. Numret är störst, uppgifterna står som rader utan
        ikoner, formuläret är glasfält på den mörka ytan och kartan ligger
        i full bredd under.
      */}
      <main className="bg-white">
        <PageHero
          underMeny
          eyebrow="Kontakt"
          title="Kontakta"
          titleAccent="oss"
          description="Vi svarar normalt sett inom 24 timmar. Hellre ringa? Slå oss en signal direkt."
          breadcrumbs={[{ label: "Hem", href: "/" }, { label: "Kontakt" }]}
          backgroundImage="/images/hero-offert.jpg"
          aside={<KontaktForm />}
          under={
            <dl className="max-w-xl">
              <div className="pb-6">
                <dt className="type-eyebrow text-white/70 mb-2">Telefon</dt>
                <dd>
                  <a
                    href="tel:08283888"
                    className="text-[44px] sm:text-[56px] lg:text-[64px] leading-none font-extrabold tracking-[-0.04em] tabular-nums text-white transition-colors duration-200 hover:text-sand"
                  >
                    08-28 38 88
                  </a>
                </dd>
              </div>
              <div className="grid sm:grid-cols-[130px_1fr] gap-x-6 gap-y-1 py-5 border-t border-white/15">
                <dt className="type-eyebrow text-white/70 sm:pt-1.5">E-post</dt>
                <dd>
                  <a
                    href="mailto:info@sandsab.se"
                    className="type-h4 text-white underline-offset-4 hover:underline"
                  >
                    info@sandsab.se
                  </a>
                </dd>
              </div>
              <div className="grid sm:grid-cols-[130px_1fr] gap-x-6 gap-y-1 py-5 border-t border-white/15">
                <dt className="type-eyebrow text-white/70 sm:pt-1">Adress</dt>
                <dd className="type-body text-white/85">
                  Spjutvägen 5A<br />
                  175 61 Järfälla<br />
                  Org.nr: 559063-8135
                </dd>
              </div>
              <div className="grid sm:grid-cols-[130px_1fr] gap-x-6 gap-y-1 py-5 border-y border-white/15">
                <dt className="type-eyebrow text-white/70 sm:pt-1">Svarstid</dt>
                <dd className="type-body text-white/85">Normalt sett inom 24 timmar</dd>
              </div>
            </dl>
          }
        />

        {/* Karta */}
        <section className="py-[72px] lg:py-24 bg-cream">
          <div className="ram">
            <div className="fram rounded-panel overflow-hidden h-72 lg:h-[460px] border border-cream-strong bg-white">
              <iframe
                title="Karta till Sands Entreprenad, Spjutvägen 5A, Järfälla"
                src="https://maps.google.com/maps?q=Spjutv%C3%A4gen%205A%2C%20175%2061%20J%C3%A4rf%C3%A4lla&z=14&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
