import Card from './Card';
import Section from './Section';

const FEATURES = [
  {
    title: 'Landing Page Strategy',
    text: 'Page sections and messaging are mapped to your offer so visitors understand value quickly and take action faster.'
  },
  {
    title: 'Conversion-First UX & Copy Layout',
    text: 'Clear hierarchy, persuasive section flow, and action-focused CTAs designed to increase qualified inquiries.'
  },
  {
    title: 'Performance-Minded Frontend',
    text: 'Lean React components and optimized styling choices for smooth performance across desktop and mobile.'
  }
];

export default function Features() {
  return (
    <Section
      id="services"
      title="Services for Growth-Focused Teams"
      subtitle="Everything needed to launch a modern landing page that is clear, beautiful, and built to convert."
    >
      <div className="grid cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title} title={feature.title}>
            {feature.text}
          </Card>
        ))}
      </div>
    </Section>
  );
}
