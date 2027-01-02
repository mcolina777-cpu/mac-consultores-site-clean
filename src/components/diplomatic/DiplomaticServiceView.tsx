import React from 'react';
import Link from 'next/link';
import { getRoute } from '@/lib/routes';

export interface DiplomaticSectionData {
  title: string;
  paragraphs?: string[];
  items?: string[];
  closing_paragraph?: string;
  paragraphs_post?: string[];
}

export interface DiplomaticServiceViewProps {
  locale: string;
  tag: string;
  title: string;
  subtitle: string;
  section: DiplomaticSectionData;
  cta: string;
  backLabel: string;
  disclaimer?: { title: string; text: string };
  closing?: { tag?: string; title?: string; p1?: string };
}

export default function DiplomaticServiceView({
  locale,
  tag,
  title,
  subtitle,
  section,
  cta,
  backLabel,
  disclaimer,
  closing,
}: DiplomaticServiceViewProps) {
  const contactUrl = `${getRoute(locale, 'contact')}?materia=internacional#formulario-contacto`;
  const returnUrl = getRoute(locale, 'services.consular_diplomatic');

  return (
    <main id="contenido-principal" className="page-consular-detail">
      <header className="page-header header-soft-bg">
        <div className="container">
          <div className="layout-reading">
            <span className="section-tag">{tag}</span>
            <h1 className="mb-1-5rem serif">{title}</h1>
            <p className="subtitle">{subtitle}</p>
          </div>
        </div>
      </header>

      <section className="section-padding-asym">
        <div className="container">
          <div className="layout-reading">
            <article className="content-section mb-3rem">
              <h2 className="serif section-title mb-1-5rem">{section?.title}</h2>
              {section?.paragraphs?.map((p: string, i: number) => (
                <p
                  key={i}
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {p}
                </p>
              ))}
              {section?.items && section.items.length > 0 && (
                <ul className="service-list mb-2rem">
                  {section.items.map((item: string, i: number) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
              {section?.closing_paragraph && (
                <p
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {section.closing_paragraph}
                </p>
              )}
              {section?.paragraphs_post?.map((p: string, i: number) => (
                <p
                  key={i}
                  className="text-left mb-1-5rem"
                  style={{ lineHeight: 1.75, fontSize: '1.05rem', color: 'var(--text-main, #1f2937)' }}
                >
                  {p}
                </p>
              ))}
            </article>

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

      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div className="card card-closing">
            <span className="section-tag">
              {closing?.tag || 'MAC CONSULTORES JURÍDICOS & ASOCIADOS'}
            </span>

            {closing?.title && (
              <h2 className="serif mt-1rem mb-1rem" style={{ fontSize: '1.4rem' }}>
                {closing.title}
              </h2>
            )}

            {closing?.p1 && (
              <p
                className="max-w-800 mx-auto mb-2rem text-muted"
                style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
              >
                {closing.p1}
              </p>
            )}

            <div
              className="btn-group"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Link href={contactUrl} className="btn btn-primary">
                {cta}
              </Link>
              <Link href={returnUrl} className="btn btn-secondary btn-compact">
                {backLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
