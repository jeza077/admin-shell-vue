import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const STORAGE_KEY = 'theme-preference' // 'light' | 'dark' | 'system'
let animTimer = null // para la clase .theme-anim

export function useTheme() {
  const theme = ref(localStorage.getItem(STORAGE_KEY) || 'system')
  const mql = window.matchMedia('(prefers-color-scheme: dark)')

  function isDarkNow(pref) {
    return pref === 'dark' || (pref === 'system' && mql.matches)
  }

  function apply(pref) {
    const root = document.documentElement
    const dark = isDarkNow(pref)

    // alterna la clase que Tailwind v4 usa vía @custom-variant
    root.classList.toggle('dark', dark)

    // ayuda a UI nativa (scrollbars, selects…)
    root.style.colorScheme = dark ? 'dark' : 'light'
  }

  // ——————————— EXTRAS ———————————

  // Transición suave sólo durante el toggle (no en el primer render)
  function withAnimation(fn) {
    const root = document.documentElement
    root.classList.add('theme-anim')
    try { fn() } finally {
      clearTimeout(animTimer)
      animTimer = setTimeout(() => root.classList.remove('theme-anim'), 220)
    }
  }

  // Sincroniza cambios desde otras pestañas
  function onStorage(e) {
    if (e.key !== STORAGE_KEY) return
    const next = e.newValue || 'system'
    theme.value = next
    withAnimation(() => apply(next))
  }

  // ————————————————————————————————

  function set(next) {
    theme.value = next
    localStorage.setItem(STORAGE_KEY, next)
    withAnimation(() => apply(next)) // ← aplica de inmediato con animación breve
  }

  function onSystemChange() {
    if (theme.value === 'system') apply('system')
  }

  onMounted(() => {
    apply(theme.value)                     // primer render (sin animación)
    // media query listener (seguir tema del SO cuando prefiera "system")
    if (mql.addEventListener) mql.addEventListener('change', onSystemChange)
    else mql.addListener(onSystemChange)

    // sincroniza entre pestañas
    window.addEventListener('storage', onStorage)
  })

  onBeforeUnmount(() => {
    if (mql.removeEventListener) mql.removeEventListener('change', onSystemChange)
    else mql.removeListener(onSystemChange)

    window.removeEventListener('storage', onStorage)
    clearTimeout(animTimer)
  })

  const resolved = computed(() => (isDarkNow(theme.value) ? 'dark' : 'light'))

  return { theme, resolved, set }
}
