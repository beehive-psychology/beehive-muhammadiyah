// Menyiapkan legacy/ dari tag v1-legacy (situs lama, baca saja). Aman dijalankan berulang.
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync, mkdirSync } from 'node:fs'

const TAG = 'v1-legacy'
execFileSync('git', ['rev-parse', '--verify', `refs/tags/${TAG}`], { stdio: 'ignore' })
if (existsSync('legacy')) rmSync('legacy', { recursive: true, force: true })
mkdirSync('legacy')
const archive = execFileSync('git', ['archive', TAG], { maxBuffer: 1 << 30 })
execFileSync('tar', ['-x', '-C', 'legacy'], { input: archive })
console.log(`legacy/ diisi dari tag ${TAG}`)
