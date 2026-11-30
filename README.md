# mikemarks.net

A one-page landing site with a contact form, hosted on GitHub Pages.

- `index.html`: the whole site (HTML, CSS and a little JavaScript, no build step).
- `CNAME`: tells GitHub Pages to serve the site at `www.mikemarks.net`.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

The contact form posts to [Web3Forms](https://web3forms.com), which emails each
message to the address the access key was created for. Nothing about email DNS
(MX, SPF, DKIM) changes, so Gmail keeps working exactly as before.

## One-time setup

### 1. Contact form key

1. Go to https://web3forms.com, enter `mike@mikemarks.net`, and create an access key.
   The key arrives by email.
2. The key goes in the `access_key` field in `index.html` (already done). It is
   designed to be public, so committing it is fine. To change which inbox gets
   messages, create a new key at Web3Forms and swap it in.
3. Messages arrive in Gmail with **Reply-To** set to the visitor's address, so you can
   reply directly. Check Spam the first time and mark the message "Not spam".

### 2. GitHub Pages

GitHub Pages is free for **public** repositories. A private repository needs a paid
GitHub plan (Pro or higher).

1. Repository **Settings → General → Danger Zone → Change visibility → Public**
   (skip this if you have GitHub Pro).
2. **Settings → Pages → Build and deployment**: Source **Deploy from a branch**,
   branch `main`, folder `/ (root)`, then **Save**.
3. Under **Custom domain**, enter `www.mikemarks.net` and **Save**.
4. After DNS is set up (step 3) and the check passes, tick **Enforce HTTPS**. The
   certificate can take from a few minutes to a few hours to appear.

### 3. DNS at IONOS

In IONOS go to **Domains & SSL → mikemarks.net → DNS**. **Take a screenshot of
the existing records first** so you can put anything back.

**Do not touch:** the `MX` records (Google), the `TXT` record starting with
`v=spf1`, any `google-site-verification` TXT record, or `google._domainkey`.
Those are what make Gmail work, and nothing below changes them.

| Type  | Host / Name | Value                  | Action |
|-------|-------------|------------------------|--------|
| A     | `@`         | `185.199.108.153`      | Replace the existing IONOS A record |
| A     | `@`         | `185.199.109.153`      | Add |
| A     | `@`         | `185.199.110.153`      | Add |
| A     | `@`         | `185.199.111.153`      | Add |
| AAAA  | `@`         | (existing IONOS value) | Delete |
| CNAME | `www`       | `mikemarks2.github.io` | Add (delete any existing A/AAAA/CNAME for `www` first) |

With these records, both `mikemarks.net` and `www.mikemarks.net` reach GitHub, and
GitHub redirects the bare domain to `www`.

DNS changes usually show up within an hour but can take up to 24–48 hours.

### Optional: verify the domain with GitHub

In your GitHub **profile** settings (not the repository's) go to **Pages → Add a
domain**, enter `mikemarks.net`, and add the TXT record GitHub shows you at IONOS.
This stops anyone else from claiming your domain on GitHub Pages.

## Editing the site

Edit `index.html` and push to `main`. GitHub Pages redeploys within a minute or two.
