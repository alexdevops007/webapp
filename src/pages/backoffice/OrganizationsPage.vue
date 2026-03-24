<template>
  <BackofficeShell>
    <div class="title-row">
      <h1>Organisations / agences</h1>
      <button class="primary-btn">+ Nouvelle organisation</button>
    </div>
    <section class="panel">
      <table>
        <thead><tr><th>ID</th><th>Nom</th><th>Type</th><th>Agents</th><th>Statut</th></tr></thead>
        <tbody>
          <tr v-for="org in store.organizations" :key="org.id">
            <td>{{ org.id }}</td><td>{{ org.name }}</td><td>{{ org.type }}</td><td>{{ org.agents }}</td><td>{{ org.status }}</td>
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
</script>
