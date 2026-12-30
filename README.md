# Time capsule

Needs Node 20 or newer.

## Run
    npm install
    npm run dev

## Write and encrypt your letters
1. Create `private/2027.txt` and `private/2030.txt` (the folder is git-ignored). Blank lines separate paragraphs.
2. Run `npm run encrypt` (or `npm run encrypt 2027` for one letter).
3. Commit the two files in `public/letters/`. They replace the old ones.

## Deploy to GitHub Pages
1. In the repo: Settings > Pages > Source: GitHub Actions.
2. Run `git status` and check that `private/` is not listed.
3. Commit everything, including `package-lock.json`, and push to `main`.

Change the date, footer line and unlock time in `src/config.js`.

## Security limits
- The countdown is only a UI restriction. Changing the device clock or editing the code skips it. The password is what protects a letter.
- The encrypted files are public, so anyone can copy them and guess passwords offline, forever. Use 5 or more random words, not names, birthdays or inside jokes others know.
- A forgotten password cannot be recovered. Keep your own backup of the 2030 letter and password somewhere safe until 2030.
- If plain text is ever committed, it stays in git history even after deletion. Start a fresh repository.
- Once opened, the text is visible to that device, its browser extensions and anyone looking.
- Whoever can change the site's code could capture a password. Protect your GitHub account with 2FA.
- Upload via git, not by dragging the folder into github.com, which ignores `.gitignore`.
- Opening letters needs HTTPS or localhost. Testing from a phone via your computer's IP address will not work.
