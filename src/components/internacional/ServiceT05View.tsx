import React from 'react';
import Link from 'next/link';
import { getRoute } from '@/lib/routes';

interface ServiceT05Data {
  tag: string;
  h1: string;
  subtitle: string;
  intro: {
    p1: string;
    p2: string;
  };
  cta: string;
  nota: string;
  ambitos: {
    title: string;
    items: Array<{ title: string; paragraphs: string[] }>;
  };
  investigacion: {
    title: string;
    items: Array<{ title: string; paragraphs: string[] }>;
  };
  entregables: {
    title: string;
    intro: string;
    items: string[];
    closing: string;
  };
  coordinacion: {
    title: string;
    p1: string;
    p2: string;
    link_label: string;
  };
  delimitacion: {
    title: string;
    p1: string;
    p2: string;
    p3: string;
  };
  evaluacion: {
    title: string;
    p1: string;
    p2: string;
    p3?: string;
    cta: string;
    back: string;
  };
}

export default function ServiceT05View({
  locale,
  data,
  disclaimer,
}: {
  locale: string;
  data: ServiceT05Data;
  disclaimer?: { title: string; text: string };
}) {
  const isEs = locale === 'es';

  return (
    <main id="contenido-principal" className="page-consular-detail">
      <header className="page-header header-soft-bg">
        <div className="container">
          <span className="section-tag">{data?.tag}</span>
          <h1 className="mb-1-5rem serif">{data?.h1}</h1>
          <p className="subtitle">{data?.subtitle}</p>
        </div>
      </header>

      <section className="section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          {/* INTRODUCCIÓN */}
          <div className="mb-3rem">
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
              {data?.intro?.p1}
            </p>
            <p className="text-left max-w-100 mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
              {data?.intro?.p2}
            </p>

            <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
              <Link
                href={`${getRoute(locale, 'contact')}?materia=internacional#formulario-contacto`}
                className="btn btn-primary"
              >
                {data?.cta || (isEs ? 'SOLICITAR EVALUACIÓN JURÍDICA' : 'REQUEST LEGAL ASSESSMENT')}
              </Link>
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                padding: '1.25rem',
                borderLeft: '3px solid var(--primary, #0c1a2c)',
                backgroundColor: 'var(--bg-soft, #f9fafb)',
                borderRadius: '0 4px 4px 0',
              }}
            >
              <p style={{ lineHeight: 1.6, fontSize: '0.9rem', color: 'var(--text-muted, #4b5563)', margin: 0 }}>
                <strong>{isEs ? "Evaluación jurídica: " : "Assessment terms: "}</strong>
                {data?.nota}
              </p>
            </div>
          </div>

          {/* ÁMBITOS DE INTERVENCIÓN */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.ambitos?.title}</h2>
            {data?.ambitos?.items?.map((item, i: number) => (
              <div key={i} className="mb-2rem">
                <h3 className="serif mb-0-5rem" style={{ fontSize: '1.2rem', color: 'var(--primary, #0c1a2c)' }}>
                  {item.title}
                </h3>
                {item.paragraphs?.map((p: string, pIdx: number) => (
                  <p key={pIdx} style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '0.75rem' }}>
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* INVESTIGACIÓN JURÍDICA Y CONSTRUCCIÓN DE LA ESTRATEGIA */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.investigacion?.title}</h2>
            {data?.investigacion?.items?.map((item, i: number) => (
              <div key={i} className="mb-2rem">
                <h3 className="serif mb-0-5rem" style={{ fontSize: '1.2rem', color: 'var(--primary, #0c1a2c)' }}>
                  {item.title}
                </h3>
                {item.paragraphs?.map((p: string, pIdx: number) => (
                  <p key={pIdx} style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '0.75rem' }}>
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* DICTÁMENES, INFORMES Y ESCRITOS */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.entregables?.title}</h2>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '1rem' }}>
              {data?.entregables?.intro}
            </p>
            <ul className="service-list mb-1-5rem">
              {data?.entregables?.items?.map((it: string, idx: number) => (
                <li key={idx} style={{ lineHeight: 1.6, fontSize: '1rem', marginBottom: '0.5rem' }}>
                  {it}
                </li>
              ))}
            </ul>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-muted, #4b5563)', fontStyle: 'italic' }}>
              {data?.entregables?.closing}
            </p>
          </div>

          {/* COORDINACIÓN JURÍDICA INTERNACIONAL */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.coordinacion?.title}</h2>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '1rem' }}>
              {data?.coordinacion?.p1}
            </p>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '1.5rem' }}>
              {data?.coordinacion?.p2}
            </p>
            {data?.coordinacion?.link_label && (
              <div>
                <Link
                  href={getRoute(locale, 'services.international_cooperation')}
                  className="btn btn-outline"
                >
                  {data?.coordinacion?.link_label} →
                </Link>
              </div>
            )}
          </div>

          {/* DELIMITACIÓN DEL ENCARGO PROFESIONAL */}
          <div className="content-section mb-4rem">
            <h2 className="serif section-title mb-1-5rem">{data?.delimitacion?.title}</h2>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '1rem' }}>
              {data?.delimitacion?.p1}
            </p>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-main, #1f2937)', marginBottom: '1rem' }}>
              {data?.delimitacion?.p2}
            </p>
            <p style={{ lineHeight: 1.75, fontSize: '1.02rem', color: 'var(--text-muted, #4b5563)', fontStyle: 'italic' }}>
              {data?.delimitacion?.p3}
            </p>
          </div>

          {/* Aviso legal */}
          {disclaimer && (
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
                  {disclaimer.title}
                </h2>
                <p className="mb-0" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main, #1f2937)' }}>
                  {disclaimer.text}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CIERRE / EVALUACIÓN Y CONTRATACIÓN */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              MAC CONSULTORES JURÍDICOS & ASOCIADOS
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {data?.evaluacion?.title}
            </h2>

            <p className="max-w-800 mx-auto mb-1rem text-muted" style={{ lineHeight: 1.6, fontSize: '0.95rem' }}>
              {data?.evaluacion?.p1}
            </p>
            <p className="max-w-800 mx-auto mb-1rem text-muted" style={{ lineHeight: 1.6, fontSize: '0.95rem' }}>
              {data?.evaluacion?.p2}
            </p>
            <p className="max-w-800 mx-auto mb-2rem text-muted" style={{ lineHeight: 1.6, fontSize: '0.9rem', fontStyle: 'italic' }}>
              {data?.evaluacion?.p3}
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
                href={`${getRoute(locale, 'contact')}?materia=internacional#formulario-contacto`}
                className="btn btn-primary"
              >
                {data?.evaluacion?.cta}
              </Link>
              <Link href={getRoute(locale, 'services.consular')} className="btn btn-secondary">
                {data?.evaluacion?.back}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
