import React from 'react';
import Link from 'next/link';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs
    ? 'Delitos informáticos y evidencia digital | Mac Consultores Jurídicos'
    : 'Cybercrime and digital evidence | Mac Consultores Jurídicos';

  const description = isEs
    ? 'Asesoría jurídica en incidentes tecnológicos, fraude electrónico, evidencia digital y análisis de riesgos legales en Venezuela.'
    : 'Legal advice on technological incidents, electronic fraud, digital evidence, and legal-risk analysis in Venezuela.';

  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/services/delitos-informaticos`;
  const esUrl = 'https://mac-consultores-site-clean.vercel.app/es/services/delitos-informaticos';
  const enUrl = 'https://mac-consultores-site-clean.vercel.app/en/services/delitos-informaticos';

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

export default async function ServicesDelitosInformaticos({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const data = dict?.delitos_informaticos;
  const isEs = locale === 'es';

  const paragraphStyle = {
    lineHeight: 1.75,
    fontSize: '1.05rem',
    color: 'var(--text-main, #1f2937)',
  };

  return (
    <main id="contenido-principal" className="page-article">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">
            {data?.breadcrumb || (isEs ? 'DELITOS INFORMÁTICOS' : 'CYBERCRIMES')}
          </span>
          <h1 className="mb-1-5rem serif">{data?.h1}</h1>
          <p className="hero-subtitle">{data?.subtitle}</p>
        </div>
      </header>

      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="content-section">
            <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
              {data?.intro_p_1}
            </p>
            <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
              {data?.intro_p_2}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="axial-header mb-2rem">
            <span className="section-tag">{data?.areas?.tag}</span>
            <h2 className="serif section-title mt-1rem">{data?.areas?.title}</h2>
          </div>

          <div className="content-section mb-3rem">
            <p className="text-left max-w-100" style={paragraphStyle}>
              {data?.areas?.intro}
            </p>
          </div>

          <div className="content-section">
            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.cybercrimes?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.cybercrimes?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.fraud?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.fraud?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.evidence?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.evidence?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.integrity?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.integrity?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.privacy?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.privacy?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.strategy?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.strategy?.desc}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="axial-header mb-2rem">
            <h2 className="serif section-title">{data?.value?.title}</h2>
          </div>

          <div className="content-section">
            <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
              {data?.value?.p_1}
            </p>
            <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
              {data?.value?.p_2}
            </p>
          </div>

          {data?.notice && (
            <p
              className="text-left max-w-100 mt-3rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {data.notice}
            </p>
          )}

          {/* Aviso legal */}
          {dict?.scope_disclaimers?.services && (
            <div className="content-section mt-3rem">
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
                  {dict.scope_disclaimers.services.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {dict.scope_disclaimers.services.text}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              {isEs ? 'DELITOS INFORMÁTICOS Y EVIDENCIA DIGITAL' : 'CYBERCRIME AND DIGITAL EVIDENCE'}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs
                ? 'Los asuntos tecnológicos requieren comprender los hechos, la información disponible y el marco jurídico aplicable.'
                : 'Technology-related matters require an understanding of the facts, available information, and the applicable legal framework.'}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {isEs
                ? 'Mac Consultores Jurídicos & Asociados asesora a personas y organizaciones en investigaciones, fraudes electrónicos, incidentes digitales y asuntos que involucran evidencia tecnológica.'
                : 'Mac Consultores Jurídicos & Asociados advises individuals and organizations on investigations, electronic fraud, digital incidents, and matters involving technological evidence.'}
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

              <Link href={getRoute(locale, 'services')} className="btn btn-secondary">
                {isEs ? '← VOLVER A SERVICIOS' : '← BACK TO SERVICES'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
