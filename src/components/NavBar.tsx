import Image from "next/image";

const links = [
  { label: "Work", href: "#work" },
  { label: "Pathfinder", href: "#pathfinder" },
  { label: "About", href: "#about" },
];

export default function NavBar() {
  return (
    <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-5 md:gap-7 py-2.5 pr-3 pl-[18px] bg-white/60 backdrop-blur-[18px] border border-white/80 rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.06)] text-sm">
      <Image src="/logo_animated.svg" alt="" width={30} height={18} className="h-[18px] w-auto" />

      {links.map((link) => (
        <a key={link.label} href={link.href} className="text-ink hover:opacity-70 transition-opacity">
          {link.label}
        </a>
      ))}

      <a href="mailto:srs.saimon02@gmail.com" className="px-4 py-2 rounded-full bg-ink text-white hover:opacity-80 transition-opacity">
        Contact
      </a>
    </nav>
  );
}
