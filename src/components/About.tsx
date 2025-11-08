import { motion } from 'motion/react';
import { Code2, Cog, Zap, Brain, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function About() {
  const { t } = useLanguage();
  
  const highlights = [
    {
      icon: <Cog size={24} />,
      title: t.about.highlights.coordination.title,
      description: t.about.highlights.coordination.description
    },
    {
      icon: <Code2 size={24} />,
      title: t.about.highlights.development.title,
      description: t.about.highlights.development.description
    },
    {
      icon: <Zap size={24} />,
      title: t.about.highlights.automation.title,
      description: t.about.highlights.automation.description
    }
  ];

  return (
    <section id="about" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">{t.about.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-orange-500" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                {t.about.description1}
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                {t.about.description2}
              </p>
              
              <div className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="text-orange-500" size={24} />
                  <h3 className="text-xl text-white">{t.about.currentFocus.title}</h3>
                </div>
                <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                  <p className="text-gray-400 leading-relaxed">
                    {t.about.currentFocus.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <MapPin className="text-orange-500" size={20} />
                <span className="text-gray-400">{t.about.location}</span>
              </div>
            </div>

            {/* Right Column - Profile Photo + Highlights */}
            <div className="space-y-6">
              {/* Profile Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative mb-8 flex justify-center"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gradient-to-br from-blue-500 to-orange-500 shadow-2xl ring-4 ring-blue-500/20">
                  <img
                    src="/profile-photo.jpg"
                    alt="Gergő Varga"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Placeholder ha nincs még kép
                      e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="192" height="192"%3E%3Ccircle cx="96" cy="96" r="96" fill="%231a1a2e"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="64" fill="%23ffffff"%3EG%3C/text%3E%3C/svg%3E';
                    }}
                  />
                </div>
                {/* Decorative blur elements */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-600 to-orange-500 rounded-full blur-2xl opacity-40" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-orange-500 to-blue-600 rounded-full blur-xl opacity-40" />
              </motion.div>

              {/* Highlights */}
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-lg p-6 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
