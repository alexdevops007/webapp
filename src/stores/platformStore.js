import { defineStore } from 'pinia';

export const usePlatformStore = defineStore('platform', {
  state: () => ({
    demoRows: [
      { ref: 'OBL-2026-001', type: 'Frais scolaires', amount: '450 000 FCFA', status: 'partiel', channel: 'mobile money' },
      { ref: 'OBL-2026-045', type: 'Loyer', amount: '200 000 FCFA', status: 'pending', channel: 'agent terrain' },
      { ref: 'OBL-2026-078', type: 'Acompte santé', amount: '320 000 FCFA', status: 'success', channel: 'wallet' },
      { ref: 'OBL-2026-090', type: 'Cotisation', amount: '50 000 FCFA', status: 'reversed', channel: 'cash desk' },
    ],
  }),
});
