import { Koordinates } from 'koordinates-api';

if (!process.env.LINZ_API_KEY) {
  throw new Error('No LINZ_API_KEY configured, see the README');
}

export const api = new Koordinates({
  host: 'https://data.linz.govt.nz',
  apiKey: process.env.LINZ_API_KEY,
});
