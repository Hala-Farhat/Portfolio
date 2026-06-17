import { motion } from 'framer-motion';
import { experience } from '../../data/portfolio';
import { fadeIn, fadeInLeft } from '../../utils/pageMotion';
import { ExperienceMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';

interface ExperiencePageProps {
  inBook?: boolean;
  part?: 1 | 2 | 3;
}

const PER_PAGE = 3;

function getSlice(part: 1 | 2 | 3) {
  const start = (part - 1) * PER_PAGE;
  return experience.slice(start, start + PER_PAGE);
}

export function ExperiencePage({ inBook, part = 1 }: ExperiencePageProps) {
  const items = getSlice(part);
  const title =
    part === 1 ? 'Experience & Achievements' : `Experience (cont. ${part - 1})`;

  return (
    <div className="page page--experience">
      <BookPageInner inBook={inBook}>
        <div className="experience__header">
          <motion.h2 className="page__title page__title--small" {...fadeIn(inBook)}>
            {title}
          </motion.h2>
          {part === 1 && <ExperienceMascot />}
        </div>
        <div className="timeline timeline--compact">
          {items.map((item, i) => (
            <motion.div
              key={`${part}-${item.title}`}
              className="timeline__item"
              {...fadeInLeft(inBook, { delay: i * 0.04 })}
            >
              <div className="timeline__dot">{item.emoji}</div>
              <div className="timeline__content">
                <span className="timeline__year">{item.year}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__detail">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
        {part === 3 && (
          <motion.p className="experience__note" {...fadeIn(inBook)}>
            ✏️ Always learning, always building
          </motion.p>
        )}
        {inBook && part < 3 && (
          <p className="page__continued handwritten">More on the next page →</p>
        )}
      </BookPageInner>
    </div>
  );
}
