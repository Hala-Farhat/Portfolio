import { useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { fadeIn, fadeInUp } from '../../utils/pageMotion';
import { MailMascot } from '../doodles/Mascots';
import { BookPageInner } from '../BookPageInner';
import { buildGmailComposeLink } from '../../utils/openEmailCompose';

interface ContactPageProps {
  inBook?: boolean;
  part?: 1 | 2;
}

export function ContactPage({ inBook, part = 1 }: ContactPageProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSendClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const form = formRef.current;
    if (!form?.reportValidity()) return;

    const data = new FormData(form);
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const url = buildGmailComposeLink(personalInfo.email, subject, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (part === 2) {
    return (
      <div className="page page--contact page--contact-2">
        <BookPageInner inBook={inBook}>
          <motion.h2 className="page__title" {...fadeIn(inBook)}>
            Send a Letter
          </motion.h2>
          <form ref={formRef} className="contact__form letter-paper">
            <label className="form-label">
              Subject
              <input
                type="text"
                name="subject"
                required
                className="form-input form-input--hand"
                placeholder="What's this about?"
              />
            </label>
            <label className="form-label">
              Message
              <textarea
                name="message"
                required
                rows={inBook ? 4 : 6}
                className="form-input form-input--hand"
                placeholder="Write your letter here..."
              />
            </label>
            <button
              type="button"
              className="btn btn--sketch contact__send"
              onClick={handleSendClick}
            >
              Send Letter ✉️
            </button>
          </form>
        </BookPageInner>
      </div>
    );
  }

  return (
    <div className="page page--contact">
      <BookPageInner inBook={inBook}>
        <div className="contact__header">
          <motion.h2 className="page__title" {...fadeIn(inBook)}>
            Contact
          </motion.h2>
          <MailMascot />
        </div>

        <motion.div className="contact__info letter-paper" {...fadeInUp(inBook)}>
          <p className="handwritten contact__greeting">Dear visitor,</p>
          <p>I&apos;d love to hear from you! Reach out anytime:</p>
          <ul className="contact__list">
            <li>
              <span>✉️</span>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </li>
            <li>
              <span>🐙</span>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <span>💼</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <a
            href={personalInfo.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sketch btn--small contact__cv"
          >
            View CV 📄
          </a>
          <p className="contact__hint handwritten">Flip to the next page to send me a letter ✉️</p>
        </motion.div>
      </BookPageInner>
    </div>
  );
}
