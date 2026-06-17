import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { fadeIn, fadeInLeft, fadeInUp, scaleIn } from '../../utils/pageMotion';
import { ThinkingMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';

interface AboutPageProps {
  inBook?: boolean;
  part?: 1 | 2;
}

export function AboutPage({ inBook, part = 1 }: AboutPageProps) {
  if (part === 2) {
    return (
      <div className="page page--about page--about-2">
        <BookPageInner inBook={inBook}>
          <motion.h2 className="page__title page__title--small" {...fadeInLeft(inBook)}>
            About Me (cont.)
          </motion.h2>
          <motion.p className="about__story" {...fadeIn(inBook, { delay: 0.05 })}>
            {personalInfo.aboutStory}
          </motion.p>
          <ul className="about__notes">
            {personalInfo.aboutNotes.map((note, i) => (
              <motion.li
                key={note}
                className="sticky-note sticky-note--small"
                {...fadeInUp(inBook, { delay: 0.1 + i * 0.05 })}
                whileHover={inBook ? undefined : { rotate: 0, scale: 1.03 }}
              >
                {note}
              </motion.li>
            ))}
          </ul>
          <motion.p className="about__margin-note" {...fadeIn(inBook, { delay: 0.4 })}>
            → Building the future, one component at a time
          </motion.p>
        </BookPageInner>
      </div>
    );
  }

  return (
    <div className="page page--about">
      <BookPageInner inBook={inBook}>
        <motion.h2 className="page__title" {...fadeInLeft(inBook)}>
          About Me
        </motion.h2>
        <div className="about__layout about__layout--book">
          <motion.div className="about__avatar-frame" {...scaleIn(inBook)}>
            <ThinkingMascot />
            <span className="about__avatar-label">that&apos;s me!</span>
          </motion.div>
          <div className="about__content">
            <motion.p className="handwritten about__intro" {...fadeIn(inBook, { delay: 0.1 })}>
              {personalInfo.about}
            </motion.p>
            <motion.div
              className="about__education sticky-note sticky-note--blue"
              {...fadeInUp(inBook, { delay: 0.2 })}
            >
              <h3 className="sticky-note__title">🎓 Education</h3>
              <p>
                <strong>{personalInfo.degree}</strong>
              </p>
              <p>
                <strong>Major:</strong> {personalInfo.major}
              </p>
              <p>
                <strong>GPA:</strong> {personalInfo.gpa}
              </p>
              <p>
                {personalInfo.university} · {personalInfo.educationYears}
              </p>
            </motion.div>
            {inBook && (
              <p className="about__continued handwritten">Continue on the next page →</p>
            )}
          </div>
        </div>
      </BookPageInner>
    </div>
  );
}
