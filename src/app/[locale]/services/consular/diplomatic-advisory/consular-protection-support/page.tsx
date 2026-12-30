import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import DiplomaticDetailView from '@/components/diplomatic/DiplomaticDetailView';
import { getRoute } from '@/lib/routes';
import { BASE_URL } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isEs = locale === 'es';
  const dict = await getDictionary(locale);
  const card = dict?.consular_diplomatic?.areas?.card_1;
  const title = `${card?.title} | Mac Consultores Jurídicos & Asociados`;
  const description = card?.desc;
  const esUrl = `${BASE_URL}/es/services/consular/diplomatic-advisory/proteccion-consular`;
  const enUrl = `${BASE_URL}/en/services/consular/diplomatic-advisory/consular-protection-support`;
  const url = isEs ? esUrl : enUrl;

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
  };
}

export default async function ConsularProtectionSupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const diplomatic = dict?.consular_diplomatic;
  const card = diplomatic?.areas?.card_1;
  const pageData = diplomatic?.pages?.proteccion_consular;

  const data = {
    tag: diplomatic?.tag,
    h1: card?.title,
    subtitle: card?.desc,
    cta: diplomatic?.cta,
    closing: diplomatic?.closing,
    ...pageData,
  };

  const contactUrl = `${getRoute(locale, 'contact')}?materia=internacional#formulario-contacto`;
  const back = {
    url: getRoute(locale, 'services.consular_diplomatic'),
    label: diplomatic?.back_to_diplomatic,
  };

  return (
    <DiplomaticDetailView
      locale={locale}
      data={data}
      disclaimer={dict?.scope_disclaimers?.consular}
      contactUrl={contactUrl}
      back={back}
    />
  );
}
