import React from 'react';
import Link from 'next/link';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';
import { BASE_URL } from '@/lib/site';
import DiplomaticContactBox from './DiplomaticContactBox';

export interface DiplomaticDetailData {
  tag: string;
  h1: string;
  subtitle: string;
  cta: string;
  intro: {
    p1: string;
    p2: string;
  };
  note: {
    label: string;
    text: string;
  };
  objeto: {
    title: string;
    p1: string;
  };
  marco: {
    title: string;
    viena_title: string;
    viena_p1: string;
    viena_p2: string;
    art36_title: string;
    art36_p1: string;
    ven_title: string;
    ven_p1: string;
    ven_p2: string;
  };
  asistencia: {
    title: string;
    intro: string;
    items: string[];
    closing: string;
  };
  representacion: {
    title: string;
    p1: string;
    p2: string;
  };
  funcionarios: {
    title: string;
    p1: string;
  };
  limites: {
    title: string;
    p1: string;
    p2: string;
  };
  solicitud: {
    title: string;
    p1: string;
    box_title: string;
    box_text: string;
    box_cta: string;
  };
  closing: {
    tag: string;
    title: string;
    p1: string;
    p2: string;
  };
}

export interface DiplomaticDetailViewProps {
  locale: string;
  data: DiplomaticDetailData;
  disclaimer?: { title: string; text: string };
  contactUrl: string;
  back: {
    url: string;
    label: string;
  };
}

export default async function DiplomaticDetailView({
  locale,
  data,
  disclaimer,
  back,
}: DiplomaticDetailViewProps) {
  const dict = await getDictionary(locale);
  const contactBoxData = dict?.consular_diplomatic?.contact_box;
  const pageOrigin = locale === 'en' ? 'consular-protection-support' : 'proteccion-consular';
  const redirectUrl = `${BASE_URL}${getRoute(locale, 'services.consular_diplomatic.proteccion_consular')}?sent=success#solicitud-institucional`;

  return (
    <main id="contenido-principal" className="page-consular-detail">
      {/* Header */}
      <header className="page-header header-soft-bg">
        <div className="container">
          <div className="layout-reading">
            <span className="section-tag">{data?.tag}</span>
            <h1 className="mb-1-5rem serif">{data?.h1}</h1>
            <p className="subtitle">{data?.subtitle}</p>
            <p
              className="text-left mb-1-5rem"
              style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
            >
              {data?.intro?.p1}
            </p>
            <p
              className="text-left mb-2rem"
              style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
            >
              {data?.intro?.p2}
            </p>
            <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
              <a href="#solicitud-institucional" className="btn btn-primary">
                {data?.cta}
              </a>
            </div>
            <div
              style={{
                marginTop: '1.5rem',
                padding: '1.25rem',
                borderLeft: '3px solid var(--primary, #0c1a2c)',
                backgroundColor: 'var(--bg-soft, #f9fafb)',
                borderRadius: '0 4px 4px 0',
                textAlign: 'left',
              }}
            >
              <p style={{ lineHeight: 1.6, fontSize: '0.9rem', color: 'var(--text-muted, #4b5563)', margin: 0 }}>
                <strong>{data?.note?.label}</strong>
                {data?.note?.text}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Secciones editoriales */}
      <section className="section-padding-asym">
        <div className="container">
          <div className="layout-reading">
            {/* 1. Objeto */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.objeto?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.objeto?.p1}
              </p>
            </article>

            {/* 2. Marco */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.marco?.title}</h2>

              <div className="mb-2-5rem">
                <h3 className="serif mb-1rem" style={{ fontSize: '1.25rem', color: 'var(--primary, #0c1a2c)' }}>
                  {data?.marco?.viena_title}
                </h3>
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {data?.marco?.viena_p1}
                </p>
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {data?.marco?.viena_p2}
                </p>
              </div>

              <div className="mb-2-5rem">
                <h3 className="serif mb-1rem" style={{ fontSize: '1.25rem', color: 'var(--primary, #0c1a2c)' }}>
                  {data?.marco?.art36_title}
                </h3>
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {data?.marco?.art36_p1}
                </p>
              </div>

              <div className="mb-1-5rem">
                <h3 className="serif mb-1rem" style={{ fontSize: '1.25rem', color: 'var(--primary, #0c1a2c)' }}>
                  {data?.marco?.ven_title}
                </h3>
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {data?.marco?.ven_p1}
                </p>
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {data?.marco?.ven_p2}
                </p>
              </div>
            </article>

            {/* 3. Asistencia */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.asistencia?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.asistencia?.intro}
              </p>
              <ul className="service-list mb-2rem">
                {data?.asistencia?.items?.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.asistencia?.closing}
              </p>
            </article>

            {/* 4. Representación */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.representacion?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.representacion?.p1}
              </p>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.representacion?.p2}
              </p>
            </article>

            {/* 5. Funcionarios */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.funcionarios?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.funcionarios?.p1}
              </p>
            </article>

            {/* 6. Límites */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.limites?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.limites?.p1}
              </p>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.limites?.p2}
              </p>
            </article>

            {/* 7. Solicitud */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{data?.solicitud?.title}</h2>
              <p
                className="text-left mb-1-5rem"
                style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
              >
                {data?.solicitud?.p1}
              </p>
              <DiplomaticContactBox
                data={contactBoxData}
                locale={locale}
                id="solicitud-institucional"
                origin={pageOrigin}
                redirectUrl={redirectUrl}
              />
            </article>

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
        </div>
      </section>

      {/* Cierre institucional */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="card card-closing">
            <span className="section-tag">
              {data?.closing?.tag}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {data?.closing?.title}
            </h2>

            <p
              className="max-w-800 mx-auto mb-1rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {data?.closing?.p1}
            </p>
            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {data?.closing?.p2}
            </p>

            <div
              className="btn-group"
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link href={back.url} className="btn btn-secondary btn-compact">
                {back.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
