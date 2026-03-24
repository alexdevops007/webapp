<template>
  <BackofficeShell>
    <h1>Dashboard</h1>
    <div class="metrics-grid">
      <article>
        <h3>Due aujourd'hui</h3>
        <p>{{ formatFcfa(store.metrics.dueToday) }}</p>
      </article>
      <article>
        <h3>Encours échus</h3>
        <p>{{ formatFcfa(store.metrics.overdue) }}</p>
      </article>
      <article>
        <h3>Total collecté</h3>
        <p>{{ formatFcfa(store.metrics.collectedMonth) }}</p>
      </article>
      <article>
        <h3>Taux de collecte</h3>
        <p>{{ store.collectionRate }}%</p>
      </article>
    </div>

    <section class="panel">
      <h2>Transactions récentes</h2>
      <table>
        <thead><tr><th>Réf</th><th>Client</th><th>Canal</th><th>Montant</th><th>Statut</th></tr></thead>
        <tbody>
          <tr v-for="tx in store.transactions" :key="tx.ref">
            <td>{{ tx.ref }}</td>
            <td>{{ tx.customer }}</td>
            <td>{{ tx.channel }}</td>
            <td>{{ formatFcfa(tx.amount) }}</td>
            <td><span class="pill" :class="tx.status">{{ tx.status }}</span></td>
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
