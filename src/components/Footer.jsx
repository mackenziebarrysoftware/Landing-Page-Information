import Container from './Container';

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>Copyright {new Date().getFullYear()} Mackenzie Barry. Built for speed, clarity, and conversion.</p>
        <ul>
          {FOOTER_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
