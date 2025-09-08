# Homebuyer Landing (Vercel‑Ready)

### Quick Start
1. Create a new GitHub repo and add these files.
2. Go to Vercel → New Project → Import GitHub → select this repo → **Deploy**.
3. After deploy, open the live URL Vercel gives you.

### Configure the form endpoint
Open `app/page.jsx` and set `FORM_ACTION` to your form submit URL (Tally, Google Forms `formResponse`, etc.). If you leave it empty, the page runs in demo mode and shows a success screen without sending data anywhere.

### Optional
- Connect a custom domain in Vercel → Project Settings → Domains.
- Add analytics or pixels in `app/layout.jsx`.
