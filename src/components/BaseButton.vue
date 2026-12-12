<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  disabled: { type: Boolean, default: false }
});
</script>

<template>
  <button class="button" :class="{ button_primary: variant === 'primary' }"
    :disabled="disabled" type="button">
    <slot></slot>
  </button>
</template>
