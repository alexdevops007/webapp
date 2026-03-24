<template>
  <PublicShell>
    <h2>Vérifier un reçu</h2>
    <label>Référence de paiement ou code QR</label>
    <input v-model="query" type="text" placeholder="REC-223078420" />
    <button class="primary-btn" type="button">Vérifier</button>
    <div class="qr-box">QR</div>
    <div class="result-card" v-if="query">
      <p><strong>Réf :</strong> {{ query }}</p>
      <p><strong>Statut :</strong> Validé</p>
      <p><strong>Hash reçu :</strong> 0x8a8e...1c92</p>
      <p><strong>Horodatage :</strong> 2026-03-24 10:45 UTC</p>
    </div>
  </PublicShell>
</template>

<script setup>
import { ref } from 'vue';
import PublicShell from '../../components/PublicShell.vue';

const query = ref('REC-223078420');
</script>
