export type Language = 'en' | 'hu';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
  };
  
  // Hero Section
  hero: {
    greeting: string;
    name: string;
    tagline: string;
    viewWork: string;
    available: string;
  };
  
  // About Section
  about: {
    title: string;
    description1: string;
    description2: string;
    currentFocus: {
      title: string;
      description: string;
    };
    location: string;
    highlights: {
      coordination: {
        title: string;
        description: string;
      };
      development: {
        title: string;
        description: string;
      };
      automation: {
        title: string;
        description: string;
      };
    };
  };
  
  // Projects Section
  projects: {
    title: string;
    subtitle: string;
  };
  
  // Skills Section
  skills: {
    title: string;
    subtitle: string;
    categories: {
      process: string;
      development: string;
      tools: string;
      soft: string;
    };
    philosophy: {
      title: string;
      systematic: {
        title: string;
        description: string;
      };
      solutions: {
        title: string;
        description: string;
      };
      structure: {
        title: string;
        description: string;
      };
    };
  };
  
  // Contact Section
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      placeholder: {
        name: string;
        email: string;
        message: string;
      };
    };
    connect: string;
    availableFor: {
      title: string;
      items: string[];
    };
    location: {
      based: string;
      remote: string;
    };
    success: string;
    error: string;
  };
  
  // Footer
  footer: {
    copyright: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      greeting: 'HI!',
      name: 'My name is GERGŐ',
      tagline: 'Project Coordinator & Developer who transforms complex problems into elegant, systematic solutions through code and strategic planning.',
      viewWork: 'VIEW WORK',
      available: 'Available',
    },
    about: {
      title: 'ABOUT ME',
      description1: "I'm a Project Coordinator and Developer with a strong background in technical implementation and process optimization. I bridge the gap between ideas and execution, bringing structure to complexity and clarity to technical challenges.",
      description2: "My work spans web development, backend systems (Django), and practical automation. I'm passionate about creating usable, intelligent systems that solve real problems — whether that's building a service management platform, optimizing delivery routes, or designing modular AI frameworks.",
      currentFocus: {
        title: 'Current Focus',
        description: 'Developing G.A.B.O.R. — a modular, offline-first AI assistant framework that integrates with personal data, notes, and scheduling tools. A conceptual project exploring intelligent automation and system integration.',
      },
      location: 'Based in Hungary 🇭🇺',
      highlights: {
        coordination: {
          title: 'Project Coordination',
          description: 'Strategic planning, system organization, and process optimization for complex technical projects.',
        },
        development: {
          title: 'Full-Stack Development',
          description: 'Building robust web applications and backend systems with Django, Python, and PostgreSQL.',
        },
        automation: {
          title: 'Automation & Tools',
          description: 'Creating intelligent automation solutions and practical tools that solve real-world problems.',
        },
      },
    },
    projects: {
      title: 'PROJECTS',
      subtitle: 'A selection of shipped solutions that solve real-world problems across web development, automation, and system integration.',
    },
    skills: {
      title: 'SKILLS',
      subtitle: 'A comprehensive toolkit combining technical expertise with strong coordination and communication abilities.',
      categories: {
        process: 'Project & Process',
        development: 'Development',
        tools: 'Tools & Platforms',
        soft: 'Soft Skills',
      },
      philosophy: {
        title: 'Philosophy',
        systematic: {
          title: 'Systematic & Pragmatic',
          description: 'Structured approaches that deliver real results',
        },
        solutions: {
          title: 'Solutions That Work',
          description: 'Focus on practical, usable implementations',
        },
        structure: {
          title: 'Structure Creates Freedom',
          description: 'Well-organized systems enable innovation',
        },
      },
    },
    contact: {
      title: 'GET IN TOUCH',
      subtitle: "Got an idea worth structuring? Let's make it real. Available for project coordination, development work, and consulting.",
      form: {
        name: 'NAME',
        email: 'EMAIL',
        message: 'MESSAGE',
        send: 'Send Message',
        sending: 'Sending...',
        placeholder: {
          name: 'Your name',
          email: 'your.email@example.com',
          message: 'Tell me about your project...',
        },
      },
      connect: 'CONNECT',
      availableFor: {
        title: 'Available For',
        items: [
          'Project coordination & planning',
          'Full-stack development projects',
          'System optimization consulting',
          'Process automation solutions',
        ],
      },
      location: {
        based: 'Based in Hungary 🇭🇺',
        remote: 'Open to remote collaboration and on-site projects',
      },
      success: "Message sent! I'll get back to you soon.",
      error: 'Something went wrong. Please try again.',
    },
    footer: {
      copyright: 'Tech Professional & System Builder.',
    },
  },
  
  hu: {
    nav: {
      home: 'Főoldal',
      about: 'Rólam',
      projects: 'Projektek',
      skills: 'Képességek',
      contact: 'Kapcsolat',
    },
    hero: {
      greeting: 'SZIA!',
      name: 'A nevem GERGŐ',
      tagline: 'Projektkoordinátor és fejlesztő, aki komplex problémákat alakít át elegáns, rendszerezett megoldásokká kód és stratégiai tervezés segítségével.',
      viewWork: 'PROJEKTEK MEGTEKINTÉSE',
      available: 'Elérhető',
    },
    about: {
      title: 'RÓLAM',
      description1: 'Projektkoordinátor és fejlesztő vagyok, erős háttérrel a technikai megvalósítás és folyamatoptimalizálás terén. Hidat képezek az ötletek és a megvalósítás között, struktúrát viszek a komplexitásba és tisztaságot a technikai kihívásokba.',
      description2: 'Munkám kiterjed a webfejlesztésre, backend rendszerekre (Django) és gyakorlati automatizálásra. Szenvedélyem használható, intelligens rendszerek létrehozása, amelyek valós problémákat oldanak meg — legyen szó service management platformról, útvonal-optimalizálásról vagy moduláris AI keretrendszerek tervezéséről.',
      currentFocus: {
        title: 'Jelenlegi fókusz',
        description: 'A G.A.B.O.R. fejlesztése — egy moduláris, offline-first AI asszisztens keretrendszer, amely integrálódik a személyes adatokkal, jegyzetekkel és ütemezési eszközökkel. Egy koncepcionális projekt, amely az intelligens automatizálást és a rendszerintegrációt vizsgálja.',
      },
      location: 'Magyarország, Eger 🇭🇺',
      highlights: {
        coordination: {
          title: 'Projektkoordináció',
          description: 'Stratégiai tervezés, rendszerszervezés és folyamatoptimalizálás komplex technikai projektekhez.',
        },
        development: {
          title: 'Full-Stack fejlesztés',
          description: 'Robusztus webalkalmazások és backend rendszerek építése Django, Python és PostgreSQL használatával.',
        },
        automation: {
          title: 'Automatizálás és eszközök',
          description: 'Intelligens automatizálási megoldások és gyakorlati eszközök létrehozása, amelyek valós problémákat oldanak meg.',
        },
      },
    },
    projects: {
      title: 'PROJEKTEK',
      subtitle: 'Válogatás a leszállított megoldásokból, amelyek valós problémákat oldanak meg a webfejlesztés, automatizálás és rendszerintegráció területén.',
    },
    skills: {
      title: 'KÉPESSÉGEK',
      subtitle: 'Átfogó eszköztár, amely ötvözi a technikai szakértelmet az erős koordinációs és kommunikációs képességekkel.',
      categories: {
        process: 'Projekt és folyamat',
        development: 'Fejlesztés',
        tools: 'Eszközök és platformok',
        soft: 'Soft skillek',
      },
      philosophy: {
        title: 'Filozófia',
        systematic: {
          title: 'Szisztematikus és pragmatikus',
          description: 'Strukturált megközelítések, amelyek valós eredményeket hoznak',
        },
        solutions: {
          title: 'Működő megoldások',
          description: 'Fókusz a gyakorlati, használható implementációkon',
        },
        structure: {
          title: 'A struktúra szabadságot teremt',
          description: 'A jól szervezett rendszerek lehetővé teszik az innovációt',
        },
      },
    },
    contact: {
      title: 'VEGYÜK FEL A KAPCSOLATOT',
      subtitle: 'Van egy ötleted, amit érdemes strukturálni? Valósítsuk meg! Elérhető vagyok projektkoordinációra, fejlesztési munkára és tanácsadásra.',
      form: {
        name: 'NÉV',
        email: 'EMAIL',
        message: 'ÜZENET',
        send: 'Üzenet küldése',
        sending: 'Küldés...',
        placeholder: {
          name: 'A te neved',
          email: 'te.email@pelda.hu',
          message: 'Mesélj a projektedről...',
        },
      },
      connect: 'KAPCSOLAT',
      availableFor: {
        title: 'Elérhető',
        items: [
          'Projektkoordináció és tervezés',
          'Full-stack fejlesztési projektek',
          'Rendszer-optimalizálási tanácsadás',
          'Folyamat-automatizálási megoldások',
        ],
      },
      location: {
        based: 'Magyarország, Eger 🇭🇺',
        remote: 'Nyitott távmunkára és helyszíni projektekre',
      },
      success: 'Üzenet elküldve! Hamarosan jelentkezem.',
      error: 'Valami hiba történt. Kérlek próbáld újra.',
    },
    footer: {
      copyright: 'Tech szakember és rendszerépítő.',
    },
  },
};
