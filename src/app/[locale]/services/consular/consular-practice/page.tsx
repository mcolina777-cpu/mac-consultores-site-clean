import React from 'react';
import Link from 'next/link';
import { getDictionary } from "@/i18n/getDictionary";
import { getRoute } from "@/lib/routes";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs
    ? 'Práctica Consular | Mac Consultores'
    : 'Consular Practice | Mac Consultores';
  const description = isEs
    ? 'Asesoría jurídica y representación en gestiones consulares con efectos en Venezuela.'
    : 'Legal advisory and representation in consular proceedings with effects in Venezuela.';

  const canonical = isEs
    ? 'https://mac-consultores-site-clean.vercel.app/es/services/consular/practica-consular'
    : 'https://mac-consultores-site-clean.vercel.app/en/services/consular/consular-practice';
  const esUrl = 'https://mac-consultores-site-clean.vercel.app/es/services/consular/practica-consular';
  const enUrl = 'https://mac-consultores-site-clean.vercel.app/en/services/consular/consular-practice';

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        es: esUrl,
        en: enUrl,
      },
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/assets/img/logo-mac-og.jpg'],
    },
  };
}

export default async function ConsularPracticePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const data = dict?.consular?.practica_consular;
  const isEs = locale === 'es';

  return (
    <main id="contenido-principal" className="page-consular-detail">
      <header className="page-header header-soft-bg">
        <div className="container">
          <h1 className="mb-1-5rem serif">{data?.h1}</h1>
        </div>
      </header>

      <section className="section-padding-asym">
        <div
          className="container"
          style={{ maxWidth: '840px', margin: '0 auto' }}
        >
          {/* Intro Section */}
          <div className="mb-3rem">
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.intro?.p1}</p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.intro?.p2}</p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.intro?.p3}</p>
          </div>

          {/* When we intervene */}
          <div className="content-section mb-3rem">
            <h2 className="serif section-title mb-1-5rem">{data?.when_we_intervene?.title}</h2>
            <ul className="service-list">
              {data?.when_we_intervene?.items?.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Our approach */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.approach?.title}</h2>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.approach?.p1}</p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.approach?.p2}</p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.approach?.p3}</p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>{data?.approach?.p4}</p>
          </div>

          {/* Aviso legal */}
          {dict?.scope_disclaimers?.consular && (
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
                  {dict.scope_disclaimers.consular.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {dict.scope_disclaimers.consular.text}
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
              {isEs
                ? 'MAC CONSULTORES JURÍDICOS & ASOCIADOS'
                : 'MAC CONSULTORES JURÍDICOS & ASOCIADOS'}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs
                ? '“Criterio jurídico y adecuación formal de instrumentos consulares vinculados con Venezuela.”'
                : '“Legal counsel and formal review for consular instruments connected to Venezuela.”'}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{
                lineHeight: 1.6,
                fontSize: '0.95rem',
                textAlign: 'center'
              }}
            >
              {isEs
                ? 'Asesoramos en la preparación y revisión de poderes, autorizaciones y declaraciones para que cumplan los requisitos formales exigidos por las autoridades en el territorio nacional.'
                : 'We advise on the preparation and review of powers of attorney, authorizations, and affidavits to meet formal statutory requirements before authorities in Venezuela.'}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link
                href={`${getRoute(locale, 'contact')}?materia=consular#formulario-contacto`}
                className="btn btn-primary"
              >
                {isEs ? 'CONTACTAR A LA FIRMA' : 'CONTACT THE FIRM'}
              </Link>
              <Link href={getRoute(locale, 'services.consular')} className="btn btn-secondary">
                {isEs ? '← VOLVER A INTERNACIONAL' : '← BACK TO INTERNATIONAL'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
