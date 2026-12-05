const rawBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  process.env.NEXT_PUBLIC_BASE_URL?.trim() ||
  "https://mac-consultores-site-clean.vercel.app";

export const BASE_URL = rawBaseUrl.replace(/\/+$/, "");
