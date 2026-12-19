import { ref, onMounted, onBeforeUnmount } from 'vue'

// Menandai tautan nav aktif sesuai bagian yang sedang terlihat, dan menghitung lebar bilah progres scroll.
// Elemen dicari sekali saat mount dan pembaruan dibatasi satu kali per frame, supaya scroll tidak memaksa layout berulang.
export function useScrollSpy(hashes) {
  const active = ref(hashes[0])
  const progress = ref('0%')
  let sections = []
  let queued = false

  function update() {
    queued = false
    const passed = sections.filter(s => s.el.getBoundingClientRect().top < 160)
    let current = passed.at(-1)?.hash || hashes[0]
    if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = hashes.at(-1)
    active.value = current
    progress.value = 100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + '%'
  }

  function onScroll() {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }

  onMounted(() => {
    sections = hashes.map(hash => ({ hash, el: document.querySelector(hash) }))
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll, { passive: true })
    update()
  })
  onBeforeUnmount(() => {
    removeEventListener('scroll', onScroll)
    removeEventListener('resize', onScroll)
  })
  return { active, progress }
}
