<script setup>
const emit = defineEmits(['close']);
</script>

<template>
  <div class="modal" @click="emit('close')" @keydown.esc="emit('close')">
    <section class="modal__body" role="dialog" aria-modal="true" aria-labelledby="modal-title" @click.stop>
      <div class="modal__header">
        <h2 id="modal-title">Расчёт поездки</h2>
        <button class="button" type="button" @click="emit('close')">Закрыть</button>
      </div>
      <slot />
    </section>
  </div>
</template>

<style scoped lang="scss">
.modal {
  position: fixed; inset: 0; z-index: 20; padding: 16px;
  display: flex; align-items: center; justify-content: center;
  background: #0008;
  &__body { width: 100%; max-width: 720px; max-height: 90vh; overflow-y: auto; padding: 16px; border-radius: 12px; background: #fff; }
  &__header { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
  &__header h2 { margin: 0; }
}
</style>
