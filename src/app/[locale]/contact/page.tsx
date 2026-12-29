import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDictionary } from "@/i18n/getDictionary";
import { getRoute } from "@/lib/routes";
import ContactFormSelectors from './ContactFormSelectors';
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const isEs = locale === 'es';
  const title = dict?.seo?.contacto?.title || (isEs ? 'Contacto | Mac Consultores Jurídicos & Asociados' : 'Contact | Mac Consultores Jurídicos & Asociados');
  const description = dict?.seo?.contacto?.description || (isEs 
    ? 'Contáctenos para una consulta profesional de alta complejidad.' 
    : 'Contact us for a highly complex professional consultation.');
  
  const url = `https://mac-consultores-site-clean.vercel.app/${locale}/contact`;
  const esUrl = `https://mac-consultores-site-clean.vercel.app/es/contact`;
  const enUrl = `https://mac-consultores-site-clean.vercel.app/en/contact`;
  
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
      title: dict?.seo?.contacto?.og_title || title,
      description: dict?.seo?.contacto?.og_description || description,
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
      title: dict?.seo?.contacto?.og_title || title,
      description: dict?.seo?.contacto?.og_description || description,
      images: ['/assets/img/logo-mac-og.jpg'],
    },
  };
}

type ContactoProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Contacto({ params, searchParams }: ContactoProps) {
  const { locale } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const isSuccess = resolvedSearchParams?.sent === 'success';

  // Allowlist estricta para el parámetro materia (probono | consular | petrolero | internacional)
  const rawMateria = resolvedSearchParams?.materia;
  let initialMotivo: string | undefined = undefined;
  if (typeof rawMateria === 'string') {
    if (rawMateria === 'probono') {
      initialMotivo = locale === 'es' ? 'Solicitud de Evaluación Pro Bono' : 'Pro Bono Evaluation Request';
    } else if (
      rawMateria === 'consular' ||
      rawMateria === 'internacional'
    ) {
      initialMotivo = locale === 'es'
        ? 'Representación Jurídica en Venezuela'
        : 'Legal Representation in Venezuela';
    } else if (rawMateria === 'petrolero') {
      initialMotivo = locale === 'es' ? 'Sector Petrolero' : 'Oil Sector';
    } else if (rawMateria === 'informatico' || rawMateria === 'delitos-informaticos') {
      initialMotivo = locale === 'es' ? 'Delitos Informáticos' : 'Cybercrimes';
    }
  }

  const dict = await getDictionary(locale);
  const isEs = locale === 'es';

  return (
    <main id="contenido-principal" className="page-contacto">
      <header className="page-header">
        <div className="container">
          <span className="section-tag">{dict?.contacto?.breadcrumb}</span>
          <h1>{dict?.contacto?.h1}</h1>
        </div>
      </header>

      <section>
        <div className="container">
          <div className="grid-2 contact-grid-start">
            <div className="contact-info sticky-card">
              <span className="section-tag">{dict?.contacto?.info?.tag}</span>

              {/* AJUSTE 1: título sin margen excesivo */}
              <h2 className="section-title">
                {dict?.contacto?.info?.title}
              </h2>

              <p>{dict?.contacto?.info?.desc}</p>
              
              <div className="contact-list contact-info-list mt-2rem">
                <div className="contact-item mb-0">
                  <h3 className="contact-subtitle" style={{ fontSize: '1em' }}>{dict?.contacto?.info?.hq}</h3>
                  <p className="mb-0">{dict?.footer?.location}</p>
                </div>
                <div className="contact-item mb-0">
                  <h3 className="contact-subtitle" style={{ fontSize: '1em' }}>{dict?.contacto?.info?.email}</h3>
                  <p className="mb-0">
                    <a className="text-accent-bold" href="mailto:infomacconsul@gmail.com">
                      infomacconsul@gmail.com
                    </a>
                  </p>
                </div>
                <div className="contact-item mb-0">
                  <h3 className="contact-subtitle" style={{ fontSize: '1em' }}>{dict?.contacto?.info?.hours}</h3>
                  <p className="mb-0">{dict?.contacto?.info?.hours_val}</p>
                </div>
              </div>

              <div className="alt-channels mt-3rem">
                <h3 className="contact-subtitle contact-subtitle-border mb-1-5rem" style={{ fontSize: '1em' }}>
                  {dict?.contacto?.channels?.title}
                </h3>
                
                <div className="channels-grid grid-1-col gap-1rem">
                  <a href="tel:+584241950908" className="channel-card">
                    <span className="channel-icon" aria-hidden="true">📞</span>
                    <div className="channel-text">
                      <span className="channel-label">{dict?.contacto?.channels?.phone1}</span>
                      <span className="channel-value">+58 424-195-09-08</span>
                    </div>
                  </a>
                  
                  <a href="tel:+582124142324" className="channel-card">
                    <span className="channel-icon" aria-hidden="true">☎️</span>
                    <div className="channel-text">
                      <span className="channel-label">{dict?.contacto?.channels?.landline}</span>
                      <span className="channel-value">+58 212-414-23-24</span>
                    </div>
                  </a>
                  
                  <a
                    href="#formulario-contacto"
                    className="channel-card"
                  >
                    <span className="channel-icon" aria-hidden="true">💻</span>
                    <div className="channel-text">
                      <span className="channel-label">{dict?.contacto?.channels?.virtual || (isEs ? "Solicitar consulta virtual" : "Request a virtual consultation")}</span>
                      <span className="channel-value">{dict?.contacto?.channels?.virtual_link || (isEs ? "Google Meet (Previa cita vía formulario)" : "Google Meet (By appointment via form)")}</span>
                    </div>
                  </a>
                </div>
                {dict?.contacto?.messaging_notice && (
                  <p className="form-policy-note">{dict.contacto.messaging_notice}</p>
                )}
              </div>

              <div className="social-channels mt-3rem">
                <h3 className="contact-subtitle contact-subtitle-border mb-1-5rem" style={{ fontSize: '1em' }}>
                  {dict?.contacto?.channels?.follow}
                </h3>
                
                {/* AJUSTE 2: asegurar alineación y flex-wrap ordenado */}
                <div className="social-cards flex-wrap gap-1-5rem">
                  <a
                    href="https://www.linkedin.com/in/mac-consultores-jurídicos-b00473277?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-brand-card"
                  >
                    <div className="brand-avatar">
                      <Image src="/assets/img/logo-mac-nuevo.jpeg" alt="Mac Consultores Jurídicos Logo" width={985} height={797} sizes="45px" />
                    </div>
                    <div className="brand-text">
                      <span className="brand-name">LinkedIn</span>
                      <span className="brand-handle">{isEs ? 'Perfil Oficial' : 'Official Profile'}</span>
                    </div>
                  </a>

                  <a
                    href="https://x.com/MacConsultoresV"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-brand-card"
                    aria-label={isEs ? 'Perfil oficial en X (Twitter)' : 'Official profile on X (Twitter)'}
                  >
                    <div className="brand-avatar">
                      <Image src="/assets/img/logo-mac-nuevo.jpeg" alt="Mac Consultores Jurídicos Logo" width={985} height={797} sizes="45px" />
                    </div>
                    <div className="brand-text">
                      <span className="brand-name">X (Twitter)</span>
                      <span className="brand-handle">@MacConsultoresV</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="form-column">
              <div id="formulario-contacto" className="form-card">
                {isSuccess && dict?.contacto?.form?.success && (
                  <div
                    className="form-success-message text-sm mb-1-5rem"
                    style={{
                      padding: '1rem 1.25rem',
                      backgroundColor: '#f0fdf4',
                      borderRadius: '4px',
                      border: '1px solid #bbf7d0',
                      borderLeft: '4px solid #16a34a',
                      color: '#166534',
                      lineHeight: '1.5',
                    }}
                    role="status"
                  >
                    {dict.contacto.form.success}
                  </div>
                )}

                <h3 className="serif heading-md text-primary mb-1-5rem">
                  {dict?.contacto?.form?.title}
                </h3>
                
                {dict?.contacto?.form?.admission_hint && (
                  <div
                    className="admission-hint text-sm mb-1-5rem"
                    style={{
                      padding: '1rem',
                      backgroundColor: 'rgba(0,0,0,0.03)',
                      borderRadius: '4px',
                      borderLeft: '3px solid var(--color-primary)',
                      lineHeight: '1.5',
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {dict.contacto.form.admission_hint}
                  </div>
                )}

                <form
                  action="https://formsubmit.co/infomacconsul@gmail.com"
                  method="POST"
                >
                  <input
                    type="hidden"
                    name="_next"
                    value={`https://mac-consultores-site-clean.vercel.app/${locale}/contact?sent=success`}
                  />
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="hidden"
                    name="_subject"
                    value={isEs ? "Nueva solicitud de admisión web" : "New web intake request"}
                  />
                  <input type="hidden" name="_template" value="table" />
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />

                  <div className="grid-2 form-grid-mobile mb-1rem gap-20px">
                    <div className="form-group">
                      <label htmlFor="contact_nombre" className="form-label">
                        {dict?.contacto?.form?.label_name}
                      </label>
                      <input
                        id="contact_nombre"
                        className="form-input"
                        type="text"
                        name="nombre"
                        placeholder={dict?.contacto?.form?.placeholder_name}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact_email" className="form-label">
                        {dict?.contacto?.form?.label_email}
                      </label>
                      <input
                        id="contact_email"
                        className="form-input"
                        type="email"
                        name="email"
                        placeholder={dict?.contacto?.form?.placeholder_email}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid-2 form-grid-mobile contact-phone-country-row mb-1rem gap-20px">
                    <div className="form-group">
                      <label htmlFor="contact_phone" className="form-label">
                        {dict?.contacto?.form?.label_phone}
                      </label>
                      <input
                        id="contact_phone"
                        className="form-input"
                        type="tel"
                        name="phone"
                        placeholder={dict?.contacto?.form?.placeholder_phone}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact_pais" className="form-label">
                        {dict?.contacto?.form?.label_country}
                      </label>
                      <input
                        id="contact_pais"
                        className="form-input"
                        type="text"
                        name="pais"
                        placeholder={dict?.contacto?.form?.placeholder_country}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group mb-1rem">
                    <label htmlFor="contact_profesion" className="form-label">
                      {dict?.contacto?.form?.label_role}
                    </label>
                    <input
                      id="contact_profesion"
                      className="form-input"
                      type="text"
                      name="profesion"
                      placeholder={dict?.contacto?.form?.placeholder_role}
                      required
                    />
                  </div>

                  <ContactFormSelectors
                    key={initialMotivo || 'default'}
                    dict={dict}
                    locale={locale}
                    initialMotivo={initialMotivo}
                  />

                  <div className="form-group mb-1-5rem">
                    <label htmlFor="contact_conflict_parties" className="form-label">
                      {dict?.contacto?.form?.label_conflict}
                    </label>
                    <input
                      id="contact_conflict_parties"
                      className="form-input"
                      type="text"
                      name="conflict_parties"
                      maxLength={250}
                      placeholder={dict?.contacto?.form?.placeholder_conflict}
                      required
                    />
                    {dict?.contacto?.form?.hint_conflict && (
                      <small className="form-hint form-hint-text">
                        {dict.contacto.form.hint_conflict}
                      </small>
                    )}
                  </div>

                  {dict?.contacto?.form?.desc_notice && (
                    <p className="form-hint form-hint-text mb-1rem" style={{ color: 'var(--text-main, #1f2937)' }}>
                      {dict.contacto.form.desc_notice}
                    </p>
                  )}

                  <div className="form-group mb-1-5rem">
                    <label htmlFor="contact_descripcion" className="form-label">
                      {dict?.contacto?.form?.label_desc}
                    </label>
                    <textarea
                      id="contact_descripcion"
                      className="form-textarea"
                      name="descripcion"
                      rows={4}
                      maxLength={500}
                      placeholder={dict?.contacto?.form?.placeholder_desc}
                      required
                    ></textarea>
                  </div>

                  {/* Alcance de la solicitud */}
                  <div
                    className="scope-disclaimer-box text-sm mb-1-5rem"
                    style={{
                      padding: '1.25rem',
                      backgroundColor: 'rgba(0,0,0,0.02)',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color, #e5e7eb)',
                      borderLeft: '4px solid var(--color-primary)',
                      lineHeight: '1.6',
                    }}
                  >
                    <h4
                      className="serif font-bold text-primary mb-0-75rem"
                      style={{ fontSize: '1.05rem' }}
                    >
                      {isEs ? 'Alcance de la solicitud' : 'Scope of the request'}
                    </h4>
                    <p className="mb-0-75rem" style={{ color: 'var(--text-main, #1f2937)' }}>
                      {isEs
                        ? 'Este canal no está habilitado para emitir criterios legales ni indicar qué debe hacer en su caso concreto. Su finalidad es exclusivamente administrativa: recopilar información básica para valorar la pertinencia del asunto y, según corresponda, coordinar una consulta profesional privada o evaluar una solicitud Pro Bono.'
                        : 'This channel is not authorized to issue legal criteria or indicate what you should do in your specific case. Its purpose is exclusively administrative: to collect basic information to evaluate the relevance of the matter and, as appropriate, coordinate a private professional consultation or evaluate a Pro Bono application.'}
                    </p>
                    <p className="mb-0-75rem" style={{ color: 'var(--text-main, #1f2937)' }}>
                      {isEs
                        ? 'Las consultas profesionales privadas están sujetas a honorarios, facturables por hora o según el alcance del encargo. La eventual admisión de una solicitud dentro del Programa Pro Bono se rige por su Reglamento y está limitada a orientación jurídica inicial de carácter técnico y documental.'
                        : 'Private professional consultations are subject to fees, billable hourly or according to the scope of the engagement. The eventual admission of an application within the Pro Bono Program is governed by its Regulations and is limited to initial technical and documentary legal guidance.'}
                    </p>
                    <p className="mb-0" style={{ color: 'var(--text-main, #1f2937)' }}>
                      {isEs
                        ? 'Las solicitudes Pro Bono no incluyen litigación, audiencias, comparecencias, representación judicial, patrocinio ni seguimiento procesal. En asuntos vinculados con una denuncia penal, cualquier orientación o apoyo documental estará sujeto al alcance definido por la firma y, cuando corresponda, a un máximo de dos (2) folios. Las actuaciones de representación privada requieren un poder de representación previamente analizado y redactado para el caso concreto.'
                        : 'Pro Bono applications do not include litigation, hearings, appearances, legal representation, courtroom advocacy, or procedural monitoring. For matters involving a criminal complaint, any guidance or documentary support will be subject to the scope defined by the firm and, where applicable, to a maximum of two (2) pages. Private representation matters require a power of attorney previously reviewed and drafted for the specific matter.'}
                    </p>
                  </div>

                  {/* Casillas obligatorias de admisión legal */}
                  <div className="form-group mb-1rem" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      id="checkbox_veracidad"
                      name="declaracion_veracidad"
                      required
                      className="contact-checkbox"
                      style={{ marginTop: '0.25rem', cursor: 'pointer' }}
                    />
                    <label htmlFor="checkbox_veracidad" className="text-sm" style={{ cursor: 'pointer', lineHeight: 1.4 }}>
                      {dict?.contacto?.form?.decl_truth}
                    </label>
                  </div>

                  <div className="form-group mb-1rem" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      id="checkbox_no_relacion"
                      name="declaracion_no_relacion"
                      required
                      className="contact-checkbox"
                      style={{ marginTop: '0.25rem', cursor: 'pointer' }}
                    />
                    <label htmlFor="checkbox_no_relacion" className="text-sm" style={{ cursor: 'pointer', lineHeight: 1.4 }}>
                      {dict?.contacto?.form?.decl_no_relation}
                    </label>
                  </div>

                  <div className="form-group mb-1rem" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      id="checkbox_fees"
                      name="declaration_fees"
                      required
                      className="contact-checkbox"
                      style={{ marginTop: '0.25rem', cursor: 'pointer' }}
                    />
                    <label htmlFor="checkbox_fees" className="text-sm" style={{ cursor: 'pointer', lineHeight: 1.4 }}>
                      {dict?.contacto?.form?.decl_fees}
                    </label>
                  </div>

                  <div className="form-group mb-1rem" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      id="checkbox_no_confidential"
                      name="declaration_no_confidential"
                      required
                      className="contact-checkbox"
                      style={{ marginTop: '0.25rem', cursor: 'pointer' }}
                    />
                    <label htmlFor="checkbox_no_confidential" className="text-sm" style={{ cursor: 'pointer', lineHeight: 1.4 }}>
                      {dict?.contacto?.form?.decl_no_confidential}
                    </label>
                  </div>

                  <div className="form-group mb-1-5rem" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      id="checkbox_privacy"
                      name="aceptacion_privacidad"
                      required
                      className="contact-checkbox"
                      style={{ marginTop: '0.25rem', cursor: 'pointer' }}
                    />
                    <label htmlFor="checkbox_privacy" className="text-sm" style={{ cursor: 'pointer', lineHeight: 1.4 }}>
                      {dict?.contacto?.form?.decl_privacy_prefix}
                      <Link href={getRoute(locale, 'privacy')} className="text-accent-bold">
                        {dict?.contacto?.form?.decl_privacy_link}
                      </Link>
                    </label>
                  </div>

                  {dict?.contacto?.form?.messaging_policy && (
                    <p className="form-policy-note">
                      {dict.contacto.form.messaging_policy}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                  >
                    {dict?.contacto?.form?.btn}
                  </button>
                  
                  <p className="form-hint form-hint-text">
                    {dict?.contacto?.form?.hint_relation}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CIERRE INSTITUCIONAL */}
      <section className="bg-soft section-padding-asym">
        <div className="container" style={{ maxWidth: '840px', margin: '0 auto' }}>
          <div
            className="card card-closing"
          >
            <span className="section-tag">
              {isEs ? 'CONFIDENCIALIDAD Y ADMISIÓN TÉCNICA' : 'CONFIDENTIALITY AND TECHNICAL ADMISSION'}
            </span>

            <h2 className="serif mb-1rem" style={{ fontSize: '1.4rem', marginTop: 0 }}>
              {isEs
                ? 'Toda comunicación inicial merece reserva, criterio y evaluación profesional.'
                : 'Every initial communication deserves discretion, judgment, and professional assessment.'}
            </h2>

            <p
              className="max-w-800 mx-auto mb-2rem text-muted"
              style={{ lineHeight: 1.6, fontSize: '0.95rem' }}
            >
              {isEs
                ? 'Cada asunto es examinado individualmente bajo criterios de confidencialidad, rigor jurídico y viabilidad técnica, antes de determinar el alcance de cualquier eventual relación profesional.'
                : 'Each matter is individually assessed under standards of confidentiality, legal rigor, and technical viability before determining the scope of any potential professional relationship.'}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link href={getRoute(locale, 'about.confidencialidad_secreto')} className="btn btn-primary">
                {isEs ? 'CONOCER NUESTRO COMPROMISO' : 'LEARN ABOUT OUR COMMITMENT'}
              </Link>

              <Link href={`/${locale}`} className="btn btn-secondary">
                {isEs ? '← VOLVER AL INICIO' : '← BACK TO HOME'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
