export const persen = (n, total) => (100 * n / total).toFixed(1).replace('.', ',')

export const pad = n => String(n).padStart(2, '0')

export const angkaId = n => n.toLocaleString('id-ID')
