<template>
  <BackofficeShell>
    <h1>Obligations & échéanciers</h1>
    <section class="panel">
      <table>
        <thead><tr><th>Référence</th><th>Client</th><th>Vertical</th><th>Échéance</th><th>Montant</th><th>Payé</th><th>Statut</th></tr></thead>
        <tbody>
          <tr v-for="ob in store.obligations" :key="ob.ref">
            <td>{{ ob.ref }}</td>
            <td>{{ ob.customer }}</td>
            <td>{{ ob.vertical }}</td>
            <td>{{ ob.dueDate }}</td>
            <td>{{ formatFcfa(ob.amount) }}</td>
            <td>{{ formatFcfa(ob.paid) }}</td>
            <td>{{ ob.status }}</td>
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
