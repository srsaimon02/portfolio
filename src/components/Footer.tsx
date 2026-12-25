import { contact } from "@/data/resume";

const links = [
  { label: contact.email, href: `mailto:${contact.email}` },
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative mx-auto flex w-[min(1200px,100%-40px)] flex-wrap items-center gap-x-7 gap-y-2 border-t border-ink/10 py-8">
      {links.map(({ label, href }) => (
        <a key={label} href={href} className="focus-ring py-1.5 underline underline-offset-4 transition-colors hover:text-brand-blue">
          {label}
        </a>
      ))}
      <span className="text-sm text-muted md:ml-auto">© 2026 Saimon Sadequr Rahman</span>
    </footer>
  );
}
