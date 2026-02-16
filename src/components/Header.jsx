import Container from './Container';
import Button from './Button';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export default function Header({ theme, onThemeChange }) {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <a className="brand" href="#top" aria-label="Homepage">
          Mackenzie Barry
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <Button href="#contact">Send a Project Message</Button>
        </div>
      </Container>
    </header>
  );
}
