import { ref, onMounted, onBeforeUnmount } from 'vue'

// Menandai tautan nav aktif sesuai bagian yang sedang terlihat, dan menghitung lebar bilah progres scroll.
export function useScrollSpy(hashes) {
  const active = ref(hashes[0])
  const progress = ref('0%')

  function update() {
    const passed = hashes.filter(h => document.querySelector(h).getBoundingClientRect().top < 160)
    let current = passed.at(-1) || hashes[0]
    if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = hashes.at(-1)
    active.value = current
    progress.value = 100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + '%'
  }

  onMounted(() => { addEventListener('scroll', update, { passive: true }); update() })
  onBeforeUnmount(() => removeEventListener('scroll', update))
  return { active, progress }
}
