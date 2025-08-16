<template>
  <img
    v-if="src"
    :src="src"
    :alt="alt"
    :class="[
      square ? 'rounded-md' : 'rounded-full',
      sizeClass,
      'object-cover bg-zinc-200 dark:bg-zinc-800'
    ]"
  />
  <div
    v-else
    :class="[
      square ? 'rounded-md' : 'rounded-full',
      sizeClass,
      'grid place-items-center font-medium text-white',
      bgClass
    ]"
  >
    <span>{{ initials }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: String,
  alt: { type: String, default: '' },
  initials: String,
  square: { type: Boolean, default: false },
  size: { type: String, default: 'md' }, // 'xs' | 'sm' | 'md' | 'lg'
  bgClass: { type: String, default: 'bg-zinc-500' },
})

const sizeClass = computed(() => {
  return {
    xs: 'size-6 text-xs',
    sm: 'size-8 text-sm',
    md: 'size-10 text-base',
    lg: 'size-12 text-lg',
  }[props.size] || 'size-10 text-base'
})
</script>
