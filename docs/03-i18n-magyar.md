# 03 - Magyar Nyelv Támogatás

## 📍 Miért fontos?

- Magyar ügyfélkör (Wanzl, villany-víz-eger)
- Eger-i piac
- Magyarország 🇭🇺 based

---

## 🎯 Megoldás: Egyszerű i18n (internationalization)

Két változatot mutatok:
- **A verzió**: Egyszerű, gyors (30 perc)
- **B verzió**: Profi library-vel (60 perc)

---

## 📝 A VERZIÓ: Egyszerű i18n (AJÁNLOTT kezdésnek)

### 1. Készíts egy translations fájlt

**Fájl:** `src/i18n/translations.ts`

Tartalma a következő lesz:
```typescript
export const translations = {
  en: {
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      projects: 'PROJECTS',
      skills: 'SKILLS',
      contact: 'CONTACT'
    },
    hero: {
      greeting: 'HI!',
      myNameIs: 'My name is',
      name: 'GERGŐ',
      description: 'Project Coordinator & Developer who transforms complex problems into elegant, systematic solutions through code and strategic planning.',
      cta: 'VIEW WORK',
      badge: 'Available'
    }
    // ... stb
  },
  hu: {
    nav: {
      home: 'KEZDŐLAP',
      about: 'RÓLAM',
      projects: 'PROJEKTEK',
      skills: 'KÉPESSÉGEK',
      contact: 'KAPCSOLAT'
    },
    hero: {
      greeting: 'Szia!',
      myNameIs: 'A nevem',
      name: 'GERGŐ',
      description: 'Projektkoordinátor és fejlesztő, aki a komplex problémákat elegáns, rendszeres megoldásokká alakítja kóddal és stratégiai tervezéssel.',
      cta: 'MUNKÁK MEGTEKINTÉSE',
      badge: 'Elérhető'
    }
    // ... stb
  }
};
```

### 2. Készíts egy Language Context-et

**Fájl:** `src/contexts/LanguageContext.tsx`

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hu';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
```

### 3. Készíts egy useTranslation hook-ot

**Fájl:** `src/hooks/useTranslation.ts`

```typescript
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../i18n/translations';

export function useTranslation() {
  const { language } = useLanguage();
  return translations[language];
}
```

---

## ⏱️ Becsült idő: 30-45 perc

**Következő lépés:** Részletes implementáció a következő dokumentumban!

**Folytatás:** `03b-i18n-implementation.md`
