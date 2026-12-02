/**
 * Budget transparency portal for Nampicuan, Nueva Ecija.
 * Check the scope against the live API with `npm run check -- --verbose`.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'nampicuan',
  kind: 'municipality',
  name: 'Nampicuan Budget Transparency Portal',
  shortName: 'Nampicuan',
  siteUrl: 'https://nampicuan-budget.vercel.app',
  operator: { name: 'Independent community project' },
  scope: {
    // Match Nampicuan by name without importing the district office's whole ledger.
    places: [{ label: 'Nampicuan', region: 'III' }],
    districts: ['leg:nueva-ecija:1st'],
    exclude: [
      {
        key: 'gaa:05-001|concreting of brgy sta rita to brgy nampicuan fmr brgy sta rita to brgy nampicuanaurora  isabela',
        reason: 'The published title places this farm-to-market road in Aurora, Isabela.',
      },
    ],
  },
  reporting: { enabled: false },
});
