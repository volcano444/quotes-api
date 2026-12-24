// api/quotes/today.js
// Endpoint: GET /api/quotes/today
// Mengembalikan Quote of Today (konsistensi global, berbasis tanggal UTC).

import { getQuoteOfToday } from '../../quotes.js';

export default function handler(request, response) {
  // Hanya izinkan GET
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({
      error: 'Method Not Allowed',
      powered_by: 'Fluxxy - Dev'
    });
  }

  const quote = getQuoteOfToday();

  // Kalau data kosong / error → 503
  if (quote.error) {
    response.setHeader('Cache-Control', 'no-store');
    return response.status(503).json(quote);
  }

  // Cache di CDN Vercel 1 jam, stale-while-revalidate 59 detik
  response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=59');
  return response.status(200).json(quote);
}