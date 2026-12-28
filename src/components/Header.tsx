// Agrega aquí un enlace por cada sección nueva de la página.
const links = [
  { href: "#menu", label: "Menu" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="on-dark bg-leaf text-mist">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8">
        <a href="#top" className="font-display text-xl font-bold">
          Café Nahual
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-5 sm:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="py-2 font-medium underline-offset-8 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
