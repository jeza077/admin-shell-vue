<script setup>
import { Menu, MenuButton, MenuItem, MenuItems, TransitionRoot } from '@headlessui/vue'
import { computed } from 'vue'

const props = defineProps({
  align: { type: String, default: 'start' },   // 'start' | 'end'
  side:  { type: String, default: 'bottom' },  // 'top'   | 'bottom'
  widthClass: { type: String, default: 'min-w-64' },
})

const placement = computed(() => {
  const vertical   = props.side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
  const horizontal = props.align === 'end' ? 'right-0' : 'left-0'
  const origin =
    props.side === 'top'
      ? (props.align === 'end' ? 'origin-bottom-right' : 'origin-bottom-left')
      : (props.align === 'end' ? 'origin-top-right'    : 'origin-top-left')
  return `${vertical} ${horizontal} ${origin}`
})
</script>

<template>
  <Menu as="div" class="relative inline-flex">
    <!-- Trigger -->
    <slot name="button" :MenuButton="MenuButton" />

    <!-- Menu -->
    <TransitionRoot
      appear
      enter="transition-opacity duration-120"
      enter-from="opacity-0"
      enter-to="opacity-100"
      leave="transition-opacity duration-120"
      leave-from="opacity-100"
      leave-to="opacity-0"
    >
      <MenuItems
        class="absolute z-50 rounded-xl border border-zinc-200 bg-white p-1 text-sm shadow-lg ring-1 ring-black/5
               dark:border-zinc-800 dark:bg-zinc-900 will-change-transform"
        :class="[widthClass, placement]"
      >
        <slot name="items" :MenuItem="MenuItem" />
      </MenuItems>
    </TransitionRoot>
  </Menu>
</template>
