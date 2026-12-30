// Shared by the browser and tools/encrypt.mjs (AES-256-GCM, PBKDF2-SHA-256)
export const ITERATIONS = 600000
const enc = new TextEncoder()
const b64 = (u) => btoa(Array.from(u, (c) => String.fromCharCode(c)).join(''))
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

async function key(password, salt, usage) {
  const base = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
    base, { name: 'AES-GCM', length: 256 }, false, [usage])
}
const params = (iv, id) => ({ name: 'AES-GCM', iv, additionalData: enc.encode('letter-' + id) })

export async function encryptLetter(text, password, id) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  // Pad to 4 KB blocks so the file size says little about the letter's length
  const raw = enc.encode(text)
  const padded = new Uint8Array(Math.ceil((raw.length + 1) / 4096) * 4096)
  padded.set(raw)
  const data = await crypto.subtle.encrypt(params(iv, id), await key(password, salt, 'encrypt'), padded)
  return { v: 1, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) }
}
export async function decryptLetter(file, password, id) {
  const k = await key(password, unb64(file.salt), 'decrypt')
  const out = await crypto.subtle.decrypt(params(unb64(file.iv), id), k, unb64(file.data)) // throws if wrong or tampered
  return new TextDecoder().decode(out).replace(/\0+$/, '')
}
