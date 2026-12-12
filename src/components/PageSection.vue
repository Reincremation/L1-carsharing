<template>
  <section class="content__section section">
    <h2 class="section__title"><slot name="header"></slot></h2>
    <slot name="default"></slot>
    <div v-if="$slots.footer" class="section__footer">
      <slot name="footer"></slot>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.section__footer { margin-top: 16px; }
</style>
