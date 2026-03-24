<template>
  <main :class="['screen-root', `section-${screen.section}`]">
    <aside v-if="screen.section !== 'public'" class="section-nav">
      <h3>{{ sectionLabel }}</h3>
      <RouterLink
        v-for="item in sectionScreens"
        :key="item.key"
        :to="item.path"
      >
        {{ item.title }}
      </RouterLink>
    </aside>

    <section class="screen-content">
      <header class="screen-header">
        <BongisaLogo :show-tagline="screen.section === 'public'" />
        <div>
          <p class="eyebrow">{{ sectionLabel }}</p>
          <h1>{{ screen.title }}</h1>
          <p class="subtitle">{{ screen.subtitle || defaultSubtitle }}</p>
        </div>
      </header>

      <div class="content-grid">
        <article class="card">
          <h2>Noyau business</h2>
          <ul>
            <li>Obligations multi-tranches et paiements partiels.</li>
            <li>Paiement multi-contributeurs + reste à payer en temps réel.</li>
            <li>Relances automatiques selon échéances.</li>
          </ul>
        </article>
        <article class="card">
          <h2>Noyau finance</h2>
          <ul>
            <li>Idempotency key: <code>idem_{{ screen.key }}</code></li>
            <li>Événements: pending → success/failed/reversed.</li>
            <li>Ledger double entrée + rapprochement journalier.</li>
          </ul>
        </article>
        <article class="card">
          <h2>Noyau confiance</h2>
          <ul>
            <li>QR reçu signé + hash de preuve.</li>
            <li>Audit trail append-only horodaté.</li>
            <li>Preuve agent + client + institution.</li>
          </ul>
        </article>
      </div>

      <section class="panel">
        <h2>Données de démonstration</h2>
        <table>
          <thead><tr><th>Référence</th><th>Type</th><th>Montant</th><th>Statut</th><th>Canal</th></tr></thead>
          <tbody>
            <tr v-for="item in list" :key="item.ref">
              <td>{{ item.ref }}</td>
              <td>{{ item.type }}</td>
              <td>{{ item.amount }}</td>
              <td>{{ item.status }}</td>
              <td>{{ item.channel }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="panel">
        <h2>API backend liée</h2>
        <p>Cette page est câblée pour exploiter le backend Express/TypeScript fourni dans <code>backend/</code>.</p>
        <code>GET /api/v1/health · POST /api/v1/payment-intents · GET /api/v1/receipts/:ref/verify</code>
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import BongisaLogo from '../../components/BongisaLogo.vue';
import { screens, sectionLabels } from '../../config/screens';
import { usePlatformStore } from '../../stores/platformStore';

const route = useRoute();
const store = usePlatformStore();

const screen = computed(() => screens.find((item) => item.key === route.meta.screenKey) || screens[0]);
const sectionLabel = computed(() => sectionLabels[screen.value.section]);
const sectionScreens = computed(() => screens.filter((item) => item.section === screen.value.section));
const list = computed(() => store.demoRows);

const defaultSubtitle = 'Moteur mutualisé multi-verticales (school, rent, health, cotisations, marchands).';
</script>
