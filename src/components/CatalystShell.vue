<script setup>
import { ref, computed } from 'vue'
import { Dialog, DialogPanel, TransitionRoot, TransitionChild } from '@headlessui/vue'
import { RouterLink, useRoute } from 'vue-router'
import Avatar from './Avatar.vue'
import Dropdown from './Dropdown.vue'
import { useTheme } from '../composables/useTheme'

/* Usa SOLO 24/outline */
import {
  Bars3Icon, XMarkIcon, ChevronUpIcon,
  MagnifyingGlassIcon, InboxIcon, ArrowRightStartOnRectangleIcon,
  ShieldCheckIcon, LightBulbIcon, UserIcon, Cog8ToothIcon,
  HomeIcon, Squares2X2Icon, Cog6ToothIcon, MegaphoneIcon, QuestionMarkCircleIcon,
  SunIcon, MoonIcon, ComputerDesktopIcon, CheckIcon,
} from '@heroicons/vue/24/outline'
import userPhoto from '../assets/img/user-random.jpg'

const mobileOpen = ref(false)
const route = useRoute()
const currentPath = computed(() => route.path)

const nav = [
  { name: 'Home', to: '/', icon: HomeIcon },
  { name: 'Events', to: '/events', icon: Squares2X2Icon },
  { name: 'Orders', to: '/orders', icon: Squares2X2Icon },
  { name: 'Settings', to: '/settings', icon: Cog6ToothIcon },
  { name: 'Broadcasts', to: '/broadcasts', icon: MegaphoneIcon },
]

const { theme, set } = useTheme()
</script>

<template>
  <div class="relative isolate flex min-h-svh w-full bg-white max-lg:flex-col lg:bg-zinc-100 dark:bg-zinc-900 dark:lg:bg-zinc-950">
    <!-- SIDEBAR DESKTOP -->
    <aside class="fixed inset-y-0 left-0 w-64 max-lg:hidden">
      <div class="flex h-full flex-col px-3 py-3 bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200">
        <!-- Brand -->
        <div class="px-2">
          <div class="px-2">
            <RouterLink to="/" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-white/5">
              <img :src="userPhoto" alt="Company logo" class="size-6 rounded-md" />
              <span class="truncate font-semibold">Tailwind Labs</span>
            </RouterLink>
          </div>
        </div>

        <!-- Search/Inbox -->
        <div class="mt-3 hidden lg:block">
          <nav class="space-y-1 px-2">
            <RouterLink to="/search"  class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5">
              <MagnifyingGlassIcon class="size-4" /><span>Search</span>
            </RouterLink>
            <RouterLink to="/inbox"   class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5">
              <InboxIcon class="size-4" /><span>Inbox</span>
            </RouterLink>
          </nav>
        </div>

        <!-- Nav principal -->
        <div class="mt-4 flex-1 overflow-y-auto">
          <nav class="space-y-1 px-2">
            <RouterLink
              v-for="item in nav" :key="item.to" :to="item.to"
              class="group flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-white/5"
              :class="currentPath === item.to
                ? 'bg-zinc-100 text-zinc-900 dark:bg-white/5 dark:text-white'
                : 'text-zinc-700 dark:text-zinc-300'">
              <component :is="item.icon" class="size-4 opacity-80" />
              <span>{{ item.name }}</span>
            </RouterLink>
          </nav>
        </div>

        <!-- Footer -->
        <div class="mt-4 border-t border-zinc-200 pt-3 dark:border-white/10">
          <nav class="space-y-1 px-2">
            <RouterLink to="/support"   class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5">
              <QuestionMarkCircleIcon class="size-4" /><span>Support</span>
            </RouterLink>
            <RouterLink to="/changelog" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5">
              <MegaphoneIcon class="size-4" /><span>Changelog</span>
            </RouterLink>
          </nav>

          <!-- Perfil + selector de tema -->
          <div class="mt-3">
            <Dropdown side="top" align="start">
              <template #button="{ MenuButton }">
                <component :is="MenuButton" class="w-full rounded-lg p-2 text-left hover:bg-zinc-100 dark:hover:bg-white/5">
                  <span class="flex min-w-0 items-center gap-3">
                    <Avatar :src="userPhoto" size="md" square />
                    <span class="min-w-0">
                      <span class="block truncate text-sm font-medium text-zinc-900 dark:text-white">Erica</span>
                      <span class="block truncate text-xs text-zinc-500 dark:text-zinc-400">erica@example.com</span>
                    </span>
                    <ChevronUpIcon class="ml-auto size-4 opacity-70" />
                  </span>
                </component>
              </template>

              <template #items>
                <RouterLink to="/my-profile" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <UserIcon class="size-4" /><span>My profile</span>
                </RouterLink>
                <RouterLink to="/settings" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Cog8ToothIcon class="size-4" /><span>Settings</span>
                </RouterLink>
                <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                <RouterLink to="/privacy-policy" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ShieldCheckIcon class="size-4" /><span>Privacy policy</span>
                </RouterLink>
                <RouterLink to="/share-feedback" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <LightBulbIcon class="size-4" /><span>Share feedback</span>
                </RouterLink>

                <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                <div class="px-2.5 py-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Appearance
                </div>
                <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('system')">
                  <ComputerDesktopIcon class="size-4" />
                  <span class="flex-1 text-left">Use system</span>
                  <CheckIcon v-if="theme === 'system'" class="size-4 opacity-70" />
                </button>
                <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('light')">
                  <SunIcon class="size-4" />
                  <span class="flex-1 text-left">Light</span>
                  <CheckIcon v-if="theme === 'light'" class="size-4 opacity-70" />
                </button>
                <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('dark')">
                  <MoonIcon class="size-4" />
                  <span class="flex-1 text-left">Dark</span>
                  <CheckIcon v-if="theme === 'dark'" class="size-4 opacity-70" />
                </button>

                <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                <RouterLink to="/logout" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ArrowRightStartOnRectangleIcon class="size-4" /><span>Sign out</span>
                </RouterLink>
              </template>
            </Dropdown>
          </div>
        </div>
      </div>
    </aside>

    <!-- HEADER MÓVIL -->
    <header class="flex items-center justify-between px-4 py-2.5 lg:hidden">
      <button class="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = true" aria-label="Open menu">
        <Bars3Icon class="size-6" />
      </button>
      <h1 class="truncate px-2 text-base font-semibold text-zinc-900 dark:text-white/90">Good afternoon, Erica</h1>

      <Dropdown align="end">
        <template #button="{ MenuButton }">
          <component :is="MenuButton" class="rounded-lg p-0.5 ring-1 ring-black/5 dark:ring-white/10">
            <Avatar :src="userPhoto" square size="sm" />
          </component>
        </template>
        <template #items>
          <RouterLink to="/my-profile" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <UserIcon class="size-4" /><span>My account</span>
          </RouterLink>
          <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
          <RouterLink to="/privacy-policy" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <ShieldCheckIcon class="size-4" /><span>Privacy policy</span>
          </RouterLink>
          <RouterLink to="/share-feedback" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <LightBulbIcon class="size-4" /><span>Share feedback</span>
          </RouterLink>
          <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />

          <div class="px-2.5 py-1.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Appearance</div>
          <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('system')">
            <ComputerDesktopIcon class="size-4" /><span class="flex-1 text-left">Use system</span><CheckIcon v-if="theme === 'system'" class="size-4 opacity-70" />
          </button>
          <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('light')">
            <SunIcon class="size-4" /><span class="flex-1 text-left">Light</span><CheckIcon v-if="theme === 'light'" class="size-4 opacity-70" />
          </button>
          <button class="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800" @click="set('dark')">
            <MoonIcon class="size-4" /><span class="flex-1 text-left">Dark</span><CheckIcon v-if="theme === 'dark'" class="size-4 opacity-70" />
          </button>

          <div class="my-1 h-px bg-zinc-2 00 dark:bg-zinc-800" />
          <RouterLink to="/logout" class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <ArrowRightStartOnRectangleIcon class="size-4" /><span>Sign out</span>
          </RouterLink>
        </template>
      </Dropdown>
    </header>

    <!-- MENÚ MÓVIL -->
    <TransitionRoot as="template" :show="mobileOpen">
      <Dialog as="div" class="relative z-50 lg:hidden" @close="mobileOpen = false">
        <TransitionChild as="template" enter="transition-opacity duration-150" enter-from="opacity-0" enter-to="opacity-100" leave="transition-opacity duration-150" leave-from="opacity-100" leave-to="opacity-0">
          <div class="fixed inset-0 bg-black/50" />
        </TransitionChild>

        <div class="fixed inset-0 flex">
          <TransitionChild as="template" enter="transition-transform duration-200 ease-out" enter-from="-translate-x-full" enter-to="translate-x-0" leave="transition-transform duration-200 ease-in" leave-from="translate-x-0" leave-to="-translate-x-full">
            <DialogPanel class="relative m-2 w-64 max-w-full rounded-2xl bg-white ring-1 ring-zinc-200 shadow-xl dark:bg-zinc-900/95 dark:ring-white/10">
              <button class="absolute left-3 top-3 rounded-md p-2 hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false" aria-label="Close menu">
                <XMarkIcon class="size-5" />
              </button>

              <div class="px-3 pt-12">
                <RouterLink to="/" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false">
                  <img :src="userPhoto" alt="" class="size-6 rounded-md" />
                  <span class="truncate font-semibold">Tailwind Labs</span>
                </RouterLink>
              </div>

              <nav class="mt-3 space-y-1 px-3">
                <RouterLink to="/search" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false">
                  <MagnifyingGlassIcon class="size-4" /><span>Search</span>
                </RouterLink>
                <RouterLink to="/inbox" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false">
                  <InboxIcon class="size-4" /><span>Inbox</span>
                </RouterLink>
              </nav>

              <div class="mt-4 flex-1 overflow-y-auto">
                <nav class="space-y-1 px-3">
                  <RouterLink
                    v-for="item in nav" :key="item.to" :to="item.to"
                    class="relative group flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-white/5"
                    :class="currentPath === item.to ? 'bg-zinc-100 text-zinc-900 dark:bg-white/5 dark:text-white' : 'text-zinc-700 dark:text-zinc-300'"
                    @click="mobileOpen = false">
                    <span aria-hidden="true" class="absolute inset-y-2 -left-4 w-0.5 rounded-full bg-zinc-900 dark:bg-white transition-opacity" :class="currentPath === item.to ? 'opacity-100' : 'opacity-0'" />
                    <component :is="item.icon" class="size-4 opacity-80" />
                    <span class="truncate">{{ item.name }}</span>
                  </RouterLink>
                </nav>
              </div>

              <nav class="space-y-1 px-3">
                <RouterLink to="/support" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false">
                  <QuestionMarkCircleIcon class="size-4" /><span>Support</span>
                </RouterLink>
                <RouterLink to="/changelog" class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = false">
                  <MegaphoneIcon class="size-4" /><span>Changelog</span>
                </RouterLink>
              </nav>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </TransitionRoot>

    <!-- CONTENIDO -->
    <main class="flex flex-1 flex-col pb-2 lg:min-w-0 lg:pt-2 lg:pr-2 lg:pl-64">
      <div class="grow p-6 bg-white lg:rounded-lg lg:bg-white lg:p-10 lg:shadow-xs lg:ring-1 lg:ring-zinc-950/5 dark:bg-zinc-900 dark:lg:bg-zinc-900 dark:lg:ring-white/10">
        <div class="mx-auto max-w-6xl text-zinc-950 dark:text-white">
          <slot />
        </div>
      </div>
    </main>
  </div>
</template>
