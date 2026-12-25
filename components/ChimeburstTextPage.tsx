import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import styles from '../pages/chimeburst/chimeburst.module.css';
import { appName } from '../lib/chimeburstContent';

const inter = Inter({ subsets: ['latin'] });

type Props = {
  title: string;
  description: string;
  /** Path on speedshift.io. */
  path: string;
  /** The sibling page, linked from the footer. */
  counterpart: { href: string; label: string };
  children: React.ReactNode;
};

/** The frame round Chimeburst's support and privacy pages. */
const ChimeburstTextPage: React.FC<Props> = ({ title, description, path, counterpart, children }) => {
  return (
    <>
      <Head>
        <title>{`${title} | ${appName}`}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${title} | ${appName}`} />
        <meta property="og:description" content={description} />
        <link rel="canonical" href={`https://speedshift.io${path}`} />
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </Head>

      <main className={`${styles.page} ${inter.className}`}>
        <div className={styles.glow} aria-hidden />
        <div className={`${styles.inner} ${styles.textPage}`}>
          <Link href="/chimeburst" className={styles.appLink}>
            <Image src="/apps/chimeburst/icon.png" alt="" width={32} height={32} />
            {appName}
          </Link>
          <h1 className={styles.title}>{title}</h1>
          {children}
          <p className={styles.footnote}>
            <Link href={counterpart.href} className={styles.footLink}>
              {counterpart.label}
            </Link>
            {' · '}
            <Link href="/" className={styles.footLink}>
              Speedshift
            </Link>
          </p>
        </div>
      </main>
    </>
  );
};

export default ChimeburstTextPage;
