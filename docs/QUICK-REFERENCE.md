# Quick Reference - Parancsok & Linkek

## 📦 NPM Parancsok

```bash
# Dev szerver indítása
npm run dev

# Build előnézet
npm run build
npm run preview

# Függőségek telepítése
npm install

# Dependency frissítés
npm update
```

---

## 🔗 Hasznos Linkek

### Deployment
- Vercel: https://vercel.com/
- Netlify: https://netlify.com/
- GitHub Pages: https://pages.github.com/

### Form Backend
- Formspree: https://formspree.io/
- EmailJS: https://www.emailjs.com/

### SEO Tools
- Facebook Debug: https://developers.facebook.com/tools/debug/
- Twitter Card Validator: https://cards-dev.twitter.com/validator
- Google Search Console: https://search.google.com/search-console

### Image Tools
- Squoosh (optimalizálás): https://squoosh.app/
- Favicon Generator: https://favicon.io/
- Unsplash: https://unsplash.com/

### Analytics
- Google Analytics: https://analytics.google.com/
- Vercel Analytics: Built-in
- Plausible: https://plausible.io/ (privacy-focused)

---

## 🗂️ Fájl Struktúra

```
Portfolio Website_tech_orange/
├── docs/                       # ⬅️ Dokumentáció (új!)
├── public/                     # Statikus fájlok
│   ├── projects/              # Projekt képek (később)
│   ├── favicon.ico
│   └── og-image.jpg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx         # ⬅️ Módosítandó (email)
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   ├── Projects.tsx        # ⬅️ Módosítandó (képek)
│   │   ├── Skills.tsx
│   │   └── ProjectCard.tsx
│   ├── i18n/                   # ⬅️ Készítendő (magyar nyelv)
│   │   └── translations.ts
│   ├── contexts/               # ⬅️ Készítendő (nyelv váltás)
│   │   └── LanguageContext.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html                  # ⬅️ Módosítandó (SEO meta)
├── package.json
└── vite.config.ts
```

---

## 🎨 Színek (Brand)

```css
/* Főbb színek a projektben */
--blue-primary: #2563eb      /* Kék gomb, akcentusok */
--orange-primary: #f97316    /* Narancs akcentusok */
--background: #000000        /* Fekete háttér */
--card-bg: #111111          /* Kártya háttér */
--text-primary: #ffffff      /* Fehér szöveg */
--text-secondary: #9ca3af   /* Szürke szöveg */
```

---

## 🚀 Deployment Status Checklist

Publish előtt ellenőrizd:

- [ ] Contact adatok frissítve
- [ ] Form backend működik (Formspree)
- [ ] SEO meta tagek OK
- [ ] Favicon hozzáadva
- [ ] Saját projekt képek
- [ ] Build sikeres (`npm run build`)
- [ ] Preview OK (`npm run preview`)
- [ ] GitHub repo létrehozva
- [ ] Vercel/Netlify setup
- [ ] Custom domain beállítva (opcionális)
- [ ] Analytics telepítve (opcionális)

---

## 📞 Gyors Kapcsolat

Ha elakadsz bárhol, check:
1. Konzol hibák (F12 → Console)
2. Build log (terminal)
3. docs mappa részletes leírások

**Következő lépés:** Kezdd a `01-contact-data.md`-vel! 🚀
