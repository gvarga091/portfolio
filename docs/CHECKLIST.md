# 🎯 Portfolio - Gyors Checklist

Pipáld ki ahogy haladunk! ✅

---

## 🔴 KRITIKUS - Azonnal (1-2 óra)

### Contact Adatok
```
Fájl: src/components/Contact.tsx (16-28. sor)
```
- [ ] Email cím beírva
- [ ] LinkedIn URL beírva
- [ ] GitHub URL beírva
- [ ] Teszt: linkek működnek

### Form Backend
```
Lásd: docs/EMAIL_SETUP.md
```
- [ ] Formspree account létrehozva
- [ ] Form ID másolva
- [ ] Kód frissítve Contact.tsx-ben
- [ ] Teszt email elküldve
- [ ] Email megérkezett

### SEO Meta Tagek
```
Fájl: index.html <head> részbe
```
- [ ] Title tag hozzáadva
- [ ] Description meta hozzáadva
- [ ] OG (Open Graph) tagek hozzáadva
- [ ] Twitter Card tagek hozzáadva

### Favicon
- [ ] Favicon generálva (realfavicongenerator.net)
- [ ] Fájlok public/ mappába másolva
- [ ] Link tagek index.html-ben

### First Deploy
```
Lásd: docs/DEPLOYMENT.md
```
- [ ] GitHub repo létrehozva
- [ ] Kód push-olva GitHub-ra
- [ ] Vercel account
- [ ] Projekt importálva Vercel-be
- [ ] Deploy sikeres
- [ ] Production URL tesztelve

**Idő:** ~1-2 óra  
**Eredmény:** Működő, deployolt portfolio! 🚀

---

## 🟠 FONTOS - Ezen a héten (3-5 óra)

### Magyar Nyelv
```
Lásd: docs/I18N_SETUP.md
```
- [ ] src/i18n/ mappa létrehozva
- [ ] translations.ts létrehozva
- [ ] LanguageContext.tsx létrehozva
- [ ] LanguageToggle.tsx létrehozva
- [ ] App.tsx frissítve (Provider)
- [ ] Navigation.tsx frissítve
- [ ] Hero.tsx frissítve
- [ ] About.tsx frissítve
- [ ] Projects.tsx frissítve
- [ ] Skills.tsx frissítve
- [ ] Contact.tsx frissítve
- [ ] Teszt: váltás működik
- [ ] Teszt: localStorage működik

### Projekt Képek
```
public/projects/ mappa
```
- [ ] Screenshotok készítve projektekről
- [ ] Képek átméretezve (1200x800px)
- [ ] Képek optimalizálva (TinyPNG)
- [ ] public/projects/ mappa létrehozva
- [ ] Képek bemásolva
- [ ] Projects.tsx image URL-ek frissítve
- [ ] Teszt: képek betöltődnek

### Analytics
- [ ] Google Analytics account
- [ ] Tracking ID másolva
- [ ] Script hozzáadva index.html-hez
- [ ] Teszt: látogatás regisztrálódik
- [ ] (Opcionális) Vercel Analytics telepítve

### README Frissítés
```
Fájl: README.md (projekt gyökér)
```
- [ ] Projekt leírás
- [ ] Tech stack lista
- [ ] Installation guide
- [ ] Development commands
- [ ] Deployment guide
- [ ] Screenshots (opcionális)

**Idő:** ~3-5 óra  
**Eredmény:** Professzionális, kétnyelvű portfolio!

---

## 🟡 OPCIONÁLIS - Jövő hét (5-10 óra)

### Custom Domain
- [ ] Domain vásárlás (namecheap/cloudflare)
- [ ] DNS beállítások
- [ ] Domain csatlakoztatás Vercel-hez
- [ ] SSL ellenőrzés
- [ ] Teszt: domain működik

### Dark Mode
```
Lásd: TODO.md #7
```
- [ ] next-themes setup
- [ ] ThemeProvider hozzáadása
- [ ] ThemeToggle komponens
- [ ] Tailwind config dark mode
- [ ] Komponensek dark mode styling
- [ ] Teszt: váltás működik

### Performance Optimalizáció
- [ ] Lighthouse audit futtatása
- [ ] Lazy loading komponensekhez
- [ ] Image lazy loading
- [ ] Code splitting
- [ ] Bundle size check
- [ ] 90+ Lighthouse score elérése

### Project Detail Pages
- [ ] Részletes leírások írása
- [ ] Modal/Route mechanika
- [ ] Több kép projektenkénti
- [ ] GitHub link hozzáadása
- [ ] Live demo linkek (ha van)

### Blog Section (Nagyon opcionális)
- [ ] MDX setup
- [ ] Blog komponensek
- [ ] Markdown fájlok
- [ ] Blog route
- [ ] RSS feed

**Idő:** ~5-10 óra  
**Eredmény:** Extra funkciók, SEO boost

---

## 📊 Post-Launch

### SEO & Marketing
- [ ] Google Search Console regisztráció
- [ ] Sitemap submit
- [ ] LinkedIn profilban link frissítése
- [ ] GitHub profilban link hozzáadása
- [ ] Portfolio URL email signature-ben

### Karbantartás
- [ ] Hetente: analytics ellenőrzés
- [ ] Havonta: Lighthouse audit
- [ ] Évente: dependencies update (npm update)
- [ ] Folyamatosan: projekt lista frissítése

### Monitoring
- [ ] Uptime monitoring (UptimeRobot - ingyenes)
- [ ] Form submission email notification
- [ ] Error tracking (opcionális: Sentry)

---

## 🎓 Tanulási Célok (Ha van idő)

### TypeScript
- [ ] Interface-ek átírása type-okra (vagy fordítva)
- [ ] Generic használat gyakorlása
- [ ] Utility types használata

### React Best Practices
- [ ] useMemo/useCallback optimalizáció
- [ ] Custom hooks létrehozása
- [ ] Error boundaries hozzáadása

### Testing (Haladó)
- [ ] Vitest telepítése
- [ ] Unit tesztek komponensekhez
- [ ] E2E tesztek (Playwright)

---

## 🚨 Hibaelhárítási Checklist

Ha valami nem megy:

### Build Error
- [ ] `npm run build` local-ban
- [ ] Console error check
- [ ] TypeScript error check
- [ ] Dependencies telepítve? (`npm install`)

### Deploy Error
- [ ] Vercel logs ellenőrzése
- [ ] Environment variables beállítva?
- [ ] Build command helyes?
- [ ] Output directory = dist?

### Form nem működik
- [ ] Formspree ID helyes?
- [ ] Fetch URL helyes?
- [ ] Console error van?
- [ ] CORS error? (Formspree automatikusan kezeli)

### i18n nem megy
- [ ] LanguageProvider wrapper van?
- [ ] useLanguage hook importálva?
- [ ] translations.ts szintaxis helyes?
- [ ] LocalStorage ellenőrzése (F12 → Application)

---

## 📈 Progress Tracking

**Összesítés:**

```
Kritikus:        [ ] 0/5 kész
Fontos:          [ ] 0/4 kész  
Opcionális:      [ ] 0/5 kész
Post-Launch:     [ ] 0/3 kész

Teljes:          [ ] 0/17 kész (0%)
```

**Frissítsd ezt ahogy haladunk!**

---

## 🎯 Milestone-ok

- [ ] **MVP (Minimum Viable Product):** Kritikus feladatok kész → DEPLOYED ✅
- [ ] **V1.0:** Fontos feladatok kész → Kétnyelvű, optimalizált
- [ ] **V1.5:** Opcionális feladatok részben kész → Extra features
- [ ] **V2.0:** Blog + Project details → Teljes portfolio platform

**Jelenlegi célpont:** MVP (Kritikus feladatok)  
**Becsült idő:** 1-2 óra  
**Jutalom:** Működő portfolio URL! 🎉

---

**Start dátum:** 2025-11-07  
**Target MVP:** 2025-11-08  
**Target V1.0:** 2025-11-15

**Hajrá!** 💪
