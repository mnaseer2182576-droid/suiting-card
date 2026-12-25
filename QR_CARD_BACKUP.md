# ISLAMABAD SUITING CLOTH & TAILORS — Live Digital Card Backup & Reference

> **Snapshot Reference Only** — This document mirrors the exact finalized static GitHub Pages build located at [docs/index.html](index.html) and [docs/logo.png](logo.png). Do **not** alter `docs/index.html` or `docs/logo.png` unless intentionally updating the live card.

---

## 1. Live URL & Permanent QR Code Target

- **Live GitHub Pages URL (Permanent QR Target):**
  `https://mnaseer2182576-droid.github.io/islamabad-suiting-card/`
- **Important QR Rule:**
  The printed counter standee, pocket cards, posters, and WhatsApp-shared QR code **must point directly to this live HTTPS URL** — **NOT** a bank/Raast transaction QR (`000201...`, `raast://`, or raw phone number) and **NOT** `localhost` / `http://`.
- **What Scanning Does:**
  Opens this digital business card in the customer's mobile browser so **WhatsApp Chat**, **Call Now (`+923156240440`)**, **Google Maps**, the **Roman Urdu toggle**, and **Tap to Copy details** (`Raast ID: 03156240440` / `Account Title: MUHAMMAD SHEHZAD`) all work normally.

---

## 2. Exact File Snapshot & Integrity Hashes

Captured directly from `d:\Sites\QR Code\docs\` on `2026-12-25`:

| File | Size | Lines | SHA-256 Checksum |
| --- | ---: | ---: | --- |
| `docs/index.html` | `65,289` bytes | `1,916` | `62F1747F38501917D3A3B302CB7D71688D7AAF888D51ABE441F03874D24D4C2E` |
| `docs/logo.png` | `221,854` bytes | — | `D07C72E19EC15A5D6F2DDF5FB6827B2F716AC077A2A192122144E0BF871F74EA` |
| `docs/.nojekyll` | `0` bytes | `0` | Prevents Jekyll processing on GitHub Pages |

- **Self-Contained:** `docs/index.html` has **zero PHP dependencies** and inlines all CSS and JavaScript directly inside the HTML file.
- **Logo Fallback Chain:** Loads `./logo.png` first; falls back once to `./assets/logo.png` if missing; otherwise hides the image cleanly with **no** duplicate text, extra badge, or overlapping fallback monogram.

---

## 3. Exact Finalized Card Content & Structure

### Visual Theme & Typography
- **Background / Card:** Deep midnight navy gradient (`#0b1626` → `#091322` → `#060e19`) with dark translucent surface panels (`rgba(11, 22, 38, 0.86)`) and antique gold borders (`#d5b254` / `#e9cf7f`).
- **Fonts:** `Cinzel` (display title), `Cormorant Garamond` (italic slogan), `Plus Jakarta Sans` (UI/body), with instant system fallbacks.
- **Default Load Rule:** Always loads in **English** (`lang="en"`, `dir="ltr"`) with **no** `localStorage`, `sessionStorage`, or cookie persistence.
- **Direction Rule:** Keeps `dir="ltr"` in both English (`lang="en"`) and Roman Urdu (`lang="ur-Latn"`).

### Section-by-Section Mirror (English & Roman Urdu)

| Section | English (Default on Load) | Roman Urdu (After Toggle) | Target / Behavior |
| --- | --- | --- | --- |
| **Header Badge** | `Digital Card` (styled uppercase `DIGITAL CARD`) | `Digital Card` | Top-left pill indicator with gold dot |
| **Language Toggle** | Button reads **`Roman Urdu`** (`aria-pressed="false"`) | Button reads **`English`** (`aria-pressed="true"`) | Top-right pill; resets to English on reload |
| **Logo** | Clean gold button-dot `iS` mark (`./logo.png`, `124×124`, `object-fit: contain`) | Same | Zero overlap, zero extra badge, no `::before`/`::after` |
| **Brand Title** | `ISLAMABAD SUITING` / `CLOTH & TAILORS` | `ISLAMABAD SUITING` / `CLOTH & TAILORS` | Centered two-line gold gradient `<h1>` |
| **Tagline** | `Crafted to Fit Your Presence.` | `Aap ki maujoodgi ke mutabiq tarasha gaya.` | Directly beneath main heading, followed by gold flourish |
| **WhatsApp Action** | `WhatsApp Chat` — `Direct Chat & Orders` | `WhatsApp Raabta` — `Orders aur Maloomat` | Opens `https://wa.me/923156240440?text=...` in new tab (`rel="noopener noreferrer"`) |
| **Call Action** | `Call Now` — `+923156240440` | `Abhi Call Karein` — `+923156240440` | `tel:+923156240440` |
| **Shop Location** | `Shop Location` — `Commercial Market, Satellite Town, Rawalpindi` — `Open on Google Maps` | `Dukaan Ki Location` — `Commercial Market, Satellite Town, Rawalpindi` — `Google Maps Par Kholein` | Opens `https://maps.app.goo.gl/9QxwB26p9ZD1EZGFA?g_st=awb` in new tab |
| **Social Media** | `Our Social Media`: `Facebook`, `Instagram`, `TikTok`, `YouTube` | `Hamara Social Media`: `Facebook`, `Instagram`, `TikTok`, `YouTube` | 4 clean gold circle icons; disabled `<button disabled>` while URLs are unset (no `SOON`/`JALD` sub-labels) |
| **Payment Information** | `Payment Information` + header button **`Tap to Copy details`** (`Copied!` / toast `Copied to clipboard!` for 2s) | `Adaigi Ki Maloomat` + header button **`Copy Karein`** (`Copy ho gaya!` / toast `Raast details copy ho gayin!` for 2s) | Shows **only** `Raast ID: 03156240440` and `Account Title: MUHAMMAD SHEHZAD` (no Bank/Account Number rows, no disclaimer note) |
| **Footer** | `Custom Made Tailoring & Fine Suiting` / `ISLAMABAD SUITING CLOTH & TAILORS` | `Khaas Silai Aur Umda Suiting` / `ISLAMABAD SUITING CLOTH & TAILORS` | Centered below compact gold flourish |

### Exact Action Links & Copy Payload

- **WhatsApp (English mode):**
  `https://wa.me/923156240440?text=Assalam-o-Alaikum%2C%20I%20visited%20your%20digital%20business%20card%20and%20would%20like%20to%20inquire%20about%20tailoring%20%2F%20suiting.`
- **WhatsApp (Roman Urdu mode):**
  `https://wa.me/923156240440?text=Assalam-o-Alaikum%2C%20maine%20aap%20ka%20digital%20card%20dekha%20hai%20aur%20silai%20%2F%20suiting%20ke%20baare%20mein%20maloomat%20chahta%20hoon.`
- **Call Now:**
  `tel:+923156240440`
- **Google Maps:**
  `https://maps.app.goo.gl/9QxwB26p9ZD1EZGFA?g_st=awb`
- **Exact Clipboard Payload (`Tap to Copy details` / `Copy Karein`):**
  ```text
  Raast ID: 03156240440
  Account Title: MUHAMMAD SHEHZAD
  ```

---

## 4. Key Structural Snapshot from `docs/index.html`

> Full file (`1,916` lines, `65,289` bytes, SHA-256 `62F1747F38501917D3A3B302CB7D71688D7AAF888D51ABE441F03874D24D4C2E`) is stored directly at [docs/index.html](index.html). Below is the clean core markup snapshot for quick inspection or restore verification.

```html
<!-- Header -->
<header class="card-topbar">
    <div class="topbar-badge">
        <span class="badge-dot" aria-hidden="true"></span>
        <span data-i18n-text="cardLabel">Digital Card</span>
    </div>
    <button type="button" id="langToggleBtn" class="lang-toggle"
            aria-label="Switch language to Roman Urdu" aria-pressed="false">
        <span id="langToggleText">Roman Urdu</span>
    </button>
</header>

<!-- Hero Logo, Brand Name & Slogan -->
<section class="hero-section">
    <div class="logo-frame">
        <img id="brandLogo" src="./logo.png"
             alt="ISLAMABAD SUITING CLOTH &amp; TAILORS Logo"
             class="brand-logo" width="124" height="124" decoding="async">
    </div>
    <h1 class="brand-name">
        <span data-i18n-text="brandLine1">ISLAMABAD SUITING</span>
        <span data-i18n-text="brandLine2">CLOTH &amp; TAILORS</span>
    </h1>
    <p class="brand-slogan" data-i18n-text="slogan">Crafted to Fit Your Presence.</p>
</section>

<!-- Contact Actions -->
<a id="whatsappAction" href="https://wa.me/923156240440?text=..." target="_blank" rel="noopener noreferrer">
    WhatsApp Chat — Direct Chat &amp; Orders
</a>
<a href="tel:+923156240440">Call Now — +923156240440</a>

<!-- Shop Location -->
<h2>Shop Location</h2>
<a href="https://maps.app.goo.gl/9QxwB26p9ZD1EZGFA?g_st=awb" target="_blank" rel="noopener noreferrer">
    Open on Google Maps
</a>
<p class="ref-loc-address">Commercial Market, Satellite Town, Rawalpindi</p>

<!-- Social Media (4 disabled buttons until real URLs are added) -->
<h2>Our Social Media</h2>
<!-- Facebook | Instagram | TikTok | YouTube -->

<!-- Payment Information -->
<h2>Payment Information</h2>
<button type="button" id="copyPaymentBtn"
        data-copy-text="Raast ID: 03156240440&#10;Account Title: MUHAMMAD SHEHZAD"
        data-has-details="true">Tap to Copy details</button>
<dl class="ref-ledger">
    <dt>Raast ID:</dt><dd class="mono-val">03156240440</dd>
    <dt>Account Title:</dt><dd>MUHAMMAD SHEHZAD</dd>
</dl>

<!-- Footer -->
<footer>
    <p class="footer-line-1">Custom Made Tailoring &amp; Fine Suiting</p>
    <p class="footer-line-2">ISLAMABAD SUITING CLOTH &amp; TAILORS</p>
</footer>
```

### Restore Checklist (If Live Card Is Ever Overwritten)
1. Compare SHA-256 of `docs/index.html` and `docs/logo.png` against Section 2 above.
2. Confirm `<div class="logo-frame">` contains **only** `<img id="brandLogo" src="./logo.png" ...>` with **no** `#logoFallback` element or `.logo-fallback` CSS rule.
3. Confirm `navigator.clipboard.writeText()` + hidden `<textarea>` `document.execCommand('copy')` fallback both remain in the inline `<script>`.
4. Confirm zero `localStorage`, `sessionStorage`, or cookie persistence exists for the language toggle.

---

## 5. GitHub Pages Deployment & QR Scan Verification Checklist

### Deployment (GitHub Pages)
- [ ] Repo root contains `docs/index.html`, `docs/logo.png`, `docs/QR_CARD_BACKUP.md`, and `docs/.nojekyll` (plus optional `docs/assets/`).
- [ ] GitHub → **Settings → Pages → Deploy from a branch** → Branch: `main`, Folder: `/docs` → **Save**.
- [ ] Confirm live site loads cleanly at `https://mnaseer2182576-droid.github.io/islamabad-suiting-card/` with HTTPS padlock.
- [ ] Hard-refresh (`Ctrl + F5` / clear mobile cache) and verify:
  - Clean gold `iS` logo displays centered with nothing overlapping on its left side.
  - Defaults to English (`DIGITAL CARD` badge + `Roman Urdu` button).
  - Clicking **`Roman Urdu`** translates all labels/slogan/footer/copy button while keeping `MUHAMMAD SHEHZAD`, `03156240440`, `+923156240440`, and `Commercial Market, Satellite Town, Rawalpindi` unchanged.
  - Refreshing resets back to English.
  - **`Tap to Copy details`** copies the exact two-line Raast payload and shows 2-second **`Copied!`** / toast feedback.
  - **WhatsApp Chat**, **Call Now (`+923156240440`)**, and **Open on Google Maps** all open properly on mobile.

### Permanent QR Code Printing & Scan Verification
- [ ] Generate one permanent QR code pointing strictly to `https://mnaseer2182576-droid.github.io/islamabad-suiting-card/` (Error Correction **H**, 4-module white quiet zone).
- [ ] Confirm it is a **website card QR** (not a bank/Raast payment QR).
- [ ] Print using **SVG** / **PDF** (or **300-DPI PNG** for WhatsApp sharing) at **100% ("Actual Size")** on **matte cardstock (250–300 GSM)**.
- [ ] Minimum sizes met: **≥ 1×1 inch (26 mm)** on pocket cards, **≥ 2×2 inches (51 mm)** on counter standees/posters.
- [ ] Perform a **two-phone scan test** (1 Android + 1 iPhone) from normal distance before bulk printing.

---

## 6. Git Sync Commands (Run Locally Where Git Is Installed)

If syncing from a machine with Git installed and cloned from GitHub:

```powershell
git status
git add docs/QR_CARD_BACKUP.md docs/index.html docs/logo.png
git commit -m "Add live QR card backup documentation"
git push origin main
```

Or upload `docs/QR_CARD_BACKUP.md` directly via GitHub's web UI (**`docs/` → Add file → Upload files → Commit changes**).
