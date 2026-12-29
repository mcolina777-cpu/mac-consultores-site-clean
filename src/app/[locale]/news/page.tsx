import React from 'react';
import Link from 'next/link';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';

type Props = {
  params: Promise<{ locale: string }>
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isEs = locale === 'es';
  const title = dict?.seo?.noticias?.title || (isEs ? 'Noticias & Actualidad Jurídica | Mac Consultores' : 'News & Legal Updates | Mac Consultores');
  const description = dict?.seo?.noticias?.description || (isEs 
    ? 'Manténgase informado con los últimos boletines legales, sentencias destacadas del TSJ, reformas penales y opiniones expertas de nuestra firma.' 
    : 'Stay informed with the latest legal bulletins, landmark TSJ rulings, criminal reforms, and expert opinions from our firm.');
  
  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/news`;
  const esUrl = `https://mac-consultores-site-clean.vercel.app/es/news`;
  const enUrl = `https://mac-consultores-site-clean.vercel.app/en/news`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'es': esUrl,
        'en': enUrl,
      },
    },
    openGraph: {
      title: dict?.seo?.noticias?.og_title || title,
      description: dict?.seo?.noticias?.og_description || description,
      url,
      siteName: 'Mac Consultores Jurídicos & Asociados',
      images: [
        {
          url: '/assets/img/logo-mac-og.jpg',
          width: 1200,
          height: 630,
          alt: 'Logo de Mac Consultores Jurídicos & Asociados',
        },
      ],
      locale: isEs ? 'es_VE' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict?.seo?.noticias?.og_title || title,
      description: dict?.seo?.noticias?.og_description || description,
      images: ['/assets/img/logo-mac-og.jpg'],
    },
  };
}

export default async function Noticias({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isEs = locale === 'es';

  return (
    <main id="contenido-principal">
      <header className="page-header">
        <div className="container">
          <span className="breadcrumb">{dict?.noticias?.breadcrumb}</span>

          <h1 className="serif">{dict?.noticias?.h1}</h1>

          <h2
            className="serif text-center mt-1rem mb-1-5rem"
            style={{
              fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
              fontWeight: 500,
              color: 'var(--text-main)',
              letterSpacing: '-0.01em',
              textAlign: 'center'
            }}
          >
            {dict?.noticias?.h2}
          </h2>

          <p
            className="hero-subtitle max-w-800 mx-auto text-muted text-center"
            style={{
              lineHeight: 1.7,
              fontSize: '1.05rem',
              textAlign: 'center'
            }}
          >
            {dict?.noticias?.intro}
          </p>
        </div>
      </header>

      <section>
        <div className="container">
          <div className="grid-3">
            <article style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <a
                href="https://www.pwc.com/ve/es/assets/documentos/stl/NAC-SENIAT-Resoluciones-20260814-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                aria-label={
                  dict?.noticias?.news_1?.aria_label ||
                  (isEs
                    ? 'Consultar fuente sobre RIF sin fecha de vencimiento en PwC'
                    : 'View PwC source on RIF validity without an expiry date')
                }
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <picture>
                  <source srcSet="/assets/img-webp/OFICINA_1.webp" type="image/webp" />
                  <img
                    src="/assets/img/OFICINA_1.jpg"
                    alt={dict?.noticias?.news_1?.title || (isEs ? 'RIF sin fecha de vencimiento' : 'RIF validity without an expiry date')}
                    className="news-img"
                    width="1000"
                    height="558"
                    loading="lazy"
                  />
                </picture>
                <span className="section-tag">{dict?.noticias?.news_1?.tag}</span>
                <h3>{dict?.noticias?.news_1?.title}</h3>
                <p>{dict?.noticias?.news_1?.desc}</p>
                <span className="news-link">
                  {dict?.noticias?.news_1?.cta || (isEs ? 'CONSULTAR FUENTE →' : 'VIEW SOURCE →')}
                </span>
              </a>
            </article>

            <article style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <a
                href="https://xtrategik.com/rif-publicidad-digital-venezuela-ecommerce-marketplaces/"
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                aria-label={
                  dict?.noticias?.news_2?.aria_label ||
                  (isEs
                    ? 'Leer análisis sobre RIF en publicidad digital en Xtrategik'
                    : 'Read Xtrategik analysis on RIF in digital advertising')
                }
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <picture>
                  <source srcSet="/assets/img-webp/OFICINA_2.webp" type="image/webp" />
                  <img
                    src="/assets/img/OFICINA_2.jpg"
                    alt={dict?.noticias?.news_2?.title || (isEs ? 'Publicidad digital e identificación fiscal' : 'Digital advertising and tax identification')}
                    className="news-img"
                    width="1000"
                    height="558"
                    loading="lazy"
                  />
                </picture>
                <span className="section-tag">{dict?.noticias?.news_2?.tag}</span>
                <h3>{dict?.noticias?.news_2?.title}</h3>
                <p>{dict?.noticias?.news_2?.desc}</p>
                <span className="news-link">
                  {dict?.noticias?.news_2?.cta || (isEs ? 'LEER ANÁLISIS →' : 'READ ANALYSIS →')}
                </span>
              </a>
            </article>

            <article style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <a
                href="https://www.pwc.com/ve/es/assets/documentos/stl/NAC-SENIAT-Resoluciones-20260814-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                aria-label={
                  dict?.noticias?.news_3?.aria_label ||
                  (isEs
                    ? 'Consultar fuente sobre la derogatoria del régimen de homologación en PwC'
                    : 'View PwC source on the repeal of the invoicing-system approval regime')
                }
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <picture>
                  <source srcSet="/assets/img-webp/OFICINA_3.webp" type="image/webp" />
                  <img
                    src="/assets/img/OFICINA_3.jpg"
                    alt={dict?.noticias?.news_3?.title || (isEs ? 'Derogatoria del régimen de homologación de sistemas de facturación' : 'Repeal of the approval regime for invoicing systems')}
                    className="news-img"
                    width="1000"
                    height="558"
                    loading="lazy"
                  />
                </picture>
                <span className="section-tag">{dict?.noticias?.news_3?.tag}</span>
                <h3>{dict?.noticias?.news_3?.title}</h3>
                <p>{dict?.noticias?.news_3?.desc}</p>
                <span className="news-link">
                  {dict?.noticias?.news_3?.cta || (isEs ? 'CONSULTAR FUENTE →' : 'VIEW SOURCE →')}
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* SECCIÓN EDITORIAL: CONTEXTO Y LECTURA REGULATORIA */}
      <section className="section-padding-asym editorial-spacing editorial-spacing--continuous">
        <div className="container">
          <div className="layout-reading">
            <span className="section-tag">
              {dict?.noticias?.editorial_framework?.tag}
            </span>
            <h2 className="serif heading-lg mb-1-5rem">
              {dict?.noticias?.editorial_framework?.title}
            </h2>
            {dict?.noticias?.editorial_framework?.paragraphs?.map((p: string, idx: number) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Aviso legal */}
          {dict?.scope_disclaimers?.news && (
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
                  {dict.scope_disclaimers.news.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {dict.scope_disclaimers.news.text}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CIERRE INSTITUCIONAL */}
      <section className="bg-soft section-padding-asym">
        <div
          className="container"
          style={{ maxWidth: '840px', margin: '0 auto' }}
        >
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              MAC CONSULTORES JURÍDICOS & ASOCIADOS
            </span>

            <h2
              className="serif mb-1rem"
              style={{ fontSize: '1.4rem', marginTop: 0 }}
            >
              {dict?.noticias?.closing_quote ||
                (isEs
                  ? 'Los cambios normativos deben revisarse según la operación y el caso concreto.'
                  : 'Regulatory developments should be assessed in light of each operation and specific matter.')}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {dict?.noticias?.closing_desc ||
                (isEs
                  ? 'Esta sección reúne información de carácter general sobre asuntos jurídicos de interés. No sustituye el análisis de los hechos, los riesgos y las obligaciones aplicables a cada situación.'
                  : 'This section provides general information on legal developments of interest. It does not replace an assessment of the facts, risks, and obligations applicable to a particular situation.')}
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
                href={getRoute(locale, 'contact')}
                className="btn btn-primary"
              >
                {isEs ? 'CONTACTAR A LA FIRMA' : 'CONTACT THE FIRM'}
              </Link>

              <Link
                href={getRoute(locale, 'home')}
                className="btn btn-secondary"
              >
                {isEs ? '← VOLVER AL INICIO' : '← BACK TO HOME'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
