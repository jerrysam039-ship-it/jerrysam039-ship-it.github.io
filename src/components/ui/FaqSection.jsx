import React, { useState } from 'react';
import { faqItems } from '../../data/faq';
import './FaqSection.css';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section" id="faq" aria-label="Frequently Asked Questions">
      <div className="container faq-container">
        <header className="faq-header">
          <p className="technical-text faq-eyebrow">QUICK FACTS &amp; ANSWERS</p>
          <h2 className="display-text faq-title">FREQUENTLY ASKED QUESTIONS</h2>
        </header>

        <div className="faq-list">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq-question-heading">
                  <button
                    type="button"
                    className="faq-question-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="technical-text faq-toggle-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div className="faq-answer-panel" hidden={!isOpen}>
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
