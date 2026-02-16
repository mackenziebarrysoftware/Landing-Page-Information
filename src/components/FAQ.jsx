import { useState } from 'react';
import Section from './Section';

export const FAQ_ITEMS = [
  {
    question: 'What is included in a landing page project?',
    answer:
      'You get strategy, visual design direction, responsive frontend implementation, and conversion-focused section structure tailored to your offer.'
  },
  {
    question: 'Can you redesign an existing page instead of starting from scratch?',
    answer:
      'Yes. I can retrofit your current page with stronger UX hierarchy, cleaner visual direction, and technical improvements without changing your entire stack.'
  },
  {
    question: 'What do you need from me before kickoff?',
    answer:
      'I usually need your offer details, target audience, brand references, and one primary conversion goal such as demo requests, contact messages, or lead form submissions.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section
      id="faq"
      title="Frequently Asked Questions"
      subtitle="Short answers on process, deliverables, and collaboration."
    >
      <div className="faq-list">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;
          const questionId = `faq-question-${index}`;

          return (
            <article className="faq-item" key={item.question}>
              <h3>
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && (
                <p id={answerId} role="region" aria-labelledby={questionId}>
                  {item.answer}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
