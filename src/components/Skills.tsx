import { motion } from 'motion/react';
import { Briefcase, Code, Wrench, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Skills() {
  const { t, language } = useLanguage();
  
  const skillCategories_en = [
    {
      icon: <Briefcase size={24} />,
      title: t.skills.categories.process,
      skills: ['Coordination', 'Planning', 'Documentation', 'Optimization', 'Problem Analysis']
    },
    {
      icon: <Code size={24} />,
      title: t.skills.categories.development,
      skills: ['Django', 'Python', 'PostgreSQL', 'HTML/CSS', 'JavaScript', 'Docker']
    },
    {
      icon: <Wrench size={24} />,
      title: t.skills.categories.tools,
      skills: ['VSCode', 'Cursor', 'Git', 'Ubuntu Server', 'ORS', 'PWA Development']
    },
    {
      icon: <Users size={24} />,
      title: t.skills.categories.soft,
      skills: ['Problem-solving', 'Adaptability', 'Clear Communication', 'Systems Thinking']
    }
  ];

  const skillCategories_hu = [
    {
      icon: <Briefcase size={24} />,
      title: t.skills.categories.process,
      skills: ['Koordináció', 'Tervezés', 'Dokumentáció', 'Optimalizálás', 'Problémaelemzés']
    },
    {
      icon: <Code size={24} />,
      title: t.skills.categories.development,
      skills: ['Django', 'Python', 'PostgreSQL', 'HTML/CSS', 'JavaScript', 'Docker']
    },
    {
      icon: <Wrench size={24} />,
      title: t.skills.categories.tools,
      skills: ['VSCode', 'Cursor', 'Git', 'Ubuntu Server', 'ORS', 'PWA fejlesztés']
    },
    {
      icon: <Users size={24} />,
      title: t.skills.categories.soft,
      skills: ['Problémamegoldás', 'Alkalmazkodás', 'Világos kommunikáció', 'Rendszerszemlélet']
    }
  ];

  const skillCategories = language === 'en' ? skillCategories_en : skillCategories_hu;

  return (
    <section id="skills" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">{t.skills.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-orange-500" />
            <p className="text-gray-400 mt-6 text-lg max-w-2xl">
              {t.skills.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-lg p-6 transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center mb-6 text-white">
                  {category.icon}
                </div>
                <h3 className="text-xl text-white mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-center text-gray-400">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Philosophy Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 bg-gradient-to-r from-blue-900/20 to-orange-900/20 border border-blue-500/30 rounded-lg p-8"
          >
            <h3 className="text-2xl text-white mb-4">{t.skills.philosophy.title}</h3>
            <div className="grid md:grid-cols-3 gap-6 text-gray-300">
              <div>
                <p className="text-blue-400 mb-2">{t.skills.philosophy.systematic.title}</p>
                <p className="text-sm text-gray-400">{t.skills.philosophy.systematic.description}</p>
              </div>
              <div>
                <p className="text-orange-400 mb-2">{t.skills.philosophy.solutions.title}</p>
                <p className="text-sm text-gray-400">{t.skills.philosophy.solutions.description}</p>
              </div>
              <div>
                <p className="text-blue-400 mb-2">{t.skills.philosophy.structure.title}</p>
                <p className="text-sm text-gray-400">{t.skills.philosophy.structure.description}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
