import { motion } from 'framer-motion';

interface SkillBarProps {
  name: string;
  level: number;
  delay?: number;
  inBook?: boolean;
}

export function SkillBar({ name, level, delay = 0, inBook }: SkillBarProps) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__label">
        <span>{name}</span>
        <span className="skill-bar__pct handwritten">{level}%</span>
      </div>
      <div className="skill-bar__track">
        {inBook ? (
          <div className="skill-bar__fill" style={{ width: `${level}%` }} />
        ) : (
          <motion.div
            className="skill-bar__fill"
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
        <div className="skill-bar__sketch-line" aria-hidden />
      </div>
    </div>
  );
}
