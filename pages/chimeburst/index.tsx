import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import styles from './chimeburst.module.css';
import {
  appName,
  availability,
  features,
  intro,
  introSecondary,
  screenshots,
  subtitle,
} from '../../lib/chimeburstContent';

const inter = Inter({ subsets: ['latin'] });

const pageTitle = `${appName}: ${subtitle} | Speedshift`;
const description =
  'Chimeburst is a one-thumb iPhone game. Clap two gold arms, multiply the beads they catch and burst the ring, on levels that never run out.';

const Chimeburst: React.FC = () => {
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${appName}: ${subtitle}`} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://speedshift.io/apps/chimeburst/icon.png" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${appName}: ${subtitle}`} />
        <meta name="twitter:description" content={description} />
        <link rel="canonical" href="https://speedshift.io/chimeburst" />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </Head>

      <main className={`${styles.page} ${inter.className}`}>
        <div className={styles.glow} aria-hidden />
        <div className={styles.inner}>
          <Link href="/" className={styles.homeLink}>
            ← Speedshift home
          </Link>

          <header className={styles.hero}>
            <Image
              src="/apps/chimeburst/icon.png"
              alt=""
              width={112}
              height={112}
              className={styles.appIcon}
              priority
            />
            <div>
              <h1 className={styles.appName}>{appName}</h1>
              <p className={styles.subtitle}>{subtitle}</p>
              <p className={styles.availability}>{availability}</p>
            </div>
          </header>

          <p className={styles.intro}>{intro}</p>
          <p className={styles.introSecondary}>{introSecondary}</p>
        </div>

        <div className={styles.shotsWrap}>
          <ul className={styles.shots} aria-label="Screenshots">
            {screenshots.map((s, i) => (
              <li key={s.src} className={styles.shot}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={660}
                  height={1434}
                  sizes="(min-width: 720px) 260px, 62vw"
                  priority={i < 2}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.inner}>
          <p className={styles.sectionLabel}>Features</p>
          <div className={styles.featureGrid}>
            {features.map((f) => (
              <section key={f.title} className={styles.featureCard}>
                <h2 className={styles.featureTitle}>{f.title}</h2>
                <ul className={styles.featureList}>
                  {f.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className={styles.footnote}>
            <Link href="/chimeburst/privacy" className={styles.footLink}>
              Privacy policy
            </Link>
            {' · '}
            <Link href="/chimeburst/support" className={styles.footLink}>
              Support
            </Link>
          </p>
        </div>
      </main>
    </>
  );
};

export default Chimeburst;
