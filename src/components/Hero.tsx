import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export function Hero() {
  const { t, language } = useLanguage();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Diagonal Split Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white" />
        <div 
          className="absolute inset-0 bg-[#1a1a2e]"
          style={{
            clipPath: 'polygon(45% 0, 100% 0, 100% 100%, 35% 100%)'
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl mb-6 tracking-tight">
              <div className="text-blue-500">{t.hero.greeting}</div>
              <div className="text-red-500">{language === 'en' ? 'My name is' : 'A nevem'}</div>
              <div className="text-orange-500">GERGŐ</div>
            </h1>
            
            <p className="text-gray-600 text-lg mb-8 max-w-md leading-relaxed">
              {t.hero.tagline}
            </p>
            
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-full transition-all shadow-lg shadow-blue-500/50"
            >
              {t.hero.viewWork}
            </button>
          </motion.div>

          {/* Right Content - Code Mockups */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Code Editor */}
            <div className="bg-[#1e1e1e] rounded-lg shadow-2xl border border-gray-800 overflow-hidden">
              {/* Editor Header */}
              <div className="bg-[#2d2d30] px-4 py-2 flex items-center gap-2 border-b border-gray-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-gray-500 text-xs ml-2">portfolio.tsx</span>
              </div>
              
              {/* Code Content */}
              <div className="p-6 font-mono text-sm leading-relaxed">
                <div className="space-y-1">
                  <div className="text-gray-500">
                    <span className="text-purple-400">import</span>{' '}
                    <span className="text-gray-300">{'{'} Project {'}'}</span>{' '}
                    <span className="text-purple-400">from</span>{' '}
                    <span className="text-orange-400">'./types'</span>;
                  </div>
                  <div className="h-4" />
                  <div className="text-gray-500">
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-blue-400">developer</span>{' '}
                    <span className="text-white">=</span> {'{'} 
                  </div>
                  <div className="pl-6 text-gray-300">
                    <span className="text-blue-300">name</span>:{' '}
                    <span className="text-orange-400">'Gergő'</span>,
                  </div>
                  <div className="pl-6 text-gray-300">
                    <span className="text-blue-300">{language === 'en' ? 'role' : 'szerep'}</span>:{' '}
                    <span className="text-orange-400">
                      {language === 'en' ? "'Project Coordinator & Developer'" : "'Projektkoordinátor és fejlesztő'"}
                    </span>,
                  </div>
                  <div className="pl-6 text-gray-300">
                    <span className="text-blue-300">{language === 'en' ? 'location' : 'helyszín'}</span>:{' '}
                    <span className="text-orange-400">
                      {language === 'en' ? "'Hungary 🇭🇺'" : "'Magyarország, Eger 🇭🇺'"}
                    </span>,
                  </div>
                  <div className="pl-6 text-gray-300">
                    <span className="text-blue-3 00">{language === 'en' ? 'skills' : 'készségek'}</span>: [
                  </div>
                  <div className="pl-12 text-orange-400">
                    'Django', 'Python', 'PostgreSQL',
                  </div>
                  <div className="pl-12 text-orange-400">
                    {language === 'en' ? "'System Design', 'Optimization'," : "'Rendszertervezés', 'Optimalizálás',"}
                  </div>
                  <div className="pl-12 text-orange-400">
                    {language === 'en' ? "'Automation', 'Problem Solving'" : "'Automatizálás', 'Problémamegoldás'"}
                  </div>
                  <div className="pl-6 text-gray-300">],</div>
                  <div className="pl-6 text-gray-300">
                    <span className="text-blue-300">{language === 'en' ? 'currentProject' : 'jelenlegiProjekt'}</span>:{' '}
                    <span className="text-orange-400">
                      {language === 'en' ? "'TimeFlow & Service Management'" : "'TimeFlow és Szerviz Menedzsment'"}
                    </span>
                  </div>
                  <div className="text-gray-500">{'};'}</div>
                  <div className="h-4" />
                  <div className="text-gray-500">
                    <span className="text-purple-400">export</span>{' '}
                    <span className="text-purple-400">default</span>{' '}
                    <span className="text-blue-400">developer</span>;
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -top-4 -right-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm shadow-lg"
            >
              {t.hero.available}
            </motion.div>

            {/* Green Circle Accent */}
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-orange-500 rounded-full blur-3xl opacity-30" />
            
            {/* Blue Accent Lines */}
            <div className="absolute -bottom-8 right-0 w-32 h-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full" />
          </motion.div>
        </div>
      </div>

      {/* Decorative dots */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
        <div className="w-2 h-2 rounded-full bg-orange-500" />
        <div className="w-2 h-2 rounded-full bg-gray-400" />
      </div>
    </section>
  );
}
