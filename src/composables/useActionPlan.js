import { ref } from 'vue'

// Fokus rencana 90 hari yang sedang dipilih; dibagi antara tab rencana dan kotak "Makna bagi sekolah".
export const planIndex = ref(0)

export const setPlan = i => { planIndex.value = i }
