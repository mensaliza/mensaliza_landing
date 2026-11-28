"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";

import type { PanelMonth } from "@/components/landing/whatsapp-demo/panel-card";
import { registerEventProperties, unregisterEventProperty } from "@/lib/analytics";
import type { BillingInterval, LandingAudience } from "@/lib/landing-analytics";
import { getWhatsAppHref, type SignupCampaignRef } from "@/lib/site-urls";

/**
 * A campaign page (e.g. /professores-de-tenis) reuses the home sections as they are.
 * What changes is set once here: every event on the page gets `audience`, and every
 * sign-up button carries the campaign's `ref` and preselected plan.
 */
export type LandingCampaign = {
  audience: LandingAudience;
  signupRef: SignupCampaignRef;
  plan?: string;
  billingInterval?: BillingInterval;
  /** What the page calls the people being charged, e.g. "aluno". The home says "assinante". */
  subscriberWord?: { one: string; many: string };
  /** Monthly fee used in every demo, in reais, so the hero and the panel tell the same story. */
  exampleFee?: number;
  /** The panel's month card, in the hero and in the features. */
  exampleMonth?: PanelMonth;
  /** Prefilled WhatsApp message, so support knows where the visitor came from. */
  whatsAppMessage?: string;
};

const HOME_SUBSCRIBER_WORD = { one: "assinante", many: "assinantes" };
const HOME_EXAMPLE_FEE = 150;

const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

const LandingCampaignContext = createContext<LandingCampaign | null>(null);

export function useLandingCampaign() {
  return useContext(LandingCampaignContext);
}

/** "assinante(s)" on the home, the campaign's word elsewhere; `One`/`Many` start uppercase. */
export function useSubscriberWord() {
  const word = useContext(LandingCampaignContext)?.subscriberWord ?? HOME_SUBSCRIBER_WORD;
  return { ...word, One: capitalize(word.one), Many: capitalize(word.many) };
}

/** The demos' monthly fee, in reais. */
export function useExampleFee() {
  return useContext(LandingCampaignContext)?.exampleFee ?? HOME_EXAMPLE_FEE;
}

export function useExampleMonth() {
  return useContext(LandingCampaignContext)?.exampleMonth;
}

/** WhatsApp support link with the campaign's message, or the site's default one. */
export function useWhatsAppHref() {
  return getWhatsAppHref(useContext(LandingCampaignContext)?.whatsAppMessage);
}

export function formatReais(value: number, { cents = true } = {}) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(value);
}

export function LandingCampaignProvider({
  campaign,
  children,
}: {
  campaign: LandingCampaign;
  children: ReactNode;
}) {
  useEffect(() => {
    registerEventProperties({ audience: campaign.audience });
    // Leaving the page (client navigation to the home) must not keep tagging events.
    return () => unregisterEventProperty("audience");
  }, [campaign.audience]);

  return (
    <LandingCampaignContext.Provider value={campaign}>{children}</LandingCampaignContext.Provider>
  );
}
