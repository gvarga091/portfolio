import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

interface Project {
  title: string;
  description: string;
  tech: string[];
  role: string;
  image: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="group bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-lg overflow-hidden transition-all cursor-pointer"
    >
      {/* Project Image */}
      <div className="relative h-56 overflow-hidden bg-black">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        
        {/* Hover Icon */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-110">
          <ArrowUpRight className="text-white" size={20} />
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl text-white mb-3 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-4 pb-4 border-b border-gray-800">
          <p className="text-xs text-gray-600 mb-2 tracking-wider">ROLE</p>
          <p className="text-sm text-orange-500">{project.role}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, techIndex) => (
            <Badge key={techIndex} variant="secondary" className="bg-gray-800 text-gray-300 hover:bg-gray-700 border-0">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}