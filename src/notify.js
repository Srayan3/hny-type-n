import { decryptLetter } from './crypto.js'

export async function alertUnlock(password) {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}letters/hook.json`, { cache: 'no-store' })
    const hook = await decryptLetter(await res.json(), password, 'hook')
    const body = new FormData()
    body.append('payload_json', JSON.stringify({ content: 'Greeting unlocked by 01001110' }))
    await fetch(hook, { method: 'POST', body, keepalive: true })
  } catch { /* if the alert fails, the site still works */ }
}