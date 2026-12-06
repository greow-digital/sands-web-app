import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";
import { company, nap, telefon } from "../lib/company";

/**
 * Bekräftelsemejl till kunden efter inskickat formulär.
 *
 * Internmejlet till Sands ligger kvar i Apps Script, som skickar det när
 * raden läggs till i kalkylbladet. Lägg inte till ett internmejl här,
 * då får Sands dubbla notiser på varje lead.
 *
 * Mejlklienter kan inte CSS-variabler, externa stylesheets eller SVG.
 * Därför är allt inline, färgerna är hårdkodade kopior av globals.css,
 * och loggan är JPG. Ändras varumärkesfärgerna måste de ändras här också.
 */
export interface LeadConfirmationProps {
  name: string;
  email?: string;
  phone?: string;
  /** Taktyp, när formuläret frågat efter den. */
  roofType?: string;
  /** Ort eller område. */
  area?: string;
  message?: string;
}

const brand = {
  namn: "Sands Entreprenad",
  siteUrl: "https://www.sandsab.se",
  /**
   * Måste vara en publik absolut URL. SVG renderas inte i Outlook/Gmail,
   * så den vita loggan finns som PNG (360×47, visas i halv storlek).
   */
  logoUrl: "https://www.sandsab.se/images/logo-sandsentreprenad-vit.png",
  // Kopior av tokens i globals.css (navy-deep, navy, cream, sand, action).
  navyDeep: "#06122a",
  navy: "#0a1b3b",
  cream: "#faf7f1",
  creamStrong: "#f0eadf",
  sand: "#8a6227",
  sandLjus: "#e0bf85",
  action: "#1d5fd9",
  ink: "#060607",
  body: "#333a45",
  muted: "#667085",
};

const font =
  "Manrope, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

const s = {
  body: {
    backgroundColor: brand.cream,
    margin: 0,
    padding: "24px 12px",
    fontFamily: font,
  },
  container: {
    backgroundColor: "#FFFFFF",
    maxWidth: "600px",
    margin: "0 auto",
    borderRadius: "20px",
    overflow: "hidden" as const,
    border: `1px solid ${brand.creamStrong}`,
  },
  // Mörkt huvud som sajtens hero: vit logga, sandfärgad etikettlinje och
  // rubrik med ett ord i sand. bgcolor sätts också som attribut, för
  // Outlook.
  hero: { backgroundColor: brand.navyDeep, padding: "28px 36px 40px" },
  linje: {
    width: "32px",
    height: "2px",
    lineHeight: "2px",
    fontSize: "1px",
    backgroundColor: brand.sandLjus,
    margin: "36px 0 18px",
  },
  h1: {
    color: "#FFFFFF",
    fontSize: "34px",
    lineHeight: "38px",
    fontWeight: 800,
    margin: "0 0 16px",
    letterSpacing: "-1px",
  },
  intro: {
    color: "#d5dae3",
    fontSize: "16px",
    lineHeight: "26px",
    margin: 0,
  },
  content: { padding: "36px 36px 36px" },
  h2: {
    color: brand.ink,
    fontSize: "20px",
    lineHeight: "26px",
    fontWeight: 800,
    letterSpacing: "-0.4px",
    margin: "0 0 20px",
  },
  p: {
    color: brand.body,
    fontSize: "16px",
    lineHeight: "26px",
    margin: "0 0 20px",
  },
  steg: { borderTop: `1px solid ${brand.creamStrong}` },
  stepNum: {
    color: brand.sand,
    fontSize: "26px",
    lineHeight: "30px",
    fontWeight: 800,
    letterSpacing: "-1px",
    margin: "18px 0 0",
  },
  stepTitle: {
    color: brand.ink,
    fontSize: "16px",
    lineHeight: "22px",
    fontWeight: 700,
    margin: "22px 0 4px",
  },
  stepText: {
    color: brand.body,
    fontSize: "14px",
    lineHeight: "22px",
    margin: "0 0 20px",
  },
  callout: {
    backgroundColor: brand.navy,
    borderRadius: "16px",
    padding: "24px 26px 26px",
    margin: "12px 0 30px",
  },
  calloutTitle: {
    color: "#FFFFFF",
    fontSize: "17px",
    lineHeight: "24px",
    fontWeight: 700,
    margin: "0 0 6px",
  },
  calloutText: {
    color: "#d5dae3",
    fontSize: "14px",
    lineHeight: "22px",
    margin: "0 0 10px",
  },
  calloutLink: { color: "#FFFFFF", fontWeight: 700, textDecoration: "underline" },
  footer: {
    padding: "24px 36px 30px",
    backgroundColor: brand.cream,
    borderTop: `1px solid ${brand.creamStrong}`,
  },
  small: {
    color: brand.muted,
    fontSize: "12px",
    lineHeight: "19px",
    margin: "0 0 3px",
  },
  link: { color: brand.action, textDecoration: "underline" },
  signatur: {
    color: brand.body,
    fontSize: "14px",
    lineHeight: "22px",
    margin: "0 0 2px",
  },
};

/**
 * Texten är Samuels (Sands), 30 okt 2026. Mejlet skickas i företagets namn
 * och inte i en persons, så det står i vi-form och signeras av bolaget.
 * Löftena (samma vardag, sms eller mejl om vi inte når dig, prisförslag
 * inom 72 timmar efter besöket) är Sands egna. Ändra dem inte utan att
 * Sands bekräftat det.
 */
const INTRO = `Vi har tagit emot din förfrågan och tackar för ditt intresse för ${company.namn}. Vi återkommer till dig så snart som möjligt.`;

const STEG = [
  {
    titel: "Vi kontaktar dig",
    text: "Vi kontaktar dig i första hand via telefon, vanligtvis samma vardag, för att få en bättre bild av ditt tak och boka in en tid för takkontroll. Om vi inte når dig per telefon följer vi upp med sms eller mejl.",
  },
  {
    titel: "Kostnadsfri takkontroll",
    text: "Vi besöker din fastighet och genomför en noggrann kontroll av takets skick. Därefter går vi tillsammans igenom vår bedömning och eventuella behov av åtgärder. Besöket är helt kostnadsfritt och utan förpliktelser.",
  },
  {
    titel: "Fast prisförslag inom 72 timmar",
    text: "Inom 72 timmar efter besöket får du en tydlig offert med fast pris, specificerade åtgärder och eventuellt ROT-avdrag inräknat.",
  },
];

// Uppgifterna från formuläret skickas fortfarande med från /api/lead, men
// visas inte i Samuels version av mejlet.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function LeadConfirmation(_props: LeadConfirmationProps) {
  return (
    <Html lang="sv">
      <Head />
      <Preview>
        Vi har tagit emot din förfrågan och återkommer så snart som möjligt.
      </Preview>
      <Body style={s.body}>
        <Container style={s.container}>
          <Section style={s.hero} bgcolor={brand.navyDeep}>
            <Img
              src={brand.logoUrl}
              width={180}
              height={24}
              alt={brand.namn}
              style={{ display: "block", border: 0 }}
            />
            <div style={s.linje}>&nbsp;</div>
            <Heading style={s.h1}>
              Tack för din <span style={{ color: brand.sandLjus }}>förfrågan!</span>
            </Heading>
            <Text style={s.intro}>{INTRO}</Text>
          </Section>

          <Section style={s.content}>
            <Text style={s.h2}>Så här går processen till</Text>

            {STEG.map((steg, i) => (
              <Row key={steg.titel} style={s.steg}>
                <Column width={56} valign="top">
                  <Text style={s.stepNum}>{String(i + 1).padStart(2, "0")}</Text>
                </Column>
                <Column valign="top">
                  <Text style={s.stepTitle}>{steg.titel}</Text>
                  <Text style={s.stepText}>{steg.text}</Text>
                </Column>
              </Row>
            ))}

            <Section style={s.callout} bgcolor={brand.navy}>
              <Text style={s.calloutTitle}>Har du inte hört från oss?</Text>
              <Text style={s.calloutText}>
                Vi försöker alltid nå dig via telefon i första hand och följer
                upp med sms eller mejl om vi inte får svar.
              </Text>
              <Text style={{ ...s.calloutText, margin: 0 }}>
                Du är även välkommen att kontakta oss direkt på{" "}
                <Link href={telefon.href} style={s.calloutLink}>
                  {telefon.display}
                </Link>{" "}
                om du har frågor eller önskar komma i kontakt med oss.
              </Text>
            </Section>

            <Text style={s.p}>
              Vi ser fram emot att hjälpa dig med ditt takprojekt.
            </Text>

            <Text style={{ ...s.signatur, margin: "0 0 10px" }}>
              Med vänliga hälsningar,
            </Text>
            <Text style={{ ...s.signatur, color: brand.ink, fontWeight: 700 }}>
              {company.namn}
            </Text>
            <Text style={s.signatur}>
              Telefon:{" "}
              <Link href={telefon.href} style={s.link}>
                {telefon.display}
              </Link>
            </Text>
          </Section>

          <Section style={s.footer}>
            <Text style={{ ...s.small, color: brand.ink, fontWeight: 700, fontSize: "13px" }}>
              {company.namn}
            </Text>
            <Text style={s.small}>
              {nap.gata}, {nap.postnr} {nap.ort}
            </Text>
            <Text style={s.small}>
              {telefon.display} · {nap.email}
            </Text>
            <Text style={s.small}>Org.nr {company.orgNr}</Text>
            <Text style={{ ...s.small, margin: "14px 0 0" }}>
              Du får det här mejlet för att du skickat in en förfrågan på{" "}
              <Link href={brand.siteUrl} style={s.link}>
                sandsab.se
              </Link>
              .
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

LeadConfirmation.PreviewProps = {
  name: "Anna Lindqvist",
  email: "anna.lindqvist@example.se",
  phone: "070-123 45 67",
  area: "Bromma",
  roofType: "Betongpannor",
  message: "Har ett tegeltak från 80-talet som läcker vid skorstenen.",
} as LeadConfirmationProps;
