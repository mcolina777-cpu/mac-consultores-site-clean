import React from 'react';
import Link from 'next/link';
import { getDictionary } from "@/i18n/getDictionary";
import { getRoute } from "@/lib/routes";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs
    ? 'Local Counsel en Venezuela | Mac Consultores Jurídicos & Asociados'
    : 'Local Counsel for Venezuela | Mac Consultores Jurídicos & Asociados';
  const description = isEs
    ? 'Un punto de apoyo jurídico dentro de Venezuela para firmas y corporaciones internacionales.'
    : 'On-the-ground Venezuelan legal support for international law firms and corporate legal departments.';

  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/services/international-cooperation/local-counsel`;
  const esUrl = 'https://mac-consultores-site-clean.vercel.app/es/services/international-cooperation/local-counsel';
  const enUrl = 'https://mac-consultores-site-clean.vercel.app/en/services/international-cooperation/local-counsel';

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

export default async function LocalCounselPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const data = dict?.colaboracion_internacional?.landing_t1;

  return (
    <main id="contenido-principal" className="page-consular-detail">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">{dict?.colaboracion_internacional?.breadcrumb}</span>
          <h1 className="mb-1-5rem serif">{data?.h1}</h1>
          <p className="hero-subtitle">{data?.subtitle}</p>
        </div>
      </header>

      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          {/* Intro Section */}
          <div className="mb-3rem">
            {data?.intro?.p1 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.intro?.p1}
              </p>
            )}
            {data?.intro?.p2 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.intro?.p2}
              </p>
            )}
            {data?.intro?.p3 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.intro?.p3}
              </p>
            )}
            {data?.intro?.p4 && (
              <p 
                className="text-left max-w-100 mb-2rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.intro?.p4}
              </p>
            )}
          </div>

          {/* When we intervene */}
          <div className="content-section mb-3rem">
            <h2 className="serif section-title mb-1-5rem">{data?.when_we_intervene?.title}</h2>
            <ul className="service-list mb-2rem">
              {data?.when_we_intervene?.items?.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Our approach */}
          <div className="content-section mb-4rem responsive-preclosing-spacing">
            <h2 className="serif section-title mb-1-5rem">{data?.approach?.title}</h2>
            {data?.approach?.p1 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.approach?.p1}
              </p>
            )}
            {data?.approach?.p2 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.approach?.p2}
              </p>
            )}
            {data?.approach?.p3 && (
              <p 
                className="text-left max-w-100 mb-1-5rem" 
                style={{
                  lineHeight: 1.75,
                  fontSize: '1.05rem',
                  color: 'var(--text-main, #1f2937)',
                }}
              >
                {data?.approach?.p3}
              </p>
            )}
          </div>

          {/* Aviso legal */}
          {data?.disclaimer && (
            <div className="content-section mb-3rem">
              <div
                className="scope-disclaimer-box text-sm"
                style={{
                  backgroundColor: 'rgba(0,0,0,0.02)',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color, #e5e7eb)',
                  borderLeft: '4px solid var(--color-primary, #003865)',
                  lineHeight: '1.6',
                }}
              >
                <h2 className="serif font-bold text-primary mb-0-5rem" style={{ fontSize: '1rem' }}>
                  {data.disclaimer.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {data.disclaimer.text}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Cierre editorial estándar */}
      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs ? 'Coordinemos una colaboración jurídica en Venezuela con alcance y responsabilidades definidos.' : 'Let us coordinate legal collaboration in Venezuela with a defined scope and clear responsibilities.'}
            </h2>
            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{
                lineHeight: 1.6,
                fontSize: '0.95rem',
                textAlign: 'center',
              }}
            >
              {isEs 
                ? 'Nuestro equipo está disponible para conocer sus necesidades y estructurar el respaldo jurídico local que su firma o corporación requiere.' 
                : 'Our team is available to understand your needs and structure the local legal support your firm or corporation requires.'}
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
              <Link href={getRoute(locale, 'services.international_cooperation')} className="btn btn-outline">
                {isEs ? '← VOLVER A ALIANZAS' : '← BACK TO ALLIANCES'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
