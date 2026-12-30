import React, { Suspense } from 'react';
import { CONTACT_EMAIL } from '@/lib/constants';
import { BASE_URL } from '@/lib/site';
import { getRoute } from '@/lib/routes';
import DiplomaticContactSent from './DiplomaticContactSent';

export interface DiplomaticContactBoxData {
  tag: string;
  title: string;
  description: string;
  privacy: string;
  sent_notice: string;
  form: {
    subject: string;
    full_name: string;
    organization: string;
    country: string;
    email: string;
    phone: string;
    request_type: string;
    request_type_placeholder: string;
    request_options: {
      mission: string;
      national: string;
      official: string;
      other: string;
    };
    authority: string;
    urgency: string;
    urgency_placeholder: string;
    urgency_options: {
      immediate: string;
      priority: string;
      standard: string;
    };
    submit: string;
  };
}

interface DiplomaticContactBoxProps {
  data: DiplomaticContactBoxData;
  locale: string;
  id?: string;
  origin: string;
  redirectUrl?: string;
}

export default function DiplomaticContactBox({
  data,
  locale,
  id = 'solicitud-institucional',
  origin,
  redirectUrl,
}: DiplomaticContactBoxProps) {
  if (!data) return null;

  const defaultRedirectUrl = `${BASE_URL}${getRoute(locale, 'services.consular_diplomatic')}?sent=success#${id}`;

  return (
    <section id={id} className="b2b-contact-box">
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="form-card">
          <span className="section-tag">{data.tag}</span>

          <h2 className="serif heading-lg text-primary mb-2rem">
            {data.title}
          </h2>

          <p className="mb-2-5rem text-muted">
            {data.description}
          </p>

          <Suspense fallback={null}>
            <DiplomaticContactSent message={data.sent_notice} />
          </Suspense>

          <form
            action={`https://formsubmit.co/${CONTACT_EMAIL}`}
            method="POST"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />
            <input
              type="hidden"
              name="_subject"
              value={data.form.subject}
            />
            <input
              type="hidden"
              name="_next"
              value={redirectUrl || defaultRedirectUrl}
            />
            <input
              type="hidden"
              name="origen_pagina"
              value={origin}
            />

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_nombre" className="form-label">
                {data.form.full_name}
              </label>
              <input
                id="dipl_nombre"
                className="form-input"
                type="text"
                name="nombre_y_cargo"
                required
                autoComplete="name"
              />
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_mision" className="form-label">
                {data.form.organization}
              </label>
              <input
                id="dipl_mision"
                className="form-input"
                type="text"
                name="mision_u_oficina_consular"
                required
                autoComplete="organization"
              />
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_pais" className="form-label">
                {data.form.country}
              </label>
              <input
                id="dipl_pais"
                className="form-input"
                type="text"
                name="pais_que_representa"
                required
                autoComplete="country-name"
              />
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_email" className="form-label">
                {data.form.email}
              </label>
              <input
                id="dipl_email"
                className="form-input"
                type="email"
                name="email"
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_telefono" className="form-label">
                {data.form.phone}
              </label>
              <input
                id="dipl_telefono"
                className="form-input"
                type="tel"
                name="telefono"
                autoComplete="tel"
              />
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_tipo" className="form-label">
                {data.form.request_type}
              </label>
              <select
                id="dipl_tipo"
                className="form-input"
                name="tipo_de_solicitud"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  {data.form.request_type_placeholder}
                </option>
                <option value="Asesoramiento a la misión u oficina consular">
                  {data.form.request_options.mission}
                </option>
                <option value="Representación de un nacional">
                  {data.form.request_options.national}
                </option>
                <option value="Procedimiento que involucra a un funcionario">
                  {data.form.request_options.official}
                </option>
                <option value="Otro">
                  {data.form.request_options.other}
                </option>
              </select>
            </div>

            <div className="form-group mb-1rem">
              <label htmlFor="dipl_autoridad" className="form-label">
                {data.form.authority}
              </label>
              <input
                id="dipl_autoridad"
                className="form-input"
                type="text"
                name="autoridad_que_conoce"
              />
            </div>

            <div className="form-group mb-1-5rem">
              <label htmlFor="dipl_urgencia" className="form-label">
                {data.form.urgency}
              </label>
              <select
                id="dipl_urgencia"
                className="form-input"
                name="grado_de_urgencia"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  {data.form.urgency_placeholder}
                </option>
                <option value="Inmediata">
                  {data.form.urgency_options.immediate}
                </option>
                <option value="Prioritaria">
                  {data.form.urgency_options.priority}
                </option>
                <option value="Ordinaria">
                  {data.form.urgency_options.standard}
                </option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary b2b-submit-btn">
              {data.form.submit}
            </button>
          </form>

          <p className="text-muted text-sm text-center mt-1rem">
            {data.privacy}
          </p>
        </div>
      </div>
    </section>
  );
}
