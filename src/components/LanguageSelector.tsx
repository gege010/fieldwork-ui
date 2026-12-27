export function LanguageSelector({
  label,
  current,
  links,
}: {
  label: string;
  current: string;
  links: { lang: string; text: string; href: string }[];
}) {
  return (
    <nav className="ul-row" aria-label={label}>
      {links.map(({ lang, text, href }) => (
        <a
          key={lang}
          href={href}
          lang={lang}
          hrefLang={lang}
          dir="auto"
          aria-current={lang === current ? "page" : undefined}
        >
          {text}
        </a>
      ))}
    </nav>
  );
}
