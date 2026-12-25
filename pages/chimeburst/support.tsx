import React from 'react';
import ChimeburstTextPage from '../../components/ChimeburstTextPage';
import styles from './chimeburst.module.css';
import { contactEmail, supportQuestions } from '../../lib/chimeburstContent';

const Support: React.FC = () => (
  <ChimeburstTextPage
    title="Support"
    description="Help with Chimeburst, the iPhone game, and how to reach us."
    path="/chimeburst/support"
    counterpart={{ href: '/chimeburst/privacy', label: 'Privacy policy' }}
  >
    <p className={styles.intro}>
      Write to{' '}
      <a href={`mailto:${contactEmail}?subject=Chimeburst`} className={styles.inlineLink}>
        {contactEmail}
      </a>
      . If something broke, say which iPhone you have and which level you were on.
    </p>
    {supportQuestions.map((q) => (
      <section key={q.question} className={styles.textSection}>
        <h2>{q.question}</h2>
        <p>{q.answer}</p>
      </section>
    ))}
  </ChimeburstTextPage>
);

export default Support;
