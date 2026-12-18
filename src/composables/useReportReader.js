import { reactive, computed } from 'vue'

const base = import.meta.env.BASE_URL
const groupOf = id => (id === 'MHCU' ? 'mhcu' : 'sma')

export const assetUrl = (id, page) => `${base}laporan/${groupOf(id)}/${id}${page ? '-' + page + '.webp' : '.pdf'}`
export const coverUrl = id => `${base}laporan/cover/${id}.webp`

export const reader = reactive({ id: null, page: 1, zoom: 100, opened: 0 })

export const lastPage = computed(() => (reader.id === 'MHCU' ? 4 : 5))

export function openReport(id) {
  reader.id = id
  reader.page = 1
  reader.zoom = 100
  reader.opened++
}

export function movePage(delta) {
  reader.page = Math.max(1, Math.min(lastPage.value, reader.page + delta))
}

export function magnify(delta) {
  reader.zoom = Math.max(50, Math.min(250, reader.zoom + delta))
}

// Mencetak semua halaman contoh laporan: halaman ditaruh sementara di <body>, lalu dibersihkan setelah cetak.
export async function printSample() {
  const id = reader.id
  const pages = document.createElement('div')
  pages.id = 'printSample'
  for (let j = 1; j <= lastPage.value; j++) {
    const img = new Image()
    img.src = assetUrl(id, j)
    pages.append(img)
  }
  try {
    await Promise.all([...pages.children].map(img => img.decode()))
  } catch {
    return window.open(assetUrl(id), '_blank')
  }
  document.body.append(pages)
  window.addEventListener('afterprint', () => pages.remove(), { once: true })
  window.print()
}
