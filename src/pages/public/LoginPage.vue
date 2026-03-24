<template>
  <PublicShell>
    <h2>Connexion</h2>
    <label>Adresse e-mail</label>
    <input type="email" placeholder="contact@exemple.com" />
    <label>Mot de passe</label>
    <input type="password" placeholder="••••••••" />
    <RouterLink class="sub-link" to="/mot-de-passe-oublie">Mot de passe oublié ?</RouterLink>
    <RouterLink class="primary-btn" to="/backoffice/dashboard">Se connecter</RouterLink>
    <p class="sub-link">Pas encore inscrit ? <a href="#">Créer un compte</a></p>
  </PublicShell>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import PublicShell from '../../components/PublicShell.vue';
</script>
