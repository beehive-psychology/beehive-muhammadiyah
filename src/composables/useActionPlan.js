import { ref } from 'vue'

// Fokus rencana 90 hari yang sedang dipilih; dibagi antara tab rencana dan kotak "Makna bagi sekolah".
export const planIndex = ref(0)

// Animasi ganti rencana hanya berjalan setelah pengguna mengganti fokus, bukan saat halaman pertama dimuat.
export const planTouched = ref(false)

export const setPlan = i => {
  if (i !== planIndex.value) planTouched.value = true
  planIndex.value = i
}
