import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '@/data/portfolio-data';

const tickerItems = [
  { icon: Github, text: "GitHub", link: personalInfo.github },
  { icon: Linkedin, text: "LinkedIn", link: personalInfo.linkedin },
  { icon: Mail, text: personalInfo.email, link: `mailto:${personalInfo.email}` },
  { icon: Sparkles, text: "Open to Internships", link: null },
];

// Duplicate items for seamless loop
const allItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

export const TickerBar = () => {
  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-secondary/80 backdrop-blur-sm border-b border-border overflow-hidden py-2">
      <div className="ticker-animate flex items-center gap-12 whitespace-nowrap">
        {allItems.map((item, index) => (
          <TickerItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

const TickerItem = ({ 
  icon: Icon, 
  text, 
  link 
}: { 
  icon: typeof Github; 
  text: string; 
  link: string | null;
}) => {
  const content = (
    <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
      <Icon size={14} />
      <span>{text}</span>
    </span>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <span className="text-primary font-medium">{content}</span>;
};
