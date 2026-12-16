import React from 'react';

interface LogoProps {
  className?: string;
  isDarkTheme?: boolean;
}

export default function Logo({ className = '', isDarkTheme = false }: LogoProps) {
  return (
    /* NOTA TÉCNICA (Respaldo y Solución):
       - Respaldo: El SVG original está en public/backups/backup-logo-original.svg. 
         (Para restaurar, copia el contenido de ese archivo aquí).
       - Solución aplicada: Para resolver el bug de Safari con <text> y webfonts en SVG, 
         y ante la imposibilidad de convertir la fuente a trazos (paths) en el servidor sin herramientas
         de diseño, se ha migrado a una estructura de HTML puro + CSS usando Container Queries (cqw). 
         Esto escala el texto idénticamente a un SVG, garantiza estabilidad visual en iOS/Safari, 
         soporta next/font sin FOUC y mantiene el aspect-ratio del viewBox original (400/120).
    */
    <div
      className={`logo-html-wrapper ${isDarkTheme ? 'logo-html-wrapper--dark' : ''} ${className}`.trim()}
    >
      <div className="logo-brand-mark">
        MAC
      </div>
      <div className="logo-brand-sub">
        CONSULTORES JURÍDICOS &amp; ASOCIADOS
      </div>
    </div>
  );
}
