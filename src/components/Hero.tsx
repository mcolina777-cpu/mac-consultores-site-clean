'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Source_Serif_4 } from 'next/font/google';
import { getRoute } from '@/lib/routes';

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

const AUDIO_LABELS = {
  es: {
    enable: 'Activar audio',
    active: 'Sonido activo',
    ariaEnable: 'Activar experiencia sonora',
    ariaMute: 'Silenciar video',
  },
  en: {
    enable: 'Enable audio',
    active: 'Sound active',
    ariaEnable: 'Enable sound experience',
    ariaMute: 'Mute video',
  },
};

interface HeroProps {
  dict?: {
    tag?: string;
    h1?: string;
    desc?: string;
    btn?: string;
    btn_sec?: string;
    btn_hint?: string;
  };
  locale?: string;
}

export default function Hero({ dict, locale = 'es' }: HeroProps) {
  const isEn = locale?.toLowerCase().startsWith('en');
  const audioText = isEn ? AUDIO_LABELS.en : AUDIO_LABELS.es;

  const contactHref = getRoute(locale, 'contact');
  const servicesHref = getRoute(locale, 'services');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    if (videoRef.current) {
      const nextMutedState = !videoRef.current.muted;
      videoRef.current.muted = nextMutedState;
      setIsMuted(nextMutedState);
    }
  };

  return (
    <header className="hero">
      {/* Capa 1: Video Cinematográfico Limpio */}
      <div className="hero-background">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/img/hero-poster.webp"
          className="hero-video"
        >
          <source src="/assets/video/hero-background-audio.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Capa 2: Overlay Luminoso Cristalino */}
      <div className="hero-overlay" />

      {/* Capa 3: Contenido Institucional y Botones */}
      <div className="container">
        <div className="hero-content">
          {dict?.tag && (
            <span className={`section-tag ${sourceSerif.className}`}>
              {dict.tag}
            </span>
          )}

          {dict?.h1 && (
            <h1 className={`serif ${sourceSerif.className}`}>
              {dict.h1}
            </h1>
          )}

          {dict?.desc && (
            <p className={`hero-subtitle ${sourceSerif.className}`}>
              {dict.desc}
            </p>
          )}

          <div className="hero-btns">
            {dict?.btn && (
              <Link href={contactHref} className="btn btn-primary">
                {dict.btn}
              </Link>
            )}

            {dict?.btn_sec && (
              <Link href={servicesHref} className="btn btn-outline">
                {dict.btn_sec}
              </Link>
            )}
          </div>

          {dict?.btn_hint && (
            <p className="hero-btn-hint">
              {dict.btn_hint}
            </p>
          )}
        </div>
      </div>

      {/* Control de Sonido Apple */}
      <button
        onClick={toggleSound}
        type="button"
        aria-label={isMuted ? audioText.ariaEnable : audioText.ariaMute}
        className="hero-audio-btn"
      >
        {isMuted ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
            <span className="hero-audio-label-enable">{audioText.enable}</span>
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
            <span className="hero-audio-label-active">{audioText.active}</span>
          </>
        )}
      </button>
    </header>
  );
}
