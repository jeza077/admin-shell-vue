<script setup>
import { ref, computed } from 'vue'
import { Dialog, DialogPanel, TransitionRoot, TransitionChild } from '@headlessui/vue'
import { RouterLink, useRoute } from 'vue-router'
import Avatar from './Avatar.vue'
import Dropdown from './Dropdown.vue'

/* Usa SOLO 24/outline para simplificar (todos existen ahí) */
import {
    Bars3Icon, XMarkIcon, ChevronDownIcon, ChevronUpIcon,
    MagnifyingGlassIcon, InboxIcon, ArrowRightStartOnRectangleIcon,
    ShieldCheckIcon, LightBulbIcon, UserIcon, Cog8ToothIcon,
    HomeIcon, Squares2X2Icon, Cog6ToothIcon, MegaphoneIcon, QuestionMarkCircleIcon,
} from '@heroicons/vue/24/outline'
import userPhoto from '../assets/img/user-random.jpg' // <-- usa la ruta relativa

const mobileOpen = ref(false)
const route = useRoute()
const currentPath = computed(() => route.path)

const nav = [
    { name: 'Home', to: '/', icon: HomeIcon },
    { name: 'Events', to: '/events', icon: Squares2X2Icon },
    { name: 'Orders', to: '/orders', icon: Squares2X2Icon }, // cámbialo por el icono que prefieras
    { name: 'Settings', to: '/settings', icon: Cog6ToothIcon },
    { name: 'Broadcasts', to: '/broadcasts', icon: MegaphoneIcon },
]

// const upcoming = [
//   { name: 'Bear Hug: Live in Concert', to: '/events/1' },
//   { name: 'Viking People', to: '/events/2' },
//   { name: 'Six Fingers — DJ Set', to: '/events/3' },
//   { name: 'We All Look The Same', to: '/events/4' },
// ]

</script>

<template>
    <div
        class="relative isolate flex min-h-svh w-full bg-white max-lg:flex-col lg:bg-zinc-100 dark:bg-zinc-900 dark:lg:bg-zinc-950">

        <!-- SIDEBAR DESKTOP -->
        <aside class="fixed inset-y-0 left-0 w-64 max-lg:hidden">
            <div class="flex h-full flex-col bg-zinc-950 px-3 py-3 text-zinc-200">

                <!-- Selector de equipo -->
                <div class="px-2">
                    <!-- HEADER: Brand simple (sin dropdown) -->
                    <div class="px-2">
                        <RouterLink to="/" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-white/5">
                            <!-- Cambia la ruta del logo si quieres -->
                            <img :src="userPhoto" alt="Company logo" class="size-6 rounded-md" />
                            <span class="truncate font-semibold">Tailwind Labs</span>
                        </RouterLink>
                    </div>

                </div>

                <!-- Search/Inbox (solo desktop) -->
                <div class="mt-3 hidden lg:block">
                    <nav class="space-y-1 px-2">
                        <RouterLink to="/search"
                            class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5">
                            <MagnifyingGlassIcon class="size-4" /><span>Search</span>
                        </RouterLink>
                        <RouterLink to="/inbox"
                            class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5">
                            <InboxIcon class="size-4" /><span>Inbox</span>
                        </RouterLink>
                    </nav>
                </div>

                <!-- Navegación principal -->
                <div class="mt-4 flex-1 overflow-y-auto">
                    <nav class="space-y-1 px-2">
                        <RouterLink v-for="item in nav" :key="item.to" :to="item.to"
                            class="group flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium hover:bg-white/5"
                            :class="currentPath === item.to ? 'bg-white/5 text-white' : 'text-zinc-300'">
                            <component :is="item.icon" class="size-4 opacity-80" />
                            <span>{{ item.name }}</span>
                        </RouterLink>
                    </nav>

                    <!-- Upcoming -->
                    <!-- <div class="mt-6 hidden lg:block">
            <div class="px-3 text-xs font-medium uppercase tracking-wide text-zinc-400">Upcoming Events</div>
            <nav class="mt-2 space-y-1 px-2">
              <RouterLink
                v-for="ev in upcoming" :key="ev.to" :to="ev.to"
                class="block truncate rounded-md px-2.5 py-1.5 text-sm text-zinc-300 hover:bg-white/5"
              >
                {{ ev.name }}
              </RouterLink>
            </nav>
          </div> -->
                </div>

                <!-- Footer -->
                <div class="mt-4 border-t border-white/10 pt-3">
                    <nav class="space-y-1 px-2">
                        <RouterLink to="/support"
                            class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5">
                            <QuestionMarkCircleIcon class="size-4" /><span>Support</span>
                        </RouterLink>
                        <RouterLink to="/changelog"
                            class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5">
                            <MegaphoneIcon class="size-4" /><span>Changelog</span>
                        </RouterLink>
                    </nav>

                    <div class="mt-3">
                        <Dropdown side="top" align="start">
                            <template #button="{ MenuButton }">
                                <component :is="MenuButton" class="w-full rounded-lg p-2 text-left hover:bg-white/5">
                                    <span class="flex min-w-0 items-center gap-3">
                                        <!-- usa tu imagen local -->
                                        <Avatar :src="userPhoto" size="md" square />
                                        <span class="min-w-0">
                                            <span class="block truncate text-sm font-medium text-white">Erica</span>
                                            <span class="block truncate text-xs text-zinc-400">erica@example.com</span>
                                        </span>
                                        <ChevronUpIcon class="ml-auto size-4 opacity-70" />
                                    </span>
                                </component>
                            </template>

                            <template #items>
                                <RouterLink to="/my-profile"
                                    class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                    <UserIcon class="size-4" /><span>My profile</span>
                                </RouterLink>
                                <RouterLink to="/settings"
                                    class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                    <Cog8ToothIcon class="size-4" /><span>Settings</span>
                                </RouterLink>
                                <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                                <RouterLink to="/privacy-policy"
                                    class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                    <ShieldCheckIcon class="size-4" /><span>Privacy policy</span>
                                </RouterLink>
                                <RouterLink to="/share-feedback"
                                    class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                    <LightBulbIcon class="size-4" /><span>Share feedback</span>
                                </RouterLink>
                                <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                                <RouterLink to="/logout"
                                    class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                                    <ArrowRightStartOnRectangleIcon class="size-4" /><span>Sign out</span>
                                </RouterLink>
                            </template>
                        </Dropdown>
                    </div>
                </div>
            </div>
        </aside>

        <!-- NAVBAR -->
        <!-- <header
            class="sticky top-0 z-40 flex h-14 items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 shadow-sm lg:col-start-2 lg:pl-6">
            <button class="lg:hidden" @click="mobileOpen = true" aria-label="Open menu">
                <Bars3Icon class="size-6" />
            </button>
            <span class="text-sm text-zinc-300 ml-auto lg:ml-0">Good afternoon, Erica</span>

            <div class="ml-auto hidden items-center gap-2 lg:flex">
                <RouterLink to="/search" aria-label="Search" class="rounded-md p-2 hover:bg-zinc-800">
                    <MagnifyingGlassIcon class="size-5" />
                </RouterLink>
                <RouterLink to="/inbox" aria-label="Inbox" class="rounded-md p-2 hover:bg-zinc-800">
                    <InboxIcon class="size-5" />
                </RouterLink>

                <Dropdown align="end">
                    <template #button="{ MenuButton }">
                        <component :is="MenuButton" class="rounded-md p-1 hover:bg-zinc-800">
                            <Avatar src="/profile-photo.jpg" square size="sm" />
                        </component>
                    </template>
                    <template #items>
                        <RouterLink to="/my-profile"
                            class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                            <UserIcon class="size-4" /><span>My profile</span>
                        </RouterLink>
                        <RouterLink to="/settings"
                            class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                            <Cog8ToothIcon class="size-4" /><span>Settings</span>
                        </RouterLink>
                        <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                        <RouterLink to="/privacy-policy"
                            class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                            <ShieldCheckIcon class="size-4" /><span>Privacy policy</span>
                        </RouterLink>
                        <RouterLink to="/share-feedback"
                            class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                            <LightBulbIcon class="size-4" /><span>Share feedback</span>
                        </RouterLink>
                        <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                        <RouterLink to="/logout"
                            class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                            <ArrowRightStartOnRectangleIcon class="size-4" /><span>Sign out</span>
                        </RouterLink>
                    </template>
                </Dropdown>
            </div>
        </header> -->

        <!-- HEADER MÓVIL -->
        <header class="flex items-center justify-between px-4 py-2.5 lg:hidden">
            <button class="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-white/5" @click="mobileOpen = true"
                aria-label="Open menu">
                <Bars3Icon class="size-6" />
            </button>

            <h1 class="truncate px-2 text-base font-semibold text-white/90">Good afternoon, Erica</h1>

            <!-- Avatar con dropdown abierto hacia ABAJO -->
            <Dropdown align="end">
                <template #button="{ MenuButton }">
                    <component :is="MenuButton" class="rounded-lg p-0.5 ring-1 ring-white/10">
                        <Avatar :src="userPhoto" square size="sm" />
                    </component>
                </template>
                <template #items>
                    <RouterLink to="/my-profile"
                        class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <UserIcon class="size-4" /><span>My account</span>
                    </RouterLink>
                    <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                    <RouterLink to="/privacy-policy"
                        class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <ShieldCheckIcon class="size-4" /><span>Privacy policy</span>
                    </RouterLink>
                    <RouterLink to="/share-feedback"
                        class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <LightBulbIcon class="size-4" /><span>Share feedback</span>
                    </RouterLink>
                    <div class="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                    <RouterLink to="/logout"
                        class="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <ArrowRightStartOnRectangleIcon class="size-4" /><span>Sign out</span>
                    </RouterLink>
                </template>
            </Dropdown>
        </header>



        <TransitionRoot as="template" :show="mobileOpen">
            <Dialog as="div" class="relative z-50 lg:hidden" @close="mobileOpen = false">
                <!-- overlay -->
                <TransitionChild as="template" enter="transition-opacity duration-150" enter-from="opacity-0"
                    enter-to="opacity-100" leave="transition-opacity duration-150" leave-from="opacity-100"
                    leave-to="opacity-0">
                    <div class="fixed inset-0 bg-black/50" />
                </TransitionChild>

                <div class="fixed inset-0 flex">
                    <!-- panel deslizante -->
                    <TransitionChild as="template" enter="transition-transform duration-200 ease-out"
                        enter-from="-translate-x-full" enter-to="translate-x-0"
                        leave="transition-transform duration-200 ease-in" leave-from="translate-x-0"
                        leave-to="-translate-x-full">
                        <DialogPanel
                            class="relative m-2 w-64 max-w-full rounded-2xl bg-zinc-900/95 ring-1 ring-white/10 shadow-xl">
                            <!-- cerrar a la IZQUIERDA -->
                            <button class="absolute left-3 top-3 rounded-md p-2 hover:bg-white/5"
                                @click="mobileOpen = false" aria-label="Close menu">
                                <XMarkIcon class="size-5" />
                            </button>

                            <!-- Brand -->
                            <div class="px-3 pt-12">
                                <RouterLink to="/"
                                    class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-white/5"
                                    @click="mobileOpen = false">
                                    <img :src="userPhoto" alt="" class="size-6 rounded-md" />
                                    <span class="truncate font-semibold">Tailwind Labs</span>
                                </RouterLink>
                            </div>

                            <!-- Search / Inbox -->
                            <nav class="mt-3 space-y-1 px-3">
                                <RouterLink to="/search"
                                    class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5"
                                    @click="mobileOpen = false">
                                    <MagnifyingGlassIcon class="size-4" /><span>Search</span>
                                </RouterLink>
                                <RouterLink to="/inbox"
                                    class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5"
                                    @click="mobileOpen = false">
                                    <InboxIcon class="size-4" /><span>Inbox</span>
                                </RouterLink>
                            </nav>

                            <!-- NAV principal con línea blanca del item activo -->
                            <div class="mt-4 flex-1 overflow-y-auto">
                                <nav class="space-y-1 px-3">
                                    <RouterLink v-for="item in nav" :key="item.to" :to="item.to"
                                        class="relative group flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium hover:bg-white/5"
                                        :class="currentPath === item.to ? 'bg-white/5 text-white' : 'text-zinc-300'"
                                        @click="mobileOpen = false">
                                        <!-- Indicador vertical (línea blanca) -->
                                        <span aria-hidden="true"
                                            class="absolute inset-y-2 -left-4 w-0.5 rounded-full bg-white transition-opacity"
                                            :class="currentPath === item.to ? 'opacity-100' : 'opacity-0'" />
                                        <component :is="item.icon" class="size-4 opacity-80" />
                                        <span class="truncate">{{ item.name }}</span>
                                    </RouterLink>
                                </nav>
                            </div>

                            <!-- Footer -->
                            <nav class="space-y-1 px-3">
                                <RouterLink to="/support"
                                    class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5"
                                    @click="mobileOpen = false">
                                    <QuestionMarkCircleIcon class="size-4" /><span>Support</span>
                                </RouterLink>
                                <RouterLink to="/changelog"
                                    class="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm hover:bg-white/5"
                                    @click="mobileOpen = false">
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
            <div
                class="grow p-6 lg:rounded-lg lg:bg-white lg:p-10 lg:shadow-xs lg:ring-1 lg:ring-zinc-950/5 dark:lg:bg-zinc-900 dark:lg:ring-white/10">
                <div class="mx-auto max-w-6xl text-zinc-950 dark:text-white">
                    <slot />
                </div>
            </div>
        </main>


    </div>
</template>
