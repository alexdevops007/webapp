<template>
  <PublicShell>
    <h1>Bienvenue sur <span>BONGISA</span></h1>
    <p class="lead">Connectez-vous ou lancez-vous dès aujourd'hui.</p>
    <ul class="value-list">
      <li>Collecte des frais scolaires, loyers, soins et cotisations.</li>
      <li>Preuve de paiement QR signée et vérifiable publiquement.</li>
      <li>Relances automatiques WhatsApp, SMS ou e-mail.</li>
      <li>Historique de fiabilité pour clients, agents et institutions.</li>
    </ul>
    <RouterLink class="primary-btn" to="/connexion">Accéder à la plateforme</RouterLink>
    <p class="sub-link">Pas encore inscrit ? <a href="#">Créer un compte</a></p>
  </PublicShell>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import PublicShell from '../../components/PublicShell.vue';
</script>
