import Head from "next/head";
import styles from "./layout.module.css";
import utilStyles from "../styles/utils.module.css";
import Link from "next/link";
import Image from 'next/image';
import Menu from "./menu";

const name = "Ryan P. Gniadek";
export const siteTitle = "Ryan Gniadek";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>{siteTitle}</title>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="Ryan Gniadek's personal website" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="alternate" type="text/markdown" href="https://gniadek.net/" />
        <meta property="og:image" content="/images/CompressedBanner.jpg" />
        <meta property="og:title" content={siteTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Ryan Gniadek',
              alternateName: 'Ryan P. Gniadek',
              description: 'Integrations Engineer and software engineer focused on computer systems, infrastructure, DevOps, and software engineering.',
              url: 'https://gniadek.net/',
              jobTitle: 'Integrations Engineer',
              worksFor: {
                '@type': 'Organization',
                name: 'AirOps',
                url: 'https://airops.com',
              },
              sameAs: [
                'https://linkedin.com/in/ryangniadek',
                'https://github.com/ryangniadek',
                'https://twitter.com/ryangniadek',
              ],
            }),
          }}
        />
      </Head>
      <header className={styles.header}>
        <Link href="/">
          <Image
            src="/images/profile.jpg"
            className={`${styles.headerImage} ${utilStyles.borderCircle}`}
            alt={name}
            width="110"
            height="110"
            quality={100}
          />
        </Link>
        <h2 className={utilStyles.headingLg}>
          <Link href="/" className={utilStyles.colorInherit}>
            {name}
          </Link>
        </h2>
        <Menu />
      </header>
      <main>{children}</main>
    </div>
  );
}
