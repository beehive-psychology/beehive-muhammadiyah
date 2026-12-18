import { describe, it, expect, beforeAll } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import vm from 'node:vm'
import { schools, counts, tests, registered, iq } from '../../src/data/schools.js'
import { interests } from '../../src/data/interests.js'
import { sdq } from '../../src/data/sdq.js'
import { persen } from '../../src/lib/format.js'

const LEGACY = 'legacy/data.js'

// legacy/ dibuat dengan `npm run legacy:prepare`; tes dilewati bila belum ada.
describe.skipIf(!existsSync(LEGACY))('data baru sama dengan data.js situs lama', () => {
  let lama
  beforeAll(() => {
    lama = vm.runInNewContext(`${readFileSync(LEGACY, 'utf8')}\n;({schools,counts,tests,registered,iq,interests,sdq,persen})`)
  })

  it('larik data identik', () => {
    expect(schools).toEqual(lama.schools)
    expect(counts).toEqual(lama.counts)
    expect(tests).toEqual(lama.tests)
    expect(registered).toEqual(lama.registered)
    expect(iq).toEqual(lama.iq)
    expect(interests).toEqual(lama.interests)
    expect(sdq).toEqual(lama.sdq)
  })

  it('persen menghasilkan keluaran yang sama untuk semua pasangan data', () => {
    for (const row of counts) {
      const total = row.reduce((a, b) => a + b, 0)
      for (const n of row) if (total) expect(persen(n, total)).toBe(lama.persen(n, total))
    }
  })
})
