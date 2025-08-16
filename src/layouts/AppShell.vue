<template>
  <aside
    class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-zinc-200 lg:bg-white dark:lg:border-zinc-800 dark:lg:bg-zinc-900"
  >
    <div class="flex grow flex-col gap-y-6 px-4">
      <!-- Logo -->
      <RouterLink to="/" class="flex h-16 shrink-0 items-center font-bold">LOGO</RouterLink>

      <!-- Navigation -->
      <nav class="flex-1">
        <ul role="list" class="flex flex-col gap-y-1">
          <li v-for="item in navigation" :key="item.to">
            <RouterLink
              :to="item.to"
              class="group flex items-center gap-x-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
              :class="currentPath === item.to
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-300'"
            >
              <component :is="item.icon" class="h-5 w-5" />
              {{ item.name }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </aside>

  <!-- Topbar Catalyst style -->
  <div class="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:pl-72">
    <button class="lg:hidden" @click="mobileOpen = true">
      <Bars3Icon class="h-6 w-6" />
    </button>
    <span class="text-sm font-medium text-zinc-600 dark:text-zinc-300">Panel</span>
  </div>

  <main class="lg:pl-72">
    <div class="min-h-[calc(100dvh-3.5rem)] bg-white p-6 dark:bg-zinc-900 lg:bg-transparent">
      <slot />
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Bars3Icon, HomeIcon, Cog6ToothIcon } from '@heroicons/vue/24/outline'

const mobileOpen = ref(false)
const route = useRoute()

const navigation = [
  { name: 'Dashboard', to: '/', icon: HomeIcon },
  { name: 'Settings', to: '/settings', icon: Cog6ToothIcon },
]

const currentPath = computed(() => route.path)
</script>
