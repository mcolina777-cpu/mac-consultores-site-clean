import React from 'react';
import Link from 'next/link';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs
    ? 'Derecho penal y procesal penal | Mac Consultores Jurídicos'
    : 'Criminal law and criminal procedure | Mac Consultores Jurídicos';

  const description = isEs
    ? 'Asesoría y defensa en investigaciones, procedimientos y litigios penales para personas, directivos y empresas en Venezuela.'
    : 'Advice and defense in criminal investigations, proceedings, and litigation for individuals, executives, and companies in Venezuela.';

  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/services/penal`;
  const esUrl = 'https://mac-consultores-site-clean.vercel.app/es/services/penal';
  const enUrl = 'https://mac-consultores-site-clean.vercel.app/en/services/penal';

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

export default async function ServicesPenal({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const data = dict?.services?.penal;
  const isEs = locale === 'es';

  const paragraphStyle = {
    lineHeight: 1.75,
    fontSize: '1.05rem',
    color: 'var(--text-main, #1f2937)',
  };

  return (
    <main id="contenido-principal" className="page-penal">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">
            {data?.breadcrumb || (isEs ? 'DERECHO PENAL CORPORATIVO' : 'CORPORATE CRIMINAL LAW')}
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
              <h3 className="serif mb-1rem">{data?.areas?.defense?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.defense?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.appeals?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.appeals?.desc}
              </p>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.corporate?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.corporate?.desc}
              </p>
              <div
                style={{
                  marginTop: '1.25rem',
                  paddingLeft: '1.25rem',
                  borderLeft: '2px solid var(--accent, #990000)',
                }}
              >
                <span
                  className="section-tag"
                  style={{
                    marginBottom: '0.5rem',
                    fontSize: '0.75rem',
                  }}
                >
                  {data?.areas?.corporate?.guide?.tag || (isEs ? 'Lectura técnica complementaria' : 'Complementary technical reading')}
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
                  {data?.areas?.corporate?.guide?.desc}
                </p>
                <Link
                  href={getRoute(locale, 'resources.defense_documentation')}
                  className="card-link"
                >
                  {data?.areas?.corporate?.guide?.link || (isEs ? 'CONSULTAR CHECKLIST DOCUMENTAL CORPORATIVO →' : 'VIEW CORPORATE DEFENSE DOCUMENTATION CHECKLIST →')}
                </Link>
              </div>
            </article>

            <article className="mb-3rem">
              <h3 className="serif mb-1rem">{data?.areas?.laundering?.title}</h3>
              <p className="text-left max-w-100" style={paragraphStyle}>
                {data?.areas?.laundering?.desc}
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

          {data?.intervention_scenarios && (
            <div className="content-section mt-3rem mb-3rem">
              <span className="section-tag">{data.intervention_scenarios.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.intervention_scenarios.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.intervention_scenarios.intro}
              </p>
              <ul className="service-list mb-2rem">
                {data.intervention_scenarios.items?.map((item: string, index: number) => (
                  <li key={index} style={{ lineHeight: 1.6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data?.method && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.method.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.method.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.method.p_1}
              </p>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.method.p_2}
              </p>
            </div>
          )}

          {data?.scope && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.scope.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.scope.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.scope.p_1}
              </p>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.scope.p_2}
              </p>
            </div>
          )}

          {data?.initial_assessment && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.initial_assessment.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.initial_assessment.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.initial_assessment.p_1}
              </p>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.initial_assessment.p_2}
              </p>
            </div>
          )}

          {data?.guarantees && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.guarantees.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.guarantees.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.guarantees.p_1}
              </p>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.guarantees.p_2}
              </p>
            </div>
          )}

          {data?.corporate_risks && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.corporate_risks.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.corporate_risks.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.corporate_risks.p_1}
              </p>
            </div>
          )}

          {data?.evidence && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.evidence.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.evidence.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.evidence.p_1}
              </p>
            </div>
          )}

          {data?.precautionary && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.precautionary.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.precautionary.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.precautionary.p_1}
              </p>
            </div>
          )}

          {data?.challenges && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.challenges.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.challenges.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.challenges.p_1}
              </p>
            </div>
          )}

          {data?.coordination && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.coordination.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.coordination.title}
              </h2>
              <p className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                {data.coordination.p_1}
              </p>
            </div>
          )}

          {data?.faq && (
            <div className="content-section mb-3rem">
              <span className="section-tag">{data.faq.tag}</span>
              <h2 className="serif section-title mt-1rem mb-1-5rem">
                {data.faq.title}
              </h2>
              {data.faq.items?.map((item: { q: string; a: string }, index: number) => (
                <p key={index} className="text-left max-w-100 mb-1-5rem" style={paragraphStyle}>
                  <strong>{item.q}</strong> {item.a}
                </p>
              ))}
            </div>
          )}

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
              {isEs ? 'DERECHO PENAL CORPORATIVO' : 'CORPORATE CRIMINAL LAW'}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs
                ? 'Cada asunto penal requiere una revisión temprana de los hechos y del marco procesal aplicable.'
                : 'Each criminal matter requires an early review of the facts and the applicable procedural framework.'}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {isEs
                ? 'Mac Consultores Jurídicos & Asociados asesora a empresas, directivos, accionistas y personas naturales en investigaciones y procesos penales, de acuerdo con las circunstancias y necesidades de cada asunto.'
                : 'Mac Consultores Jurídicos & Asociados advises companies, executives, shareholders, and individuals in criminal investigations and proceedings, based on the circumstances and needs of each matter.'}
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
