import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio';
import { fadeIn, fadeInUp } from '../../utils/pageMotion';
import { ToolboxMascot } from '../doodles/Mascots';
import { SkillBar } from '../SkillBar';
import { BookPageInner } from '../BookPageInner';

const sections = [
  { key: 'frontend' as const, label: 'Frontend', emoji: '🎨', color: 'pink' },
  { key: 'backend' as const, label: 'Backend', emoji: '⚙️', color: 'mint' },
  { key: 'database' as const, label: 'Databases', emoji: '🗄️', color: 'blue' },
  { key: 'tools' as const, label: 'Tools', emoji: '🛠️', color: 'peach' },
];

interface SkillsPageProps {
  inBook?: boolean;
  part?: 1 | 2;
}

export function SkillsPage({ inBook, part = 1 }: SkillsPageProps) {
  const visibleSections = part === 1 ? sections.slice(0, 2) : sections.slice(2, 4);
  const title = part === 2 ? 'Skills (cont.)' : 'Skills';

  return (
    <div className="page page--skills">
      <BookPageInner inBook={inBook}>
        <div className="skills__header">
          <motion.h2 className="page__title" {...fadeIn(inBook)}>
            {title}
          </motion.h2>
          {part === 1 && <ToolboxMascot />}
        </div>
        <div className="skills__grid skills__grid--compact">
          {visibleSections.map((section, si) => (
            <motion.div
              key={section.key}
              className={`sticky-note sticky-note--${section.color} skills__card`}
              {...fadeInUp(inBook, { delay: si * 0.08 })}
              whileHover={inBook ? undefined : { rotate: 0, scale: 1.02 }}
            >
              <h3 className="sticky-note__title">
                {section.emoji} {section.label}
              </h3>
              <div className="skills__bars">
                {skills[section.key].map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={si * 0.08 + i * 0.06}
                    inBook={inBook}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        {inBook && part === 1 && (
          <p className="page__continued handwritten">More skills on the next page →</p>
        )}
      </BookPageInner>
    </div>
  );
}
