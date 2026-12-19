import { onMounted, onBeforeUnmount } from 'vue'

// Animasi masuk saat scroll: satu IntersectionObserver untuk semua bagian laporan, tanpa listener scroll.
// Kelas `rv` menyembunyikan isi bagian sampai `in` dipasang (sekali, lalu bagian dilepas dari pengamatan).
// Dilewati bila pengguna meminta gerak dikurangi; tampilan dan cetak tetap utuh karena kelas tidak pernah dipasang.
export function useReveal(selector = 'main > section', charts = '.columns') {
  let observer, chartObserver

  onMounted(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('in')
        e.target.dispatchEvent(new Event('reveal'))
        observer.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -12% 0px' })
    document.querySelectorAll(selector).forEach(el => {
      // Bagian yang sudah lewat (mis. halaman dibuka lewat #tautan) langsung tampil tanpa animasi.
      if (el.getBoundingClientRect().top < 0) return
      el.classList.add('rv')
      observer.observe(el)
    })
    // Grafik di dalam bagian yang panjang dipicu sendiri saat ±sepertiganya terlihat, bukan saat bagiannya mulai tampil.
    chartObserver = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('in')
        e.target.dispatchEvent(new Event('reveal'))
        chartObserver.unobserve(e.target)
      }
    }, { threshold: 0.35 })
    document.querySelectorAll(charts).forEach(el => {
      if (el.getBoundingClientRect().bottom < 0) return
      el.classList.add('rv')
      chartObserver.observe(el)
    })
  })

  onBeforeUnmount(() => { observer?.disconnect(); chartObserver?.disconnect() })
}
