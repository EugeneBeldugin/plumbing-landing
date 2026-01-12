const Navigation = ({ mobile = false }) => {
  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' }
  ];

  const baseStyles = mobile
    ? 'flex flex-col gap-4'
    : 'flex items-center gap-8';

  const linkStyles = mobile
    ? 'text-lg hover:text-secondary transition py-2 border-b border-gray-700'
    : 'hover:text-secondary transition font-medium';

  return (
    <nav className={baseStyles}>
      {links.map((link) => (
      <a
        key={link.name}
        href={link.href}
        className={linkStyles}
        >
      {link.name}
        </a>
        ))}
    </nav>
  );
};

export default Navigation;