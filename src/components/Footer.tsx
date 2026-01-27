import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolio-data';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-muted-foreground text-sm"
          >
            © {currentYear} {personalInfo.name}. All rights reserved.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground text-sm"
          >
            Built with <span className="text-primary">♥</span> and lots of coffee
          </motion.p>
        </div>
      </div>
    </footer>
  );
};
