import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/:locale(es|en)/consular-services',
        destination: '/:locale/services/consular',
        permanent: true,
      },
      {
        source: '/:locale(es|en)/international-cooperation',
        destination: '/:locale/services/international-cooperation',
        permanent: true,
      },
      {
        source: '/:locale(es|en)/services/local-counsel-venezuela',
        destination: '/:locale/services/empresas-extranjeras',
        permanent: true,
      },
      {
        source: '/services/local-counsel-venezuela',
        destination: '/es/services/empresas-extranjeras',
        permanent: true,
      },
      {
        source: '/:locale(es|en)/probono-penal/reglamento-completo',
        destination: '/:locale/probono-penal/reglamento',
        permanent: true,
      },
      {
        source: '/probono-penal/reglamento-completo',
        destination: '/es/probono-penal/reglamento',
        permanent: true,
      },
      // Consular Cross-URL 308 Permanent Redirects (evitar duplicidad y canibalización SEO)
      // 1. Cruces de slugs en inglés bajo /es -> hacia slug oficial en español
      {
        source: '/es/services/consular/practica-consular',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/consular-practice',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/gestion-documental',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/document-management',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/international-contracts',
        destination: '/es/services/consular/contratos-internacionales',
        permanent: true,
      },
      {
        source: '/es/services/consular/energy-law',
        destination: '/es/services/sector-petrolero',
        permanent: true,
      },
      {
        source: '/es/services/consular/materia-energetica',
        destination: '/es/services/sector-petrolero',
        permanent: true,
      },
      {
        source: '/es/services/oil-sector',
        destination: '/es/services/sector-petrolero',
        permanent: true,
      },
      {
        source: '/es/services/consular/judicial-representation',
        destination: '/es/services/consular/representacion-judicial',
        permanent: true,
      },
      {
        source: '/es/services/consular/poderes-y-mandatos',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/strategic-powers',
        destination: '/es/services/consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/legal-opinions',
        destination: '/es/services/consular/opiniones-juridicas',
        permanent: true,
      },
      {
        source: '/es/services/consular/criminal-cassation-constitutional-protection',
        destination: '/es/services/consular/casacion-tutela-constitucional',
        permanent: true,
      },
      {
        source: '/es/services/consular/extradition-international-coordination',
        destination: '/es/services/consular/extradicion-coordinacion-internacional',
        permanent: true,
      },
      // 2. Cruces de slugs en español bajo /en -> hacia slug oficial en inglés
      {
        source: '/en/services/consular/consular-practice',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/practica-consular',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/document-management',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/gestion-documental',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/contratos-internacionales',
        destination: '/en/services/consular/international-contracts',
        permanent: true,
      },
      {
        source: '/en/services/consular/materia-energetica',
        destination: '/en/services/oil-sector',
        permanent: true,
      },
      {
        source: '/en/services/consular/energy-law',
        destination: '/en/services/oil-sector',
        permanent: true,
      },
      {
        source: '/en/services/sector-petrolero',
        destination: '/en/services/oil-sector',
        permanent: true,
      },
      {
        source: '/en/services/consular/representacion-judicial',
        destination: '/en/services/consular/judicial-representation',
        permanent: true,
      },
      {
        source: '/en/services/consular/strategic-powers',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/poderes-y-mandatos',
        destination: '/en/services/consular',
        permanent: true,
      },
      {
        source: '/en/services/consular/opiniones-juridicas',
        destination: '/en/services/consular/legal-opinions',
        permanent: true,
      },
      {
        source: '/en/services/consular/casacion-tutela-constitucional',
        destination: '/en/services/consular/criminal-cassation-constitutional-protection',
        permanent: true,
      },
      {
        source: '/en/services/consular/extradicion-coordinacion-internacional',
        destination: '/en/services/consular/extradition-international-coordination',
        permanent: true,
      },
      // 3. Cruces de slugs ES/EN en subpáginas de diplomatic-advisory
      {
        source: '/es/services/consular/diplomatic-advisory/consular-protection-support',
        destination: '/es/services/consular/diplomatic-advisory/proteccion-consular',
        permanent: true,
      },
      {
        source: '/es/services/consular/diplomatic-advisory/legal-issues-courses-of-action',
        destination: '/es/services/consular/diplomatic-advisory/incidencias-y-vias-de-actuacion',
        permanent: true,
      },
      {
        source: '/es/services/consular/diplomatic-advisory/legal-opinions-reports',
        destination: '/es/services/consular/diplomatic-advisory/dictamenes-e-informes',
        permanent: true,
      },
      {
        source: '/es/services/consular/diplomatic-advisory/document-drafting-review',
        destination: '/es/services/consular/diplomatic-advisory/redaccion-de-documentos',
        permanent: true,
      },
      {
        source: '/en/services/consular/diplomatic-advisory/proteccion-consular',
        destination: '/en/services/consular/diplomatic-advisory/consular-protection-support',
        permanent: true,
      },
      {
        source: '/en/services/consular/diplomatic-advisory/incidencias-y-vias-de-actuacion',
        destination: '/en/services/consular/diplomatic-advisory/legal-issues-courses-of-action',
        permanent: true,
      },
      {
        source: '/en/services/consular/diplomatic-advisory/dictamenes-e-informes',
        destination: '/en/services/consular/diplomatic-advisory/legal-opinions-reports',
        permanent: true,
      },
      {
        source: '/en/services/consular/diplomatic-advisory/redaccion-de-documentos',
        destination: '/en/services/consular/diplomatic-advisory/document-drafting-review',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/en/case-selection',
        destination: '/en/seleccion-de-casos',
      },
      {
        source: '/en/services/constitutional',
        destination: '/en/services/constitucional',
      },
      {
        source: '/en/services/oil-sector',
        destination: '/en/services/sector-petrolero',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), payment=(), usb=()',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
