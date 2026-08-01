import Link from "next/link";

const links = [
  { href: "/listings", label: "Listings" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="border-b border-navy/10 bg-cream/95 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" className="fill-navy" />
            <path
              d="M16 7L24 12.5V25H8V12.5L16 7Z"
              stroke="#c9a24b"
              strokeWidth="1.6"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M16 15V25" stroke="#c9a24b" strokeWidth="1.6" />
            <circle cx="16" cy="11" r="1.6" fill="#c9a24b" />
          </svg>
          <span className="text-xl font-semibold tracking-tight">
            Anchorstone <span className="text-gold">Realty</span>
          </span>
        </Link>
        <nav className="flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-navy/80 transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
