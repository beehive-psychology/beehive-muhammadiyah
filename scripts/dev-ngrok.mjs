// Menjalankan dev server Vite dan tunnel ngrok sekaligus; Ctrl+C menghentikan keduanya.
import { spawn } from 'node:child_process'

const port = process.env.PORT || '5173'
const children = []

function jalankan(nama, perintah, args) {
  const anak = spawn(perintah, args, { stdio: 'inherit', shell: true })
  anak.on('exit', kode => {
    console.log(`[${nama}] berhenti (kode ${kode})`)
    berhenti(kode ?? 1)
  })
  children.push(anak)
}

let sedangBerhenti = false
function berhenti(kode = 0) {
  if (sedangBerhenti) return
  sedangBerhenti = true
  for (const anak of children) {
    if (process.platform === 'win32') spawn('taskkill', ['/pid', String(anak.pid), '/t', '/f'], { stdio: 'ignore' })
    else anak.kill('SIGTERM')
  }
  setTimeout(() => process.exit(kode), 500)
}

process.on('SIGINT', () => berhenti(0))
process.on('SIGTERM', () => berhenti(0))

jalankan('vite', 'npx', ['vite', '--port', port, '--strictPort'])
setTimeout(() => jalankan('ngrok', 'ngrok', ['http', port, '--host-header=rewrite']), 2500)
