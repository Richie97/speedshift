import React from 'react';
import ChimeburstTextPage from '../../components/ChimeburstTextPage';
import styles from './chimeburst.module.css';
import {
  contactEmail,
  entity,
  privacyIntro,
  privacySections,
  privacyUpdated,
} from '../../lib/chimeburstContent';

const Privacy: React.FC = () => (
  <ChimeburstTextPage
    title="Privacy policy"
    description="Chimeburst doesn’t collect any information about you."
    path="/chimeburst/privacy"
    counterpart={{ href: '/chimeburst/support', label: 'Support' }}
  >
    <p className={styles.updated}>Last updated {privacyUpdated}</p>
    <p className={styles.intro}>{privacyIntro}</p>
    {privacySections.map((s) => (
      <section key={s.heading} className={styles.textSection}>
        <h2>{s.heading}</h2>
        <p>{s.text}</p>
      </section>
    ))}
    <section className={styles.textSection}>
      <h2>Contact</h2>
      <p>
        {entity},{' '}
        <a href={`mailto:${contactEmail}?subject=Chimeburst%20privacy`} className={styles.inlineLink}>
          {contactEmail}
        </a>
      </p>
    </section>
  </ChimeburstTextPage>
);

export default Privacy;
