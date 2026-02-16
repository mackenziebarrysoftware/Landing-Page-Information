import Container from './Container';
import Button from './Button';

export default function Hero() {
  return (
    <section className="hero section" id="top">
      <Container className="hero-inner">
        <p className="eyebrow">Freelance Landing Page Design + Development</p>
        <h1>Modern landing pages that look premium and convert more visitors.</h1>
        <p className="lead">
          Mackenzie Barry helps SaaS and service businesses launch landing pages with clear messaging, strong visual
          hierarchy, and performance-minded front-end code. SEO best practices are included as part of the build.
        </p>
        <div className="hero-actions">
          <Button href="#contact">Start Your Landing Page</Button>
          <Button href="#services" variant="ghost">
            Explore Services
          </Button>
        </div>
        <div className="hero-kpis" aria-label="Key outcomes">
          <article className="kpi">
            <strong>Conversion</strong>
            <span>Message-first section structure</span>
          </article>
          <article className="kpi">
            <strong>2s</strong>
            <span>Target mobile load speed</span>
          </article>
          <article className="kpi">
            <strong>Reusable</strong>
            <span>Built with clean React components</span>
          </article>
        </div>
      </Container>
    </section>
  );
}
