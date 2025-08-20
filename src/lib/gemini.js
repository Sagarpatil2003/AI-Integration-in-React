export const formatTime = ts => {
try {
const d = new Date(ts)
const h = String(d.getHours()).padStart(2, '0')
const m = String(d.getMinutes()).padStart(2, '0')
return `${h}:${m}`
} catch (_) {
return ''
}
}