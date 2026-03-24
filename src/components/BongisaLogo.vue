<template>
  <div class="logo-wrap">
    <div class="logo-badge">✓</div>
    <div>
      <p class="logo-title">BONGISA</p>
      <p v-if="showTagline" class="logo-tagline">collecter, prouver, sécuriser, relancer.</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  showTagline: { type: Boolean, default: false },
});
</script>
