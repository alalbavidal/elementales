import Image from "next/image";
import Link from "next/link";

const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const waLink = `https://wa.me/${waNumber}?text=Hola%2C%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20Elementales`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-text/5">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="Elementales"
            width={120}
            height={37}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <ul className="flex items-center gap-8">
          <li>
            <Link
              href="/store"
              className="font-sans text-xs uppercase tracking-[0.2em] text-text/70 hover:text-accent transition-colors duration-200"
            >
              Colección
            </Link>
          </li>
          <li>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs uppercase tracking-[0.2em] text-text/70 hover:text-accent transition-colors duration-200"
            >
              Contacto
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
