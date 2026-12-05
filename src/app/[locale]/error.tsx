"use client";

import React from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { getRoute } from "@/lib/routes";

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const pathname = usePathname();

  const activeLocale =
    (typeof params?.locale === "string"
      ? params.locale
      : Array.isArray(params?.locale)
      ? params.locale[0]
      : "") || (pathname?.startsWith("/en") ? "en" : "es");

  const isEn = activeLocale.toLowerCase().startsWith("en");
  const locale = isEn ? "en" : "es";

  return (
    <main id="contenido-principal">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">
            {isEn ? "SYSTEM NOTICE" : "AVISO DEL SISTEMA"}
          </span>
          <h1 className="mb-1-5rem serif">
            {isEn
              ? "An unexpected error occurred"
              : "Se produjo un error inesperado"}
          </h1>
          <p className="hero-subtitle text-muted">
            {isEn
              ? "We were unable to process this page at the moment. You may try again or return to the home page."
              : "No fue posible procesar esta página en este momento. Puede intentar nuevamente o regresar a la portada institucional."}
          </p>
        </div>
      </header>

      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: "840px", margin: "0 auto" }}>
          <div
            className="card bg-soft text-center"
            style={{
              padding: "2.5rem 2rem",
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
            }}
          >
            <p className="text-muted mb-2rem" style={{ textAlign: "center" }}>
              {isEn
                ? "If the inconvenience persists, please try reloading the view or navigating from the main portal."
                : "Si el inconveniente persiste, puede reintentar la carga o continuar su navegación desde el inicio."}
            </p>
            <div className="btn-group">
              <button
                type="button"
                onClick={() => reset()}
                className="btn btn-primary"
              >
                {isEn ? "Try again" : "Reintentar"}
              </button>
              <Link href={getRoute(locale, "home")} className="btn btn-outline">
                {isEn ? "Back to Home" : "Volver al Inicio"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
