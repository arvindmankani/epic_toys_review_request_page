# Epic Toys — Review Page (setup guide)

A simple page that asks customers to rate you.
**4★ and up** → sent to your Google review box.
**Below 4★** → asked for private feedback that only you see (never goes to Google).

You don't need to code. Just follow the steps below in order.

---

## The files
| File | What it is |
|------|------------|
| `index.html` | the page |
| `styles.css` | the look (Epic Toys branding) |
| `app.js` | the logic — **don't edit** |
| `config.js` | **the only file you edit** (your settings) |
| `logo.png` | your logo |

---

## STEP 1 — Turn on feedback logging (2 minutes)

So you can read every rating and comment:

1. Go to **https://web3forms.com** and click **"Create your Access Key."**
2. Type the email where you want feedback delivered (e.g. your store email).
3. Web3Forms emails you an **Access Key** (a long code).
4. Open `config.js`, find this line:
   ```
   WEB3FORMS_ACCESS_KEY: "PASTE-YOUR-WEB3FORMS-KEY-HERE",
   ```
   Replace the text between the quotes with your key. Save the file.

That's it — every rating + comment now lands in your inbox and in the free Web3Forms dashboard.

> **Prefer a Google Sheet?** You already work with n8n and Sheets. Leave the
> Web3Forms key empty and instead paste your webhook URL into
> `CUSTOM_WEBHOOK_URL` in `config.js`. The page sends a JSON POST with:
> `rating`, `outcome`, `comment`, `name`, `phone`, `submitted_at`.

Your Google review link is **already set to your store** — no change needed.

---

## STEP 2 — Put it online with Vercel (all clicks, no terminal)

The easy route is through GitHub, then Vercel. Both are free.

**A. Upload the files to GitHub**
1. Make a free account at **https://github.com** and click **New repository**.
2. Name it `epic-toys-review`, keep it Public, click **Create repository**.
3. On the next page click **"uploading an existing file"**.
4. Drag **all 5 files** (`index.html`, `styles.css`, `app.js`, `config.js`, `logo.png`) into the box. Click **Commit changes**.

**B. Deploy on Vercel**
1. Go to **https://vercel.com** → **Sign up** → **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find `epic-toys-review` in the list and click **Import**.
4. Leave every setting as-is (it's a plain static site — no framework, no build command). Click **Deploy**.
5. After ~30 seconds you'll get a live link like `epic-toys-review.vercel.app`. Open it and test it.

> **To change anything later** (e.g. a new key), edit `config.js` on GitHub
> (pencil icon → edit → Commit). Vercel redeploys automatically in seconds.

---

## STEP 3 — Connect your Hostinger domain

Decide the address you want, e.g. `review.yourdomain.com` (a subdomain is
tidiest so it doesn't touch your main site).

**In Vercel**
1. Open your project → **Settings → Domains**.
2. Type your domain (e.g. `review.yourdomain.com`) → **Add**.
3. Vercel shows you the exact **DNS record** to create. **Use the values Vercel
   shows you** — they occasionally change, so copy them exactly. It's usually:
   - a **CNAME** record for a subdomain (like `review`) →
     `cname.vercel-dns.com`
   - or, for a bare domain (`yourdomain.com`), an **A** record to the IP Vercel
     displays.

**In Hostinger**
1. Log in → **Domains** → your domain → **DNS / Nameservers** (or **DNS Zone**).
2. Click **Add record** and enter exactly what Vercel showed:
   - Type: `CNAME` (for a subdomain) — Name: `review` — Target:
     `cname.vercel-dns.com` — TTL: default.
3. Save. Go back to Vercel; within a few minutes to an hour it flips to
   **"Valid Configuration"** and your page is live on your own domain
   (Vercel adds the HTTPS padlock automatically).

Now print your existing store QR code, or make a new one pointing at
`review.yourdomain.com`, and put it at the counter.

---

## About Google reviews — two things worth knowing

**1. Google can't be pre-filled.** Google does **not** allow a link to
pre-select the stars or auto-type the review text — that's a Google
restriction, not a limit of this page. So the page does the next best thing:
it **copies the customer's words to their clipboard** and opens the Google
review box, with a hint to *paste and tap their stars*. One tap for them.

**2. The 4★ gate — your choice to make.** Sending only happy customers to
Google (and keeping unhappy ones private) is called *review gating*. It's very
common, but it's technically **against Google's review policy**, and a listing
can in theory be flagged for it. You have two modes in `config.js`:

- `GATE_REVIEWS: true` → what you asked for (only 4★+ reach Google).
- `GATE_REVIEWS: false` → everyone *can* post to Google, but you still capture
  their private note first. This is the policy-safe version.

It's set to `true` as you requested. Flip it to `false` any time if you'd
rather stay fully within Google's rules. Either way, you keep collecting
private feedback.

---

Questions or tweaks (colours, wording, extra fields) — just ask.
