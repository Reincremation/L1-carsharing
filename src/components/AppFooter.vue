<template>
  <footer class="footer">
    <p class="footer__copy">© 2026 DriveNow.</p>
    <address class="footer__address">
      Почта: <a class="footer__link" href="mailto:azvalv1@mail.ru">azvalv1@mail.ru</a>
    </address>
  </footer>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.footer {
  grid-area: footer; padding: 24px 5%; background: $primary-dark; color: white;
  &__copy { margin: 0 0 6px; }
  &__address { font-style: normal; }
  &__link { color: #d6f0fb; }
  &__link:hover { color: #fff; }
}
</style>
