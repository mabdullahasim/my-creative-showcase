import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '@/data/portfolio-data';

const skillCategories = [
  { key: 'languages' as const, label: 'Languages', color: 'from-blue-500 to-cyan-500' },
  { key: 'frameworks' as const, label: 'Frameworks', color: 'from-purple-500 to-pink-500' },
  { key: 'databases' as const, label: 'Databases', color: 'from-orange-500 to-yellow-500' },
  { key: 'tools' as const, label: 'Tools', color: 'from-green-500 to-emerald-500' },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-heading">Skills</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-card rounded-2xl border border-border p-6 card-hover"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`} />
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {category.label}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skills[category.key].map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ 
                      duration: 0.3, 
                      delay: 0.2 + categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium cursor-default transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
