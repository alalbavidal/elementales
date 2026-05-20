import Image from "next/image";
import Link from "next/link";

const VIDEO_ID = "u31qwQUeGuM";

function BackgroundVariant() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6">
      <iframe
        title="Hero background video"
        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&showinfo=0&rel=0&disablekb=1&playsinline=1`}
        allow="autoplay; encrypted-media"
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100vw",
          height: "56.25vw",
          minHeight: "100vh",
          minWidth: "177.78vh",
        }}
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 flex flex-col items-center gap-10 max-w-2xl w-full">
        <Image
          src="/logo.svg"
          alt="Elementales"
          width={480}
          height={148}
          priority
          className="w-full max-w-md md:max-w-xl invert"
        />
        <p className="font-sans text-lg md:text-xl text-white/75 text-center max-w-lg leading-relaxed">
          Elementales es el nombre que recibe una categoría de seres mitológicos descritos por
          primera vez en las obras alquímicas de Teofrasto Paracelso (1493-1541). Había cuatro
          tipos, que coincidían con los elementos de la tradición griega. Para el agua las Ondinas
          (ninfas acuáticas), para el fuego Salamandras (hadas de fuego), para la tierra Gnomos y
          para el aire Sílfides (espíritus del viento). En nuestro taller experimentamos la alquimia
          de darle vida a estos seres… deseamos que lo disfruten tanto como nosotras.
        </p>
        <Link href="/store" className="btn-primary">
          Ver colección
        </Link>
      </div>
    </section>
  );
}

function SplitVariant() {
  return (
    <section className="h-screen w-full flex flex-col md:flex-row">
      {/* Top on mobile, left on desktop: logo + text + CTA */}
      <div className="flex flex-col items-center justify-center gap-8 w-full md:w-1/2 bg-bg px-10 py-20 md:px-16 xl:px-24 text-center">
        <Image
          src="/logo.svg"
          alt="Elementales"
          width={400}
          height={123}
          priority
          className="w-full max-w-xs"
        />
        <p className="font-sans text-lg text-muted leading-relaxed max-w-xs">
          Criaturas mitológicas hechas a mano. Cada pieza es única, nacida del barro y la
          imaginación.
        </p>
        <Link href="/store" className="btn-primary">
          Ver colección
        </Link>
      </div>

      {/* Bottom on mobile, right on desktop: video */}
      <div className="relative flex-1 md:flex-none md:w-1/2 overflow-hidden bg-[#1a1714]">
        <iframe
          title="Hero video"
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&showinfo=0&rel=0&disablekb=1&playsinline=1`}
          allow="autoplay; encrypted-media"
          className="absolute pointer-events-none"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "177.78vh",
            height: "100vh",
            minWidth: "100%",
          }}
        />
      </div>
    </section>
  );
}

export default function HeroVideo({
  variant = "background",
}: {
  variant?: "background" | "split";
}) {
  return variant === "split" ? <SplitVariant /> : <BackgroundVariant />;
}
