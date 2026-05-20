const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const waLink = `https://wa.me/${waNumber}?text=Hola%2C%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20Elementales`;

export default function Footer() {
  return (
    <footer className="border-t border-text/10 bg-bg mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row gap-10 sm:gap-20 sm:justify-start">
        {/* Contact */}
        <div className="flex flex-col gap-2">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-text mb-1">Contacto</h3>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-muted hover:text-accent transition-colors duration-200"
          >
            +34 600 000 000
          </a>
          <a
            href="mailto:hola@elementales.es"
            className="font-sans text-sm text-muted hover:text-accent transition-colors duration-200"
          >
            hola@elementales.es
          </a>
          <p className="font-sans text-sm text-muted">Jerez de la Frontera, España</p>
        </div>

        {/* Social */}
        <div className="flex flex-col gap-2">
          <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-text mb-1">Redes</h3>
          <a
            href="https://instagram.com/elementales"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm text-muted hover:text-accent transition-colors duration-200"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="border-t border-text/5">
        <p className="max-w-6xl mx-auto px-6 py-4 font-sans text-xs text-muted/50 text-left">
          © {new Date().getFullYear()} Elementales. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
