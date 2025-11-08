# Portfolio Website - TODO List

## 📅 Utolsó frissítés: 2025-11-07

---

## 🔴 **KRITIKUS - Azonnal szükséges**

### 1. Kapcsolati adatok frissítése
**Fájl:** `src/components/Contact.tsx`

**Mit kell csinálni:**
```tsx
// 16-28. sor körül cseréld le:
const contactLinks = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    href: 'mailto:your.email@example.com',  // ← CSERÉLD
    text: 'your.email@example.com'          // ← CSERÉLD
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yourprofile',  // ← CSERÉLD
    text: 'Connect on LinkedIn'
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    href: 'https://github.com/yourprofile',  // ← CSERÉLD
    text: 'View on GitHub'
  }
];
```

**Valódi adatokra:**
- [ ] Email cím beírása
- [ ] LinkedIn profil URL
- [ ] GitHub profil URL

**Idő:** ~5 perc

---

### 2. Contact Form Backend Setup
**Fájl:** `src/components/Contact.tsx`

**Jelenlegi probléma:**  
A form submit csak egy toast üzenetet dob, nem küld sehova emailt.

**Megoldási opciók:**

#### **Opció A: Formspree (Ajánlott - legegyszerűbb)**
1. Regisztráció: https://formspree.io/
2. Új form létrehozása → kapsz egy endpoint URL-t
3. Kód módosítás:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      toast.success('Message sent! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      toast.error('Something went wrong. Please try again.');
    }
  } catch (error) {
    toast.error('Failed to send message. Please email me directly.');
  }
};
```

**Lépések:**
- [ ] Formspree regisztráció
- [ ] Form létrehozása és ID másolása
- [ ] Kód frissítése a fenti snippet-tel
- [ ] Teszt email küldése

**Idő:** ~15 perc

#### **Opció B: EmailJS**
1. Regisztráció: https://www.emailjs.com/
2. Email service hozzáadása (Gmail/Outlook)
3. Template készítése
4. NPM package telepítése: `npm install @emailjs/browser`
5. Implementáció - részletek a `docs/EMAIL_SETUP.md` fájlban

**Idő:** ~30 perc

---

## 🟠 **FONTOS - 1-2 héten belül**

### 3. Magyar nyelv támogatás
**Cél:** Kétnyelvű oldal (magyar/angol váltással)

**Fájlok létrehozása:**
- [ ] `src/i18n/translations.ts` - fordítások
- [ ] `src/i18n/LanguageContext.tsx` - nyelv state management
- [ ] `src/components/LanguageToggle.tsx` - váltó gomb

**Lépések részletesen:**  
Lásd: `docs/I18N_SETUP.md`

**Idő:** ~1-2 óra

---

### 4. SEO Optimalizáció
**Fájl:** `index.html` + új meta fájlok

**Mit kell hozzáadni:**

```html
<!-- index.html <head> részbe -->
<title>Gergő - Project Coordinator & Developer | Portfolio</title>
<meta name="description" content="Project Coordinator and Developer specializing in Django, Python, and system optimization. Based in Hungary.">
<meta name="keywords" content="developer, project coordinator, django, python, portfolio, hungary">
<meta name="author" content="Gergő Varga">

<!-- Open Graph (Facebook, LinkedIn) -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://yourdomain.com/">
<meta property="og:title" content="Gergő - Project Coordinator & Developer">
<meta property="og:description" content="Building robust web applications and leading technical projects.">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://yourdomain.com/">
<meta name="twitter:title" content="Gergő - Project Coordinator & Developer">
<meta name="twitter:description" content="Building robust web applications and leading technical projects.">
<meta name="twitter:image" content="https://yourdomain.com/og-image.jpg">

<!-- Favicon -->
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```

**Feladatok:**
- [ ] Meta tagek hozzáadása
- [ ] OG image készítése (1200x630px)
- [ ] Favicon generálása (használd: https://realfavicongenerator.net/)
- [ ] Képek elhelyezése a `public/` mappában

**Idő:** ~30 perc

---

### 5. Projekt képek lecserélése
**Jelenlegi probléma:**  
Unsplash placeholder képek vannak, nem a saját projektekről.

**Megoldás:**

**Mappák létrehozása:**
```
public/
  ├── projects/
  │   ├── service-management.jpg
  │   ├── route-optimization.jpg
  │   ├── villany-viz-eger.jpg
  │   ├── gabor-ai.jpg
  │   ├── time-tracking.jpg
  │   ├── rfid-system.jpg
  │   ├── warehouse-mgmt.jpg
  │   ├── pdf-generator.jpg
  │   └── sd-card-tool.jpg
```

**Képek specifikációja:**
- **Formátum:** WebP (vagy JPG fallback)
- **Méret:** 1200x800px (3:2 ratio)
- **Optimalizálás:** TinyPNG vagy Squoosh használata
- **Max fájlméret:** 200KB per kép

**Feladatok:**
- [ ] Screenshotok készítése a projektekről
- [ ] Képek átméretezése és optimalizálása
- [ ] Mappák létrehozása és képek másolása
- [ ] `Projects.tsx` frissítése (image property módosítása)

**Példa kód:**
```tsx
// Projects.tsx-ben:
const projects = [
  {
    title: 'Service Management System',
    // ...
    image: '/projects/service-management.jpg'  // Unsplash URL helyett
  },
  // ...
];
```

**Idő:** ~1 óra (+ képek előkészítése)

---

### 6. Analytics & Monitoring
**Cél:** Látogatói statisztikák követése

**Opció A: Google Analytics 4**
1. Google Analytics account létrehozása
2. Tracking ID másolása
3. Script hozzáadása az `index.html`-hez:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Opció B: Plausible Analytics (Privát, GDPR-barát)**
- Egyszerűbb, privacy-focused
- Nincs cookie banner szükség
- https://plausible.io/

**Feladatok:**
- [ ] Analytics platform kiválasztása
- [ ] Account setup
- [ ] Tracking code beillesztése
- [ ] Cookie policy hozzáadása (ha Google Analytics)

**Idő:** ~20 perc

---

## 🟡 **OPCIONÁLIS - Fejlesztések**

### 7. Dark/Light mode toggle
**Komponens:** `src/components/ThemeToggle.tsx`

**Package:** `next-themes` már telepítve van!

**Lépések:**
- [ ] Theme provider setup az `App.tsx`-ben
- [ ] Toggle gomb a Navigation-ben
- [ ] Tailwind config frissítése dark mode-hoz

**Részletek:** `docs/THEME_TOGGLE.md`

**Idő:** ~45 perc

---

### 8. Blog szekció
**Cél:** Technikai cikkek írása (opcionális, de SEO szempontból jó)

**Megoldás:**
- Markdown alapú blog (MDX)
- Vagy külső platform integrációja (Medium, Dev.to)

**Idő:** ~3-4 óra

---

### 9. Project detail oldalak
**Cél:** Minden projekthez külön detailed page modal/route-tal

**Megoldás opciók:**
1. Modal alapú (egyszerűbb) - overlay a project card-on
2. React Router alapú (URL-ekkel) - pl. `/project/service-management`

**Idő:** ~2-3 óra

---

### 10. Performance optimalizáció

**Feladatok:**
- [ ] Lazy loading komponensekhez
- [ ] Image lazy loading
- [ ] Bundle size optimization
- [ ] Lighthouse audit futtatása

**Példa:**
```tsx
import { lazy, Suspense } from 'react';

const Projects = lazy(() => import('./components/Projects'));

// App.tsx-ben:
<Suspense fallback={<div>Loading...</div>}>
  <Projects />
</Suspense>
```

**Idő:** ~1 óra

---

## 🚀 **DEPLOYMENT**

### 11. Hosting & Domain setup
**Ajánlott platformok:**
- **Vercel** (ajánlott Vite projekthez) - ingyenes
- **Netlify** - ingyenes
- **GitHub Pages** - ingyenes

**Vercel deployment lépések:**
1. GitHub-ra push-old a projektet
2. Vercel regisztráció (GitHub accounttal)
3. Import project → válaszd ki a repo-t
4. Build settings automatikusan felismerve
5. Deploy → kapsz egy URL-t (pl. yourname.vercel.app)

**Custom domain csatlakoztatás:**
- Domain vásárlás (pl. namecheap.com, cloudflare.com)
- DNS beállítások Vercel szerint
- SSL automatikusan generálva

**Feladatok:**
- [ ] GitHub repo létrehozása (ha még nincs)
- [ ] Vercel account
- [ ] Projekt deploy
- [ ] (Opcionális) Domain vásárlás és csatlakoztatás

**Idő:** ~30 perc (domain nélkül)

---

## 📝 **EGYÉB FEJLESZTÉSEK**

### 12. README.md frissítése
**Tartalmaznia kell:**
- Projekt leírás
- Tech stack
- Installation instructions
- Development commands
- Deployment guide

**Idő:** ~20 perc

---

### 13. Environment változók
**Fájl:** `.env` létrehozása

```env
VITE_FORMSPREE_ID=your_form_id_here
VITE_GA_TRACKING_ID=your_ga_id_here
VITE_SITE_URL=https://yourdomain.com
```

**Gitignore frissítése:**
```
# .gitignore-ba add hozzá
.env
.env.local
```

**Idő:** ~10 perc

---

### 14. Accessibility (A11y) javítások
**Ellenőrizendő:**
- [ ] Keyboard navigation működik
- [ ] Screen reader friendly
- [ ] Color contrast megfelelő (WCAG AA)
- [ ] Alt tagek a képeken
- [ ] ARIA labels ahol szükséges

**Tool:** axe DevTools Chrome extension

**Idő:** ~1 óra

---

### 15. Loading states & Error handling
**Komponensek ahol fontos:**
- Contact form
- Image loading
- Section transitions

**Példa:**
```tsx
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

// Form submit-ban
setIsLoading(true);
try {
  // submit logic
} catch (err) {
  setError('Something went wrong');
} finally {
  setIsLoading(false);
}
```

**Idő:** ~30 perc

---

## 📊 **PRIORITY MATRIX**

```
┌─────────────────────────────────────┐
│ URGENT & IMPORTANT                  │
│ ├─ 1. Contact data                  │
│ ├─ 2. Form backend                  │
│ └─ 4. SEO meta tags                 │
├─────────────────────────────────────┤
│ NOT URGENT BUT IMPORTANT            │
│ ├─ 3. i18n (magyar nyelv)           │
│ ├─ 5. Project images                │
│ ├─ 6. Analytics                     │
│ └─ 11. Deployment                   │
├─────────────────────────────────────┤
│ URGENT BUT NOT IMPORTANT            │
│ ├─ 12. README update                │
│ └─ 13. Environment variables        │
├─────────────────────────────────────┤
│ NOT URGENT & NOT IMPORTANT          │
│ ├─ 7. Dark mode                     │
│ ├─ 8. Blog section                  │
│ ├─ 9. Project details               │
│ ├─ 10. Performance opt.             │
│ ├─ 14. A11y improvements            │
│ └─ 15. Loading states               │
└─────────────────────────────────────┘
```

---

## ✅ **QUICK WIN CHECKLIST (1-2 óra alatt kész lehet)**

```markdown
- [ ] Contact adatok frissítése (5 perc)
- [ ] Formspree setup (15 perc)
- [ ] SEO meta tagek (20 perc)
- [ ] Favicon generálás (10 perc)
- [ ] README frissítés (15 perc)
- [ ] GitHub repo + Vercel deploy (30 perc)
```

**Összesen:** ~1.5 óra → **Működő, deployolt portfolio!**

---

## 🎯 **KÖVETKEZŐ LÉPÉSEK**

1. **MA (2025-11-07):**
   - Quick Win checklist teljesítése
   - Deploy test URL-en

2. **Ezen a héten:**
   - Magyar nyelv implementálás
   - Projekt képek cseréje
   - Analytics beállítás

3. **Jövő hét:**
   - Custom domain (ha kell)
   - Finomhangolások
   - Opcionális feature-ök

---

## 📚 **HASZNOS LINKEK**

- **Formspree:** https://formspree.io/
- **Vercel:** https://vercel.com/
- **Favicon Generator:** https://realfavicongenerator.net/
- **Image Optimizer:** https://tinypng.com/
- **OG Image Generator:** https://www.opengraph.xyz/
- **Lighthouse (Performance):** Chrome DevTools
- **WCAG Checker:** https://webaim.org/resources/contrastchecker/

---

**Utolsó frissítés:** 2025-11-07  
**Készítette:** Claude + Gery
