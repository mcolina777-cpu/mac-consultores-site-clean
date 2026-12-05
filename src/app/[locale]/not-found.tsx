"use client";

import React from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { getRoute } from "@/lib/routes";

export default function LocaleNotFound() {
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
          <span className="section-tag">ERROR 404</span>
          <h1 className="mb-1-5rem serif">
            {isEn ? "Page not found" : "Página no encontrada"}
          </h1>
          <p className="hero-subtitle text-muted">
            {isEn
              ? "The requested URL is not available or has been relocated within our institutional portal."
              : "La dirección solicitada no se encuentra disponible o ha sido reubicada dentro de nuestro portal institucional."}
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
                ? "You may return to the home page to access our practice areas and institutional information."
                : "Puede regresar a la portada para consultar nuestras áreas de práctica e información institucional."}
            </p>
            <div className="btn-group">
              <Link href={getRoute(locale, "home")} className="btn btn-primary">
                {isEn ? "Return to Home" : "Volver al Inicio"}
              </Link>
              <Link href={getRoute(locale, "contact")} className="btn btn-outline">
                {isEn ? "Contact" : "Contacto"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
