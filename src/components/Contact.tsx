import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Send, MapPin, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../i18n/LanguageContext';

export function Contact() {
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xzzypdlo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        toast.success(t.contact.success);
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error(t.contact.error);
      }
    } catch (error) {
      toast.error(t.contact.error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactLinks = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      href: 'mailto:gvarga091@gmail.com',
      text: 'gvarga091@gmail.com'
    },
    {
      icon: <Linkedin size={20} />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/gvarga091',
      text: 'Connect on LinkedIn'
    },
    {
      icon: <Github size={20} />,
      label: 'GitHub',
      href: 'https://github.com/gvarga091',
      text: 'View on GitHub'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-4">{t.contact.title}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400" />
            <p className="text-gray-400 mt-6 text-lg max-w-2xl">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-gray-300 tracking-wide">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 focus:border-purple-500 text-white rounded-lg outline-none transition-all"
                    placeholder={t.contact.form.placeholder.name}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-300 tracking-wide">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 focus:border-blue-500 text-white rounded-lg outline-none transition-all"
                    placeholder={t.contact.form.placeholder.email}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-gray-300 tracking-wide">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 focus:border-blue-500 text-white rounded-lg outline-none transition-all resize-none"
                    placeholder={t.contact.form.placeholder.message}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/50"
                >
                  <Send size={20} />
                  {t.contact.form.send}
                </button>
              </form>
            </div>

            {/* Contact Info & Links */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl text-white mb-6">{t.contact.connect}</h3>
                {contactLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group flex items-center gap-4 p-5 bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-lg transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      {link.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mb-1">{link.label}</p>
                      <p className="text-white">{link.text}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Briefcase className="text-orange-500" size={24} />
                  <h3 className="text-xl text-white">{t.contact.availableFor.title}</h3>
                </div>
                <ul className="space-y-3 text-gray-400">
                  {t.contact.availableFor.items.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-900/20 to-orange-900/20 border border-blue-500/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="text-orange-500" size={20} />
                  <p className="text-orange-400">{t.contact.location.based}</p>
                </div>
                <p className="text-gray-400 text-sm">
                  {t.contact.location.remote}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
