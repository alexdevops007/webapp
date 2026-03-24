<template>
  <BackofficeShell>
    <h1>Transactions & rapprochement</h1>
    <div class="metrics-grid two-col">
      <article>
        <h3>Idempotency key</h3>
        <p>KEY-TX-9002-AGT-004</p>
      </article>
      <article>
        <h3>Reconciliation batch</h3>
        <p>RB-2026-03-24-01</p>
      </article>
    </div>
    <section class="panel">
      <table>
        <thead><tr><th>Réf</th><th>Statut</th><th>Canal</th><th>Montant</th><th>Audit</th></tr></thead>
        <tbody>
          <tr v-for="tx in store.transactions" :key="tx.ref">
            <td>{{ tx.ref }}</td>
            <td>{{ tx.status }}</td>
            <td>{{ tx.channel }}</td>
            <td>{{ formatFcfa(tx.amount) }}</td>
            <td>append-only event logged</td>
          </tr>
        </tbody>
      </table>
    </section>
  </BackofficeShell>
</template>

<script setup>
import BackofficeShell from '../../components/BackofficeShell.vue';
import { usePlatformStore } from '../../stores/platformStore';

const store = usePlatformStore();
const formatFcfa = (value) => `${value.toLocaleString('fr-FR')} FCFA`;
</script>
