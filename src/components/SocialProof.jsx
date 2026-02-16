import Section from './Section';

const PROOF = [
  'Message-first page structure mapped to your offer',
  'Design direction tailored to your brand tone',
  'Responsive design system for desktop, tablet, and mobile',
  'Clean component architecture for fast future updates'
];

export default function SocialProof() {
  return (
    <Section
      id="process"
      className="section-tight"
      title="Built With a Practical, Results-First Process"
      subtitle="A streamlined workflow focused on launch speed, visual clarity, and conversion outcomes."
    >
      <ul className="proof-strip" aria-label="Process highlights">
        {PROOF.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Section>
  );
}
