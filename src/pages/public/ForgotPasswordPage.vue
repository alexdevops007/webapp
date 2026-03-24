<template>
  <PublicShell>
    <h2>Mot de passe oublié ?</h2>
    <p class="lead">Entrez votre e-mail pour recevoir un lien de réinitialisation.</p>
    <label>Adresse e-mail</label>
    <input type="email" placeholder="contact@exemple.com" />
    <button class="primary-btn" type="button">Envoyer le lien</button>
    <RouterLink class="sub-link" to="/connexion">← Retour à la connexion</RouterLink>
  </PublicShell>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import PublicShell from '../../components/PublicShell.vue';
</script>
