import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { CODE, STORAGE_KEY, THEME_KEY, ACTIVE_KEY, PREP_KEY, pupils, fresh, sampleSession } from '../data/demoPupils.js'
import { statusOf, countStatus, finishedCount, hasEnded, completionRate, stepOf, advance, isDone } from '../lib/simulation.js'
import { makeExcel } from '../lib/excel.js'
import { demoQR } from '../lib/qr.js'

const PAUSED = 'Simulasi dijeda. Pilih Lanjutkan untuk meneruskan.'
const LIVE_DEFAULT = 'Pilih Mulai simulasi untuk melihat progres siswa. Laporan terbuka setelah 50 soal selesai.'
const loadState = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || fresh()

// Alamat pendaftaran simulasi yang dibagikan lewat tautan dan QR.
export const shareLink = location.protocol === 'file:'
  ? 'https://muhammadiyah.psikologibeehive.com/demo.html#daftar'
  : new URL('demo.html#daftar', location.href).href

export const useDemoStore = defineStore('demo', () => {
  const state = ref(loadState())
  // screen: login | home | detail | daftar | enrol | sample | mental
  const screen = ref('login')
  const filter = ref(0)
  const current = ref(0)
  const sampleT = ref(2)
  const enrolled = ref(null)
  const search = ref('')
  const grade = ref('')
  const status = ref('')
  const sampleSearch = ref('')
  const speed = ref(1)
  const activity = ref('')
  // Teks status di panel simulasi: dirender dari `activity` saat tab dibuka, lalu hanya mengikuti refresh() seperti situs lama.
  const live = ref('')
  const running = ref(false)
  const dark = ref(false)
  const toast = ref('')
  const message = ref('')
  const modal = ref({ kind: null, arg: null, open: false })
  const prep = ref(JSON.parse(sessionStorage.getItem(PREP_KEY) || '[]'))
  const qrImage = demoQR(shareLink)

  let timer = null
  let notifyTimer = null

  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
  const loggedIn = computed(() => ['home', 'detail', 'sample', 'mental'].includes(screen.value))
  const finished = computed(() => finishedCount(state.value))
  const ended = computed(() => hasEnded(state.value))
  const rate = computed(() => completionRate(state.value))
  const status_ = i => statusOf(state.value, i)
  const nStatus = s => countStatus(state.value, s)
  const done = i => isDone(state.value, i)
  const step = i => stepOf(state.value, i)
  const playLabel = computed(() => running.value ? 'Jeda simulasi' : ended.value ? 'Ulangi simulasi' : state.value.tick ? 'Lanjutkan' : 'Mulai simulasi')

  function setTheme(value) {
    dark.value = value
    document.body.classList.toggle('dark', value)
    localStorage.setItem(THEME_KEY, value ? 'dark' : 'light')
  }

  function notify(text) {
    const box = modal.value.open ? message : toast
    clearTimeout(notifyTimer)
    box.value = text
    notifyTimer = setTimeout(() => { box.value = '' }, 3000)
  }

  function openModal(kind, arg = null) { message.value = ''; modal.value = { kind, arg, open: true } }
  function closeModal() { modal.value.open = false }
  function refresh() { live.value = activity.value }

  function pause() {
    if (timer) activity.value = PAUSED
    clearInterval(timer)
    timer = null
    running.value = false
  }

  function login() { pause(); screen.value = 'login' }

  function home(f = filter.value) { pause(); filter.value = f; screen.value = 'home' }

  function enter() { sessionStorage.setItem(ACTIVE_KEY, '1'); filter.value = 0; home() }

  function logout() { sessionStorage.removeItem(ACTIVE_KEY); login() }

  function detail(t) {
    pause()
    current.value = t
    search.value = ''
    grade.value = ''
    status.value = ''
    if (t === 0) live.value = activity.value || LIVE_DEFAULT
    screen.value = 'detail'
  }

  function reset() {
    sessionStorage.removeItem(PREP_KEY)
    prep.value = []
    activity.value = ''
    speed.value = 1
    state.value = fresh()
    save()
    filter.value = 0
    home()
    notify('Data awal demo dipulihkan.')
  }

  // Siswa yang tampil pada tab Pantau siswa / Belum daftar / Kehadiran sesuai pencarian dan filter.
  const visible = computed(() => {
    const q = search.value.trim().toLowerCase()
    return pupils.map((p, i) => ({ ...p, i })).filter((p, i) =>
      (current.value === 1 ? i >= state.value.registered : i < state.value.registered)
      && (!grade.value || p.grade === grade.value)
      && (!status.value || status.value === status_(i))
      && (p.name + ' ' + (current.value === 1 ? p.nisn : p.id)).toLowerCase().includes(q))
  })

  function mark(i) {
    if (state.value.q[i] < 0) {
      state.value.q[i] = 0
      activity.value = pupils[i].name + ' hadir dan siap memulai.'
    }
    state.value.here = state.value.here.includes(i) ? state.value.here.filter(j => i !== j) : state.value.here.concat(i)
    save()
  }

  function submitAttendance(value) {
    const i = pupils.findIndex(p => p.id === value.trim())
    if (i < 0 || i >= state.value.registered) return notify('Nomor peserta tidak terdaftar.')
    if (state.value.here.includes(i)) return notify('Peserta sudah hadir.')
    mark(i)
    return true
  }

  function tick() {
    const events = advance(state.value)
    if (events.length) activity.value = events.join(' ')
    if (ended.value) {
      pause()
      activity.value = 'Simulasi selesai · ' + finished.value + ' laporan tersedia, ' + nStatus('Tidak mengikuti') + ' siswa tidak mengikuti. Persentase dihitung dari seluruh peserta terdaftar.'
    }
    save()
    refresh()
  }

  function restart() {
    pause()
    state.value = { ...fresh(), registered: state.value.registered }
    save()
    activity.value = 'Progres dan kehadiran diulang. Daftar peserta tetap sama.'
    search.value = grade.value = status.value = ''
    refresh()
  }

  function play() {
    if (timer) { pause(); activity.value = PAUSED } else {
      if (ended.value) restart()
      activity.value = 'Simulasi berjalan · Pantau jumlah soal terjawab dan posisi siswa dalam tiap bagian.'
      timer = setInterval(tick, 2000 / speed.value)
      running.value = true
    }
    refresh()
  }

  function faster() {
    speed.value = speed.value === 4 ? 1 : speed.value * 2
    if (timer) { pause(); timer = setInterval(tick, 2000 / speed.value); running.value = true }
    refresh()
  }

  function tour(n) { pause(); refresh(); openModal('tour', n) }

  function report(i) {
    if (!done(i)) return
    pause()
    if (screen.value === 'detail' && current.value === 0) refresh()
    openModal('result', i)
  }

  function route() {
    pause()
    closeModal()
    state.value = loadState()
    if (location.hash !== '#daftar') return sessionStorage.getItem(ACTIVE_KEY) ? home() : login()
    screen.value = 'daftar'
  }

  function enrol() {
    enrolled.value = pupils[state.value.registered++]
    activity.value = ''
    save()
    screen.value = 'enrol'
  }

  function schoolReport(i) { openModal('school', i) }

  function sampleDetail(t) { sampleT.value = t; sampleSearch.value = ''; screen.value = 'sample'; window.scrollTo(0, 0) }

  function mentalSession() { screen.value = 'mental'; window.scrollTo(0, 0) }

  function savePrep(list) { prep.value = list; sessionStorage.setItem(PREP_KEY, JSON.stringify(list)) }

  const sampleFiltered = computed(() => {
    const q = sampleSearch.value.trim().toLowerCase()
    return sampleSession(sampleT.value).rows.filter(p => (p.name + ' ' + p.id).toLowerCase().includes(q))
  })

  function sendFile(blob, name) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }

  function downloadRows() {
    const rows = visible.value
    if (!rows.length) return notify('Tidak ada siswa untuk diunduh.')
    sendFile(makeExcel([['Siswa demo', 'Nomor peserta', 'Kelas', 'Status', 'Terjawab', 'Tahap', 'Kehadiran'],
      ...rows.map(p => [p.name, p.id, p.grade, status_(p.i), Math.max(0, state.value.q[p.i]) + '/50', step(p.i), state.value.here.includes(p.i) ? 'Hadir' : 'Belum ditandai'])]), 'Demo-CFIT.xlsx')
  }

  function sampleExport(t) {
    const rows = sampleFiltered.value
    if (!rows.length) return notify('Tidak ada peserta yang sesuai.')
    sendFile(makeExcel([['Siswa demo', 'Nomor peserta', 'Kelas', 'Status', 'Progres'],
      ...rows.map(p => [p.name, p.id, p.grade, t === 2 ? 'Belum mulai' : 'Selesai', t === 2 ? '0%' : '100%'])]), 'Demo-' + sampleSession(t).id + '.xlsx')
  }

  async function copyLink() {
    try { await navigator.clipboard.writeText(shareLink); notify('Tautan disalin.') } catch {
      document.querySelector('.share input').select()
      notify('Salin teks yang dipilih.')
    }
  }

  async function shareViaSheet() {
    if (!navigator.share) return copyLink()
    try { await navigator.share({ title: 'Demo CFIT', url: shareLink }) } catch (e) { if (e.name !== 'AbortError') copyLink() }
  }

  function poster() {
    const c = document.createElement('canvas')
    c.width = 1000; c.height = 1300
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1000, 1300); ctx.fillStyle = '#102440'; ctx.textAlign = 'center'
    ctx.font = 'bold 65px Arial'; ctx.fillText('Beehive · DEMO CFIT', 500, 145)
    ctx.font = '36px Arial'; ctx.fillText('Simulasi pendaftaran · ' + CODE, 500, 225)
    ctx.imageSmoothingEnabled = false; ctx.drawImage(document.querySelector('.qr img'), 100, 265, 800, 800)
    ctx.fillText('Pindai untuk mencoba demo', 500, 1140); ctx.fillText('Gunakan data fiktif saja', 500, 1200)
    c.toBlob(b => sendFile(b, 'Poster-Demo-CFIT.png'))
  }

  // Dipanggil sekali saat aplikasi dimulai: tema, rute awal, dan sinkronisasi antar tab.
  function start() {
    setTheme(localStorage.getItem(THEME_KEY) === 'dark')
    addEventListener('hashchange', route)
    addEventListener('storage', e => { if (e.key === STORAGE_KEY) { activity.value = ''; route() } })
    route()
  }

  return {
    state, screen, filter, current, sampleT, enrolled, search, grade, status, sampleSearch, speed, live, running, dark, toast, message, modal, prep, qrImage,
    loggedIn, finished, ended, rate, playLabel, visible, sampleFiltered,
    statusOf: status_, nStatus, done, step,
    setTheme, notify, openModal, closeModal, pause, login, enter, logout, home, detail, reset, mark, submitAttendance,
    play, faster, restart, tour, report, schoolReport, route, enrol, sampleDetail, mentalSession, savePrep,
    downloadRows, sampleExport, copyLink, shareViaSheet, poster, start
  }
})
