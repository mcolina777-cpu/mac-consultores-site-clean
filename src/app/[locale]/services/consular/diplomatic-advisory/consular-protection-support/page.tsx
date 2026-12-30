import React from 'react';
import { getDictionary } from '@/i18n/getDictionary';
import DiplomaticServiceView from '@/components/diplomatic/DiplomaticServiceView';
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
    robots: {
      index: false,
      follow: false,
    },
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
  const data = dict?.consular_diplomatic;
  const card = data?.areas?.card_1;

  return (
    <DiplomaticServiceView
      locale={locale}
      tag={data?.tag}
      title={card?.title}
      subtitle={card?.desc}
      section={data?.sections?.consular_support}
      cta={data?.cta}
      backLabel={data?.back_to_diplomatic}
      disclaimer={dict?.scope_disclaimers?.consular}
    />
  );
}
