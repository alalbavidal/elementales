"use client";

export default function ContactButton({ productName }: { productName: string }) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const message = encodeURIComponent(`Hola, me interesa la pieza: ${productName}`);
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full bg-accent text-white font-sans text-sm font-semibold uppercase tracking-[0.2em] text-center py-4 px-6 transition-colors duration-200 hover:bg-accent/90"
    >
      Consultar por WhatsApp
    </a>
  );
}
