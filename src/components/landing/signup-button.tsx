"use client";

import { ArrowRightIcon } from "lucide-react";
import { useSyncExternalStore, type MouseEvent, type SyntheticEvent } from "react";

import { useLandingCampaign } from "@/components/landing/landing-campaign";
import { Button } from "@/components/ui/button";
import { withAttribution } from "@/lib/attribution";
import { SIGNUP_CTA_LABEL } from "@/lib/landing-content";
import {
  trackLandingCta,
  type BillingInterval,
  type LandingCtaLocation,
} from "@/lib/landing-analytics";
import { getSignupLinkProps } from "@/lib/site-urls";
import { cn } from "cn";

type SignupButtonProps = {
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "outline" | "secondary" | "ghost";
  showIcon?: boolean;
  label?: string;
  location: LandingCtaLocation;
  plan?: string;
  billingInterval?: BillingInterval;
};

/** The visit's UTMs don't change while the page is open, so there is nothing to subscribe to. */
const noSubscription = () => () => {};

/** Every "start" button on the site: same tab, carrying the visit's UTMs to the app. */
export function SignupButton({
  className,
  size = "lg",
  variant = "default",
  showIcon = true,
  label = SIGNUP_CTA_LABEL,
  location,
  plan: planProp,
  billingInterval: intervalProp,
}: SignupButtonProps) {
  // Campaign pages preselect a plan and tag the sign-up with their `ref`.
  const campaign = useLandingCampaign();
  const plan = planProp ?? campaign?.plan;
  const billingInterval = intervalProp ?? campaign?.billingInterval;
  const signupLink = getSignupLinkProps({
    plan,
    interval: billingInterval,
    ref: campaign?.signupRef,
  });

  // The UTMs live in the browser: the server renders the bare link and hydration adds the visit's
  // UTMs, so the link people see, hover, copy or open already carries them.
  const href = useSyncExternalStore(
    noSubscription,
    () => withAttribution(signupLink.href),
    () => signupLink.href
  );

  /** Safety net for a click before the effect ran (e.g. a very fast tap on a slow phone). */
  function attachAttribution(event: SyntheticEvent<HTMLAnchorElement>) {
    event.currentTarget.href = withAttribution(signupLink.href);
  }

  function track() {
    trackLandingCta({
      cta: "signup",
      location,
      plan,
      billing_interval: billingInterval,
    });
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    attachAttribution(event);
    track();
  }

  function handleAuxClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 1) return;
    attachAttribution(event);
    track();
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("min-h-11", className)}
      nativeButton={false}
      render={
        <a
          href={href}
          onPointerDown={attachAttribution}
          onFocus={attachAttribution}
          onClick={handleClick}
          onAuxClick={handleAuxClick}
        />
      }
    >
      {label}
      {showIcon ? <ArrowRightIcon data-icon="inline-end" /> : null}
    </Button>
  );
}
