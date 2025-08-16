<script setup lang="ts">
import { ref, computed } from 'vue'
import { Dialog, DialogPanel, TransitionRoot } from '@headlessui/vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  HomeIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

const mobileOpen = ref(false)
const route = useRoute()

type NavItem = { name: string; to: string; icon: any }
const navigation: NavItem[] = [
  { name: 'Dashboard', to: '/', icon: HomeIcon },
  { name: 'Settings', to: '/settings', icon: Cog6ToothIcon },
]

const currentPath = computed(() => route.path)
</script>

<template>
  <!-- Sidebar fijo en desktop -->
  <aside
    class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-zinc-200 lg:bg-white lg:dark:border-zinc-800 lg:dark:bg-zinc-900"
  >
    <div class="flex grow flex-col gap-y-6 p-4">
      <div class="px-2 pt-2">
        <RouterLink to="/" class="text-lg font-semibold">Mi Admin</RouterLink>
      </div>

      <nav class="flex-1">
        <ul role="list" class="space-y-1 px-2">
          <li v-for="item in navigation" :key="item.to">
            <RouterLink
              :to="item.to"
              class="group flex items-center gap-x-3 rounded-md px-3 py-2 text-sm font-medium
                     hover:bg-zinc-100 hover:text-zinc-900
                     dark:hover:bg-zinc-800 dark:hover:text-white"
              :class="currentPath === item.to
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-300'"
            >
              <component :is="item.icon" class="h-5 w-5" />
              <span>{{ item.name }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="px-2 pb-4 text-xs text-zinc-500 dark:text-zinc-400">
        © {{ new Date().getFullYear() }}
      </div>
    </div>
  </aside>

  <!-- Drawer móvil -->
  <TransitionRoot as="template" :show="mobileOpen">
    <Dialog as="div" class="relative z-50 lg:hidden" @close="mobileOpen = false">
      <div class="fixed inset-0 bg-black/40" />
      <div class="fixed inset-0 flex">
        <DialogPanel class="relative mr-16 flex w-72 max-w-full flex-1">
          <div class="flex grow flex-col gap-y-6 bg-white p-4 dark:bg-zinc-900">
            <button
              class="absolute right-2 top-2 inline-flex items-center justify-center rounded-md p-2"
              @click="mobileOpen = false"
            >
              <XMarkIcon class="h-6 w-6" />
            </button>
            <nav class="mt-8 flex-1">
              <ul role="list" class="space-y-1">
                <li v-for="item in navigation" :key="item.to">
                  <RouterLink
                    :to="item.to"
                    class="group flex items-center gap-x-3 rounded-md px-3 py-2 text-sm font-medium
                           hover:bg-zinc-100 hover:text-zinc-900
                           dark:hover:bg-zinc-800 dark:hover:text-white"
                    :class="currentPath === item.to
                      ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-300'"
                    @click="mobileOpen = false"
                  >
                    <component :is="item.icon" class="h-5 w-5" />
                    <span>{{ item.name }}</span>
                  </RouterLink>
                </li>
              </ul>
            </nav>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  </TransitionRoot>

  <!-- Topbar -->
  <div class="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 shadow-sm
              dark:border-zinc-800 dark:bg-zinc-900 lg:pl-72">
    <button class="lg:hidden" @click="mobileOpen = true" aria-label="Abrir menú">
      <Bars3Icon class="h-6 w-6" />
    </button>
    <div class="text-sm text-zinc-600 dark:text-zinc-300">Panel</div>
    <div class="ml-auto flex items-center gap-3">
      <!-- aquí puedes añadir buscador, avatar, etc. -->
    </div>
  </div>

  <!-- Contenido -->
  <main class="lg:pl-72">
    <div class="min-h-[calc(100dvh-3.5rem)] bg-white p-4 dark:bg-zinc-900 lg:bg-transparent lg:p-6">
      <slot />
    </div>
  </main>
</template>
