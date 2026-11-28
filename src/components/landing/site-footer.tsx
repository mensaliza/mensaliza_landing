"use client";

import { useWhatsAppHref } from "@/components/landing/landing-campaign";

import Link from "next/link";

import type { HeaderNavLink } from "@/components/landing/site-header";
import { SignupButton } from "@/components/landing/signup-button";
import { trackWhatsAppClick } from "@/components/landing/whatsapp-floating-button";
import { Logo } from "@/components/logo";
import { navLinks } from "@/lib/landing-content";
import { trackLandingCta, trackLandingNavClicked } from "@/lib/landing-analytics";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  SUPPORT_WHATSAPP_DISPLAY,
  getLoginLinkProps,
} from "@/lib/site-urls";

const footerLinkClassName =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const supportLinkClassName =
  "inline-flex min-h-11 items-center text-sm font-medium text-foreground underline-offset-4 transition-colors duration-150 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type SiteFooterProps = {
  /** Campaign pages list their own sections. Defaults to the home's. */
  links?: readonly HeaderNavLink[];
  /** Line under the logo. */
  tagline?: string;
};

export function SiteFooter({
  links = navLinks,
  tagline = "Cobrança de mensalidade no WhatsApp. O Pix cai direto na sua conta.",
}: SiteFooterProps = {}) {
  const loginLink = getLoginLinkProps();
  const whatsAppHref = useWhatsAppHref();

  return (
    <footer className="border-t border-border bg-background px-4 py-12 text-foreground sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <Link
              href="/"
              className="w-fit rounded-sm text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              aria-label="Mensaliza — início"
            >
              <Logo size="md" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              {tagline}
            </p>
            <div className="flex flex-col gap-2">
              <p className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
                Siga-nos
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram do Mensaliza: ${INSTAGRAM_HANDLE}`}
                className="inline-flex size-11 bg-primary/10 text-primary items-center justify-center self-start rounded-lg transition-colors duration-150 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <InstagramGlyph />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">Navegação</p>
            <nav aria-label="Links do rodapé" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={footerLinkClassName}
                  onClick={() =>
                    trackLandingNavClicked({
                      target_section: link.href.includes("#")
                        ? link.href.slice(link.href.indexOf("#") + 1)
                        : link.href.replace(/^\//, ""),
                      source: "footer",
                    })
                  }
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
              Plataforma
            </p>
            <nav aria-label="Links da plataforma" className="flex flex-col">
              <a
                {...loginLink}
                className={footerLinkClassName}
                onClick={() =>
                  trackLandingCta({
                    cta: "login",
                    location: "footer",
                  })
                }
              >
                Entrar
              </a>
            </nav>
            <SignupButton
              size="default"
              variant="outline"
              showIcon={false}
              className="w-fit"
              location="footer"
            />
          </div>

          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
            <p className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
              Suporte ao cliente
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              Dúvidas de conta, uso da plataforma ou cancelamento.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              aria-label={`Enviar e-mail para o suporte: ${SUPPORT_EMAIL}`}
              className={supportLinkClassName}
            >
              {SUPPORT_EMAIL}
            </a>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com o suporte no WhatsApp: ${SUPPORT_WHATSAPP_DISPLAY}`}
              onClick={() => trackWhatsAppClick("footer")}
              className={supportLinkClassName}
            >
              WhatsApp {SUPPORT_WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>© 2026 Mensaliza. Todos os direitos reservados.</p>
          <div className="flex flex-wrap gap-x-6">
            <Link href="/termos-de-uso" className={footerLinkClassName}>
              Termos de uso
            </Link>
            <Link href="/politicas-de-privacidade" className={footerLinkClassName}>
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
