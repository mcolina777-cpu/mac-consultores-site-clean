import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDictionary } from "@/i18n/getDictionary";
import { getRoute } from "@/lib/routes";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  
  const title = dict?.seo?.colaboracion_internacional?.title || (isEs
    ? 'Colaboración jurídica internacional y local counsel en Venezuela | Mac Consultores Jurídicos'
    : 'International legal cooperation and local counsel in Venezuela | Mac Consultores Jurídicos');

  const description = dict?.seo?.colaboracion_internacional?.description || (isEs
    ? 'Apoyo jurídico local para firmas y departamentos legales internacionales con asuntos vinculados con Venezuela.'
    : 'Local legal support for international law firms and legal departments with matters connected with Venezuela.');

  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/services/international-cooperation`;
  const esUrl = 'https://mac-consultores-site-clean.vercel.app/es/services/international-cooperation';
  const enUrl = 'https://mac-consultores-site-clean.vercel.app/en/services/international-cooperation';

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        es: esUrl,
        en: enUrl,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Mac Consultores Jurídicos & Asociados',
      images: [
        {
          url: '/assets/img/logo-mac-og.jpg',
          width: 1200,
          height: 630,
          alt: isEs ? 'Logo de Mac Consultores Jurídicos & Asociados' : 'Mac Consultores Jurídicos & Asociados logo',
        },
      ],
      locale: isEs ? 'es_VE' : 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/assets/img/logo-mac-og.jpg'],
    },
  };
}

export default async function ColaboracionInternacional({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const data = dict?.colaboracion_internacional;

  return (
    <main id="contenido-principal" className="page-colaboracion-internacional">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">{data?.breadcrumb}</span>
          <h1 className="mb-1-5rem">{data?.h1}</h1>
          <p className="hero-subtitle">{data?.title}</p>
        </div>
      </header>

      <section className="section-padding-asym">
        <div className="container">
          {/* Bloque de Introducción con Imagen */}
          <div className="grid-split mb-2rem">
            <div className="about-text">
              <span className="section-tag">{data?.intro?.tag}</span>
              <h2 className="serif section-title mb-1-5rem">{data?.intro?.title}</h2>
              <p className="text-left max-w-100 mb-1rem">{data?.intro?.p1}</p>
              <p className="text-left max-w-100 mb-0">{data?.intro?.p2}</p>
            </div>
            <div className="img-reveal">
              <Image
                src="/assets/img-webp/ALIANZAS.webp"
                alt={isEs ? 'Colaboración Internacional' : 'International Cooperation'}
                width={1082}
                height={1453}
                sizes="(max-width: 768px) 92vw, 50vw"
                style={{ maxHeight: 'none', height: 'auto' }}
              />
            </div>
          </div>

          {/* LECTURA TÉCNICA COMPLEMENTARIA (Reubicada fuera de la grilla) */}
          <div
            className="mb-2-5rem"
            style={{
              paddingLeft: '1.25rem',
              borderLeft: '2px solid var(--accent, #D4AF37)',
            }}
          >
            <span
              className="section-tag"
              style={{
                marginBottom: '0.5rem',
                fontSize: '0.75rem',
              }}
            >
              {data?.intro?.guide?.tag || (isEs ? 'Lectura técnica complementaria' : 'Complementary technical reading')}
            </span>
            <p
              className="text-left max-w-100"
              style={{
                lineHeight: 1.6,
                fontSize: '0.95rem',
                color: 'var(--text-muted, #4b5563)',
                marginBottom: '0.75rem',
              }}
            >
              {data?.intro?.guide?.desc}
            </p>
            <Link
              href={getRoute(locale, 'resources.international_legal_services')}
              className="card-link"
            >
              {data?.intro?.guide?.link || (isEs ? 'CONSULTAR GUÍA DE CONTRATACIÓN INTERNACIONAL →' : 'VIEW INTERNATIONAL ENGAGEMENTS GUIDE →')}
            </Link>
          </div>

          {/* Encabezado de la Propuesta / Tarjetas */}
          <div className="text-center">
            <span className="section-tag">{data?.proposal?.tag}</span>
            <h2 className="serif section-title mt-1rem mb-3rem">{data?.proposal?.title}</h2>
          </div>
          
          {/* Grid de Tarjetas */}
          <div className="grid-3">
            {/* TARJETA 1 (T1) */}
            <Link href={getRoute(locale, "services.local_counsel")} className="card block-link">
              <span className="section-tag">{data?.proposal?.card_1?.tag || "01"}</span>
              <h3>{data?.proposal?.card_1?.title}</h3>
              <p className="card-editorial-text">
                {data?.proposal?.card_1?.desc}
              </p>
              <span className="card-link">{data?.proposal?.card_1?.link || "VER DETALLES →"}</span>
            </Link>

            {/* TARJETA 2 (T2) */}
            <Link href={getRoute(locale, "services.international_cooperation.areas_cooperacion")} className="card block-link">
              <span className="section-tag">{data?.proposal?.card_2?.tag || "02"}</span>
              <h3>{data?.proposal?.card_2?.title}</h3>
              <p className="card-editorial-text">
                {data?.proposal?.card_2?.desc}
              </p>
              <span className="card-link">{data?.proposal?.card_2?.link || "VER DETALLES →"}</span>
            </Link>

            {/* TARJETA 3 (T3) */}
            <Link href={getRoute(locale, "services.international_cooperation.modelo_b2b")} className="card block-link">
              <span className="section-tag">{data?.proposal?.card_3?.tag || "03"}</span>
              <h3>{data?.proposal?.card_3?.title}</h3>
              <p className="card-editorial-text">
                {data?.proposal?.card_3?.desc}
              </p>
              <span className="card-link">{data?.proposal?.card_3?.link || "VER DETALLES →"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECCIÓN EDITORIAL: COOPERACIÓN LETRADA Y DELIMITACIÓN DEL ENCARGO */}
      <section className="section-padding-asym editorial-spacing editorial-spacing--continuous">
        <div className="container">
          <div className="layout-reading">
            <span className="section-tag">
              {data?.editorial?.tag}
            </span>
            <h2 className="serif heading-lg mb-1-5rem">
              {data?.editorial?.title}
            </h2>
            {data?.editorial?.paragraphs?.map((p: string, idx: number) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Aviso legal */}
          {dict?.scope_disclaimers?.general && (
            <div className="content-section mb-3rem">
              <div
                className="scope-disclaimer-box text-sm"
                style={{
                  backgroundColor: 'rgba(0,0,0,0.02)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color, #e5e7eb)',
                  borderLeft: '4px solid var(--color-primary, #002845)',
                  lineHeight: '1.6',
                }}
              >
                <h2 className="serif font-bold text-primary mb-0-5rem" style={{ fontSize: '1rem' }}>
                  {dict.scope_disclaimers.general.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {dict.scope_disclaimers.general.text}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CIERRE INSTITUCIONAL */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              MAC CONSULTORES JURÍDICOS &amp; ASOCIADOS
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs
                ? 'Coordinación jurídica local para encargos internacionales.'
                : 'Local legal coordination for international engagements.'}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {isEs
                ? 'Mac Consultores Jurídicos & Asociados apoya a firmas y departamentos legales internacionales en encargos que requieren análisis, coordinación o asistencia jurídica local en Venezuela.'
                : 'Mac Consultores Jurídicos & Asociados supports international law firms and legal departments in matters requiring legal analysis, coordination, or local assistance in Venezuela.'}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link href={getRoute(locale, 'contact')} className="btn btn-primary">
                {isEs ? 'CONTACTAR A LA FIRMA' : 'CONTACT THE FIRM'}
              </Link>

              <Link href={getRoute(locale, 'home')} className="btn btn-secondary">
                {isEs ? '← VOLVER AL INICIO' : '← BACK TO HOME'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
