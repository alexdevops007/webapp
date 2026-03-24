<template>
  <main class="public-shell">
    <section class="public-card">
      <BongisaLogo />
      <slot />
      <footer class="public-footer">
        <div class="footer-links">
          <a href="#">À propos</a><a href="#">Support</a><a href="#">Conditions générales</a><a href="#">Confidentialité</a>
        </div>
        <p>© 2026 BONGISA · Tous droits réservés</p>
      </footer>
    </section>
  </main>
</template>

<script setup>
import BongisaLogo from './BongisaLogo.vue';
</script>
