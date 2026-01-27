import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const projects = [
  {
    title: 'Lumina App',
    category: 'Web Application',
    description: 'A comprehensive dashboard for data analytics with real-time insights and beautiful visualizations.',
    image: project1,
    tags: ['React', 'TypeScript', 'D3.js'],
  },
  {
    title: 'Nova Studio',
    category: 'Brand Identity',
    description: 'Complete brand identity and website redesign for a creative studio, focusing on modern aesthetics.',
    image: project2,
    tags: ['Branding', 'UI/UX', 'Webflow'],
  },
  {
    title: 'Prism Platform',
    category: 'SaaS Product',
    description: 'Full-stack development of a project management platform with collaborative features.',
    image: project3,
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
];

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-heading">Selected Work</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Projects I'm <span className="text-gradient">proud of</span>
          </h2>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="group relative overflow-hidden rounded-2xl cursor-pointer card-hover">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <ArrowUpRight className="text-primary-foreground" size={20} />
                    </div>
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <p className="text-primary font-medium mb-2">{project.category}</p>
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-secondary rounded-full text-sm text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
