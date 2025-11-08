import { motion } from 'motion/react';
import { ProjectCard } from './ProjectCard';
import { useLanguage } from '../i18n/LanguageContext';

export function Projects() {
  const { t, language } = useLanguage();
  
  const projects_en = [
    {
      title: 'Service Management System',
      description: 'Custom-built service ticket, client, and asset management platform for SMEs — designed for simplicity, mobile use, and PWA compatibility.',
      tech: ['Django', 'PostgreSQL', 'HTML/CSS', 'JavaScript'],
      role: 'Full-stack Development, System Design',
      image: 'https://images.unsplash.com/photo-1670875329379-de986110c8ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2aWNlJTIwbWFuYWdlbWVudCUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjI0NTA1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'TimeFlow – Time Tracking App',
      description: 'Native macOS application for tracking and analyzing work activities — provides detailed insights into productivity patterns and time allocation.',
      tech: ['macOS', 'Swift', 'Data Analytics'],
      role: 'Application Development, UI/UX',
      image: 'https://images.unsplash.com/photo-1579122383971-50744c185e16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lJTIwdHJhY2tpbmclMjBwcm9kdWN0aXZpdHl8ZW58MXx8fHwxNzYyNDUyNjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'OpenRouteService Optimization Tool',
      description: 'Local route optimization system using ORS and Python — able to plan 200+ routes efficiently for logistics operations.',
      tech: ['Python', 'ORS API', 'Docker'],
      role: 'Backend Development, Optimization',
      image: 'https://images.unsplash.com/photo-1617505907947-9cb31eb80183?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3V0ZSUyMG9wdGltaXphdGlvbiUyMG1hcHxlbnwxfHx8fDE3NjI0MzY2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Villany-Víz-Eger Website Redesign',
      description: 'Static HTML+PHP rebuild of a WordPress business site for better performance and SEO, delivering faster load times and improved search visibility.',
      tech: ['HTML', 'CSS', 'PHP'],
      role: 'Frontend Development, Performance Optimization',
      image: 'https://images.unsplash.com/photo-1677469684112-5dfb3aa4d3df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2MjM0MTQ5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'G.A.B.O.R. – Personal AI Assistant',
      description: 'Modular, offline-first AI framework that integrates with user data, notes, and scheduling tools. A conceptual project exploring intelligent automation.',
      tech: ['Python', 'LLM Integration', 'Modular Architecture'],
      role: 'Concept Design, Architecture',
      image: 'https://images.unsplash.com/photo-1751448582395-27fc57293f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY29uY2VwdHxlbnwxfHx8fDE3NjIzNzEyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'RFID Entrance System',
      description: 'Complete access control solution with Odroid integration — tracks who enters the premises and when, with real-time monitoring and reporting capabilities.',
      tech: ['RFID', 'Odroid', 'Python', 'Database'],
      role: 'Hardware Integration, System Design',
      image: 'https://images.unsplash.com/photo-1697382608786-bcf4c113b86e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSRklEJTIwYWNjZXNzJTIwY29udHJvbHxlbnwxfHx8fDE3NjI0NTI2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Warehouse Management System',
      description: 'Integrated inventory and ticketing system for warehouse operations — seamlessly connects stock management with service ticket workflows.',
      tech: ['Django', 'PostgreSQL', 'Barcode Scanning'],
      role: 'Full-stack Development, Integration',
      image: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBpbnZlbnRvcnklMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2MjQxNDExOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'PDF Worksheet Generator',
      description: 'Automated document generation tool that transforms Excel database entries into formatted PDF worksheets — streamlines report creation and distribution.',
      tech: ['Python', 'Excel', 'PDF Generation'],
      role: 'Automation Development',
      image: 'https://images.unsplash.com/photo-1518893560155-b89cac6db0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMGdlbmVyYXRpb24lMjBzcHJlYWRzaGVldHxlbnwxfHx8fDE3NjI0NTI2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'SD Card Reformatter & Analyzer',
      description: 'Multi-card processing tool capable of reformatting and analyzing up to 7 SD cards simultaneously — designed for efficient bulk card management and diagnostics.',
      tech: ['Python', 'Hardware Integration', 'File Systems'],
      role: 'Tool Development, Hardware Control',
      image: 'https://images.unsplash.com/photo-1606579350120-c1d9d5615a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTRCUyMGNhcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MjQ1MjY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const projects_hu = [
    {
      title: 'Szerviz Menedzsment Rendszer',
      description: 'Egyedi szerviz ticket, ügyfél- és eszközkezelő platform KKV-k számára — egyszerűségre, mobil használatra és PWA kompatibilitásra tervezve.',
      tech: ['Django', 'PostgreSQL', 'HTML/CSS', 'JavaScript'],
      role: 'Full-stack fejlesztés, Rendszertervezés',
      image: 'https://images.unsplash.com/photo-1670875329379-de986110c8ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2aWNlJTIwbWFuYWdlbWVudCUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjI0NTA1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'TimeFlow – Időkövetés Alkalmazás',
      description: 'Natív macOS alkalmazás munkatevékenységek követésére és elemzésére — részletes betekintést nyújt a produktivitási mintákba és időbeosztásba.',
      tech: ['macOS', 'Swift', 'Adatelemzés'],
      role: 'Alkalmazásfejlesztés, UI/UX',
      image: 'https://images.unsplash.com/photo-1579122383971-50744c185e16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lJTIwdHJhY2tpbmclMjBwcm9kdWN0aXZpdHl8ZW58MXx8fHwxNzYyNDUyNjU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'OpenRouteService Optimalizációs Eszköz',
      description: 'Helyi útvonal-optimalizáló rendszer ORS és Python használatával — képes hatékonyan tervezni 200+ útvonalat logisztikai műveletekhez.',
      tech: ['Python', 'ORS API', 'Docker'],
      role: 'Backend fejlesztés, Optimalizálás',
      image: 'https://images.unsplash.com/photo-1617505907947-9cb31eb80183?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3V0ZSUyMG9wdGltaXphdGlvbiUyMG1hcHxlbnwxfHx8fDE3NjI0MzY2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Villany-Víz-Eger Weboldal Átépítés',
      description: 'Statikus HTML+PHP alapú WordPress oldal újraépítése jobb teljesítményért és SEO-ért, gyorsabb betöltési időket és javított keresési láthatóságot biztosítva.',
      tech: ['HTML', 'CSS', 'PHP'],
      role: 'Frontend fejlesztés, Teljesítmény optimalizálás',
      image: 'https://images.unsplash.com/photo-1677469684112-5dfb3aa4d3df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2MjM0MTQ5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'G.A.B.O.R. – Személyes AI Asszisztens',
      description: 'Moduláris, offline-first AI keretrendszer, amely integrálódik a felhasználói adatokkal, jegyzetekkel és ütemezési eszközökkel. Koncepcionális projekt az intelligens automatizálás terén.',
      tech: ['Python', 'LLM Integráció', 'Moduláris Architektúra'],
      role: 'Koncepció tervezés, Architektúra',
      image: 'https://images.unsplash.com/photo-1751448582395-27fc57293f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY29uY2VwdHxlbnwxfHx8fDE3NjIzNzEyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'RFID Beléptető Rendszer',
      description: 'Komplett hozzáférés-vezérlő megoldás Odroid integrációval — nyomon követi, ki lép be a telephelyre és mikor, valós idejű monitorozással és jelentéskészítéssel.',
      tech: ['RFID', 'Odroid', 'Python', 'Adatbázis'],
      role: 'Hardver integráció, Rendszertervezés',
      image: 'https://images.unsplash.com/photo-1697382608786-bcf4c113b86e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSRklEJTIwYWNjZXNzJTIwY29udHJvbHxlbnwxfHx8fDE3NjI0NTI2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Raktár Menedzsment Rendszer',
      description: 'Integrált készlet- és ticketing rendszer raktári műveletekhez — zökkenőmentesen összeköti a készletkezelést a szerviz ticket munkafolyamatokkal.',
      tech: ['Django', 'PostgreSQL', 'Vonalkód Olvasás'],
      role: 'Full-stack fejlesztés, Integráció',
      image: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBpbnZlbnRvcnklMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc2MjQxNDExOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'PDF Munkalap Generátor',
      description: 'Automatizált dokumentum-generáló eszköz, amely Excel adatbázis bejegyzéseket formázott PDF munkalapokká alakít — egyszerűsíti a jelentéskészítést és terjesztést.',
      tech: ['Python', 'Excel', 'PDF Generálás'],
      role: 'Automatizálás fejlesztés',
      image: 'https://images.unsplash.com/photo-1518893560155-b89cac6db0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMGdlbmVyYXRpb24lMjBzcHJlYWRzaGVldHxlbnwxfHx8fDE3NjI0NTI2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'SD Kártya Formázó és Elemző',
      description: 'Többkártyás feldolgozó eszköz, amely képes egyszerre akár 7 SD kártyát formázni és elemezni — hatékony tömeges kártyakezelésre és diagnosztikára tervezve.',
      tech: ['Python', 'Hardver Integráció', 'Fájlrendszerek'],
      role: 'Eszközfejlesztés, Hardver Vezérlés',
      image: 'https://images.unsplash.com/photo-1606579350120-c1d9d5615a33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTRCUyMGNhcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MjQ1MjY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const projects = language === 'en' ? projects_en : projects_hu;

  return (
    <section id="projects" className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">{t.projects.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-orange-500" />
            <p className="text-gray-400 mt-6 text-lg max-w-2xl">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
