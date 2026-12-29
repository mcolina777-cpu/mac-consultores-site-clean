import React from 'react';
import Link from 'next/link';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const title = isEs 
    ? 'Reglamento del Programa Pro Bono | Mac Consultores Jurídicos' 
    : 'Pro Bono Program Regulations | Mac Consultores Jurídicos';
  const description = isEs
    ? 'Condiciones de funcionamiento, admisión, evaluación y alcance del Programa Pro Bono de Mac Consultores Jurídicos & Asociados.'
    : 'Operating conditions, admission, evaluation, and scope of the Pro Bono Program at Mac Consultores Jurídicos & Asociados.';
  const canonical = `https://mac-consultores-site-clean.vercel.app/${locale}/probono-penal/reglamento`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        es: 'https://mac-consultores-site-clean.vercel.app/es/probono-penal/reglamento',
        en: 'https://mac-consultores-site-clean.vercel.app/en/probono-penal/reglamento',
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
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

export default async function ReglamentoProBono({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const data = dict?.reglamento_pro_bono;

  return (
    <main id="contenido-principal" className="page-reglamento-probono">
      {/* Header Institucional */}
      <header className="page-header">
        <div className="container">
          <span className="breadcrumb">
            <Link href={getRoute(locale, "probonoPenal")}>
              {data?.breadcrumb_parent || "Programa Pro Bono"}
            </Link>{" "}
            / {data?.breadcrumb_current || "Reglamento"}
          </span>
          <h1 className="serif">{data?.h1}</h1>
          <p className="hero-subtitle text-muted mt-1rem">{data?.subtitle}</p>
        </div>
      </header>

      {/* Cuerpo Editorial del Reglamento */}
      <section className="section-padding">
        <div className="container">
          <div className="layout-reading">
            
            {/* Introducción Institucional */}
            <div className="editorial-block mb-3rem">
              <h2 className="serif heading-lg text-primary mb-1rem">{data?.intro_title}</h2>
              <p className="mb-1-5rem text-justify">{data?.intro_p1}</p>
              <p className="mb-1-5rem text-justify">{data?.intro_p2}</p>
              <p className="mb-1-5rem text-justify">{data?.intro_p3}</p>
            </div>

            {/* Función Social */}
            <div className="editorial-block mb-3rem">
              <h3 className="serif heading-md text-primary mb-1rem">{data?.social_title}</h3>
              <p className="mb-1-5rem text-justify">{data?.social_desc}</p>
              <ul className="editorial-list mb-1-5rem">
                {data?.social_items?.map((item: string, idx: number) => (
                  <li key={idx} className="mb-0-5rem">{item}</li>
                ))}
              </ul>
            </div>

            {/* Principios */}
            <div className="editorial-block mb-3rem">
              <h3 className="serif heading-md text-primary mb-1-5rem">{data?.principles_title}</h3>
              {data?.principles?.map((p: { title: string; desc: string }, idx: number) => (
                <div key={idx} className="mb-1-5rem">
                  <h4 className="font-semibold text-primary mb-0-25rem">{p.title}</h4>
                  <p className="text-justify">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Alcance, Límites y Exclusiones */}
            <div className="editorial-block mb-3rem">
              <h3 className="serif heading-md text-primary mb-1rem">{data?.limits_title}</h3>
              <p className="mb-1-5rem text-justify">{data?.limits_p1}</p>
              
              <div className="callout-box bg-soft p-2rem rounded-8 mb-2rem border-left-accent">
                <h4 className="font-bold text-primary mb-0-5rem">{data?.no_litigation_title}</h4>
                <p className="mb-1rem">{data?.no_litigation_desc}</p>
                <p className="text-sm font-semibold">{data?.denuncias_limit}</p>
              </div>
            </div>

            <hr className="divider-subtle my-3rem" />

            {/* Articulado del Reglamento (17 Artículos) */}
            {data?.articles && (
              <div className="editorial-block mb-4rem">
                <h2 className="serif section-title text-center mb-3rem">{data?.articles_main_title}</h2>
                
                <div className="articles-flow">
                  {data?.articles?.map((art: { num: string; title: string; content: string }, idx: number) => (
                    <div key={idx} className="article-item mb-2-5rem">
                      <h3
                        className="serif heading-sm text-primary mb-0-5rem font-bold"
                        style={{ fontSize: '1.1rem' }}
                      >
                        {art.num}. {art.title}
                      </h3>
                      <p className="text-justify">{art.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Procedimiento de 4 Etapas */}
            <div className="editorial-block bg-soft p-2-5rem rounded-8 mb-4rem">
              <h3 className="serif heading-md text-primary text-center mb-2rem">{data?.procedure_title}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '2rem'
                }}
              >
                {data?.procedure_steps?.map((step: { step: string; title: string; desc: string }, idx: number) => (
                  <div
                    key={idx}
                    className="bg-white rounded-6 border-subtle"
                    style={{
                      padding: '2rem',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <span className="section-tag" style={{ marginBottom: '1rem' }}>{step.step}</span>
                    <h4
                      className="font-bold text-primary"
                      style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.2rem', lineHeight: 1.4, fontWeight: 700, letterSpacing: 'normal' }}
                    >
                      {step.title}
                    </h4>
                    <p
                      className="text-muted"
                      style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}
                    >
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Aviso legal */}
            {dict?.scope_disclaimers?.probono && (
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
                    {dict.scope_disclaimers.probono.title}
                  </h2>
                  <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                    {dict.scope_disclaimers.probono.text}
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Cierre Institucional y Enlace de Retorno */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              {isEs ? 'COMPROMISO CON EL ACCESO A LA JUSTICIA' : 'COMMITMENT TO ACCESS TO JUSTICE'}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {data?.closing_quote}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {isEs
                ? 'La presentación de una solicitud no implica su admisión. Su evaluación se rige por los requisitos, el alcance y los límites establecidos en este Reglamento.'
                : 'Submitting an application does not imply acceptance. Applications are assessed in accordance with the requirements, scope and limitations set out in these Regulations.'}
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
                href={`${getRoute(locale, "contact")}?materia=probono#formulario-contacto`}
                className="btn btn-primary"
              >
                {data?.back_btn}
              </Link>

              <Link href={getRoute(locale, "probonoPenal")} className="btn btn-secondary">
                {isEs ? '← VOLVER A PRO BONO' : '← BACK TO PRO BONO'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
