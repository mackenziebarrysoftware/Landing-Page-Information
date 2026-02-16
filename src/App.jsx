import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import FAQ, { FAQ_ITEMS } from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const DEFAULT_THEME = 'light-aurora';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || DEFAULT_THEME);
  const schemaMarkup = useMemo(() => {
    const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://example.com';

    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'Mackenzie Barry',
          url: siteUrl,
          inLanguage: 'en-US'
        },
        {
          '@type': 'ProfessionalService',
          name: 'Mackenzie Barry',
          url: siteUrl,
          description:
            'Freelance web designer and front-end developer focused on modern, high-converting landing pages.',
          areaServed: 'US',
          serviceType: ['Landing Page Design', 'Front-End Development', 'Conversion-Focused UX'],
          email: 'Mackenzie.barry@icloud.com'
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer
            }
          }))
        }
      ]
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header theme={theme} onThemeChange={setTheme} />
      <main id="main-content">
        <Hero />
        <SocialProof />
        <Features />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaMarkup }} />
    </>
  );
}
