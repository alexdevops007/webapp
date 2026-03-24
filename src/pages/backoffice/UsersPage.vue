<template>
  <BackofficeShell>
    <div class="title-row">
      <h1>Utilisateurs</h1>
      <button class="primary-btn">+ Nouvel utilisateur</button>
    </div>
    <section class="panel">
      <table>
        <thead><tr><th>Nom</th><th>Rôle</th><th>État</th></tr></thead>
        <tbody>
          <tr v-for="user in store.users" :key="user.name">
            <td>{{ user.name }}</td><td>{{ user.role }}</td><td>{{ user.state }}</td>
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
