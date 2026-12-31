import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDictionary } from '@/i18n/getDictionary';
import { getRoute } from '@/lib/routes';
import { BASE_URL } from '@/lib/site';
import DiplomaticContactBox from '@/components/diplomatic/DiplomaticContactBox';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const seo = dict?.seo?.consular_diplomatic;

  const title = seo?.title || (isEs
    ? 'Asesoría jurídica a embajadas y consulados en Venezuela | Mac Consultores'
    : 'Legal advice for embassies and consulates in Venezuela | Mac Consultores');

  const description = seo?.description || (isEs
    ? 'Asesoramiento institucional a embajadas y consulados en Venezuela. Dictámenes de derecho venezolano y asistencia jurídica penal y constitucional.'
    : 'Institutional legal advice for embassies and consulates in Venezuela. Venezuelan law opinions and criminal and constitutional legal support.');

  const url = `${BASE_URL}/${locale}/services/consular/diplomatic-advisory`;
  const esUrl = `${BASE_URL}/es/services/consular/diplomatic-advisory`;
  const enUrl = `${BASE_URL}/en/services/consular/diplomatic-advisory`;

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
      title: seo?.og_title || title,
      description: seo?.og_description || description,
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
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.og_title || title,
      description: seo?.og_description || description,
      images: ['/assets/img/logo-mac-og.jpg'],
    },
  };
}

export default async function DiplomaticAdvisoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const data = dict?.consular_diplomatic;
  const sec = data?.sections;
  const editorial = data?.editorial;
  const areas = data?.areas;
  const closing = data?.closing;

  const returnUrl = getRoute(locale, 'services');
  const redirectUrl = `${BASE_URL}${getRoute(locale, 'services.consular_diplomatic')}?sent=success#solicitud-institucional`;

  const cards = [
    { key: 'card_1', data: areas?.card_1, href: getRoute(locale, 'services.consular_diplomatic.proteccion_consular') },
    { key: 'card_2', data: areas?.card_2, href: getRoute(locale, 'services.consular_diplomatic.incidencias_actuacion') },
    { key: 'card_3', data: areas?.card_3, href: getRoute(locale, 'services.consular_diplomatic.dictamenes_informes') },
    { key: 'card_4', data: areas?.card_4, href: getRoute(locale, 'services.consular_diplomatic.redaccion_documentos') },
  ];

  return (
    <main id="contenido-principal" className="page-consular-detail">
      {/* Encabezado principal */}
      <header className="page-header header-soft-bg">
        <div className="container">
          <div className="grid-split diplomatic-media-split">
            <div className="diplomatic-media-text">
              <span className="section-tag">{data?.tag}</span>
              <h1 className="mb-1-5rem serif">{data?.h1}</h1>
              <p className="hero-subtitle mb-1-5rem">{data?.lead}</p>
              <p className="text-left mb-2rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                {data?.introduction}
              </p>
              <div className="btn-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <a href="#solicitud-institucional" className="btn btn-primary">
                  {data?.cta}
                </a>
              </div>
            </div>
            <div className="img-reveal diplomatic-media-figure">
              <Image
                src="/assets/img-webp/embajadas-consulados.webp"
                alt={isEs ? 'Embajadas y consulados en Venezuela: asesoría jurídica institucional' : 'Embassies and consulates in Venezuela: institutional legal advisory'}
                width={1728}
                height={2304}
                sizes="(max-width: 768px) 92vw, 45vw"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Editorial + 1. Objeto y alcance del asesoramiento */}
      <section className="section-padding-asym">
        <div className="container">
          <div className="layout-reading">
            {/* EDITORIAL */}
            {editorial && (
              <article className="content-section mb-3rem">
                <span className="section-tag">{editorial.tag}</span>
                <h2 className="serif section-title mb-1-5rem">{editorial.title}</h2>
                {editorial.paragraphs?.map((p: string, i: number) => (
                  <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                    {p}
                  </p>
                ))}
              </article>
            )}

            {/* 1. Objeto y alcance del asesoramiento */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{sec?.scope?.title}</h2>
              {sec?.scope?.paragraphs?.map((p: string, i: number) => (
                <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                  {p}
                </p>
              ))}
              <ul className="service-list mb-2rem">
                {sec?.scope?.items?.map((item: string, i: number) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              {sec?.scope?.closing_paragraph && (
                <p className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                  {sec.scope.closing_paragraph}
                </p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Bloque de 4 tarjetas */}
      {areas && (
        <section className="bg-soft section-padding-asym">
          <div className="container">
            <div className="section-header text-left mb-3rem">
              <h2 className="section-title heading-xl mb-0-5rem">{areas.title}</h2>
              <p className="text-left max-w-800" style={{ lineHeight: 1.7, fontSize: '1.05rem', color: 'var(--text-muted, #4b5563)' }}>
                {areas.intro}
              </p>
            </div>
            <div className="grid-2">
              {cards.map((card) => (
                <Link key={card.key} href={card.href} className="card hover-lift">
                  <span className="section-tag">{card.data?.tag}</span>
                  <h3>{card.data?.title}</h3>
                  <p className="card-editorial-text">{card.data?.desc}</p>
                  <span className="card-link mt-auto">{card.data?.link}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Secciones editoriales restantes + Aviso legal */}
      <section className="section-padding-asym">
        <div className="container">
          <div className="layout-reading">
            {/* 3. Fundamento jurídico */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{sec?.legal_framework?.title}</h2>

              {/* Subapartado 1: Marco diplomático y consular */}
              <div className="mb-2-5rem">
                <h3 className="serif mb-1rem" style={{ fontSize: '1.25rem', color: 'var(--primary, #0c1a2c)' }}>
                  {sec?.legal_framework?.diplomatic_consular?.title}
                </h3>
                {sec?.legal_framework?.diplomatic_consular?.paragraphs?.map((p: string, i: number) => (
                  <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                    {p}
                  </p>
                ))}
              </div>

              {/* Subapartado 2: Garantías consulares y ordenamiento constitucional venezolano */}
              <div className="mb-1-5rem">
                <h3 className="serif mb-1rem" style={{ fontSize: '1.25rem', color: 'var(--primary, #0c1a2c)' }}>
                  {sec?.legal_framework?.constitutional?.title}
                </h3>
                {sec?.legal_framework?.constitutional?.paragraphs?.map((p: string, i: number) => (
                  <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                    {p}
                  </p>
                ))}
                <ul className="service-list mb-2rem">
                  {sec?.legal_framework?.constitutional?.items?.map((item: string, i: number) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                {sec?.legal_framework?.constitutional?.paragraphs_post?.map((p: string, i: number) => (
                  <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                    {p}
                  </p>
                ))}
              </div>
            </article>

            {/* 7. Relación profesional y reserva de la información */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{sec?.confidentiality?.title}</h2>
              {sec?.confidentiality?.paragraphs?.map((p: string, i: number) => (
                <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                  {p}
                </p>
              ))}
            </article>

            {/* 8. Independencia y condiciones del servicio */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{sec?.independence?.title}</h2>
              {sec?.independence?.paragraphs?.map((p: string, i: number) => (
                <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                  {p}
                </p>
              ))}
            </article>

            {/* 9. Solicitudes institucionales */}
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{sec?.enquiries?.title}</h2>
              {sec?.enquiries?.paragraphs?.map((p: string, i: number) => (
                <p key={i} className="text-left mb-1-5rem" style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}>
                  {p}
                </p>
              ))}
            </article>
          </div>

          {/* Caja de contacto institucional */}
          <DiplomaticContactBox
            data={data?.contact_box}
            locale={locale}
            id="solicitud-institucional"
            origin="landing"
            redirectUrl={redirectUrl}
          />

          {/* Aviso legal */}
          {dict?.scope_disclaimers?.consular && (
            <div className="layout-reading mt-3rem">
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
            </div>
          )}
        </div>
      </section>

      {/* Cierre institucional */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="card card-closing">
            <span className="section-tag">
              {closing?.tag}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {closing?.title}
            </h2>

            <p
              className="max-w-800 mx-auto mb-1rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {closing?.p1}
            </p>
            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {closing?.p2}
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
              <Link
                href={returnUrl}
                className="btn btn-secondary btn-compact"
              >
                {data?.back}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
