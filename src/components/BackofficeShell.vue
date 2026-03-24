<template>
  <main class="bo-shell">
    <aside class="bo-sidebar">
      <BongisaLogo />
      <nav>
        <RouterLink to="/backoffice/dashboard">Dashboard</RouterLink>
        <RouterLink to="/backoffice/obligations">Obligations</RouterLink>
        <RouterLink to="/backoffice/transactions">Transactions</RouterLink>
        <RouterLink to="/backoffice/organisations">Organisations</RouterLink>
        <RouterLink to="/backoffice/utilisateurs">Utilisateurs</RouterLink>
      </nav>
      <div class="agent-card">
        <strong>Jean Dupont</strong>
        <span>Administrateur</span>
      </div>
    </aside>
    <section class="bo-main">
      <header class="bo-header">
        <input placeholder="Rechercher une référence" />
        <RouterLink class="primary-btn" to="/">Espace public</RouterLink>
      </header>
      <slot />
    </section>
  </main>
</template>

<script setup>
import BongisaLogo from './BongisaLogo.vue';
import { RouterLink } from 'vue-router';
</script>
