// Reads private/<year>.txt, asks for passwords, writes public/letters/<year>.json
import { readFile, writeFile } from 'node:fs/promises'
import { encryptLetter, decryptLetter } from '../src/crypto.js'
import { text } from 'node:stream/consumers'

const piped = process.stdin.isTTY ? null : (await text(process.stdin)).split('\n')
function ask(label) {
  process.stdout.write(label)
  if (piped) return Promise.resolve(piped.shift() ?? '')
  return new Promise((done) => {
    let s = ''
    const on = (chunk) => {
      for (const c of chunk) {
        if (c === '\u0003') process.exit(1)
        if (c === '\r' || c === '\n') {
          process.stdin.off('data', on).setRawMode(false); process.stdin.pause()
          process.stdout.write('\n'); return done(s)
        }
        s = c === '\u007f' || c === '\b' ? s.slice(0, -1) : s + c
      }
    }
    process.stdin.setRawMode(true); process.stdin.setEncoding('utf8'); process.stdin.on('data', on); process.stdin.resume()
  })
}
const only = process.argv[2]
const used = []
for (const id of only ? [only] : ['2027', '2030']) {
  const body = (await readFile(`private/${id}.txt`, 'utf8')).trim()
  const pw = await ask(`Password for ${id} (12+ characters, hidden): `)
  if (pw.length < 12) throw new Error('Too short. Use a passphrase of several random words.')
  if (pw !== (await ask('Repeat it: '))) throw new Error('Passwords do not match.')
  if (used.includes(pw)) throw new Error('Use a different password for each letter.')
  used.push(pw)
  const file = await encryptLetter(body, pw, id)
  if ((await decryptLetter(file, pw, id)) !== body) throw new Error('Self-check failed.')
  await writeFile(`public/letters/${id}.json`, JSON.stringify(file))
  console.log(`\nSaved public/letters/${id}.json`)
}
