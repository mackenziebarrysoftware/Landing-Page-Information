import Section from './Section';
import Button from './Button';

export default function FinalCTA() {
  return (
    <Section id="contact" className="section-tight">
      <div className="cta-block">
        <h2>Need a landing page that looks sharp and drives action?</h2>
        <p>
          Share your goals and I will reply with a clear plan for structure, design direction, and build scope. SEO-friendly
          foundations are included in the final page.
        </p>
        <div className="cta-actions">
          <Button href="mailto:Mackenzie.barry@icloud.com">Email Mackenzie Barry</Button>
          <Button href="#top" variant="ghost">
            Back to Top
          </Button>
        </div>
      </div>
    </Section>
  );
}
