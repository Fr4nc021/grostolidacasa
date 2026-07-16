import Image from "next/image";

const PHONE_DISPLAY = "54 99145-3889";
const PHONE_WA = "5554991453889";
const WA_MESSAGE = "Ola! Quero fazer uma encomenda";
const WA_URL = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(WA_MESSAGE)}`;
const ADDRESS =
  "R. Comendador José Antônio Zaneti, 1794 (ao lado do cemitério parque)";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=R.+Comendador+Jos%C3%A9+Ant%C3%B4nio+Zaneti,+1794,+Bento+Gon%C3%A7alves";

const fofinhoFlavors = [
  { name: "Coco", note: "suave e tropical" },
  { name: "Ninho", note: "creme aveludado" },
  { name: "Laranja", note: "cítrico e aromático" },
  { name: "Açúcar & Canela", note: "doce e crocante (tradicional)" },
];

function MenuStar() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden>
      <path d="M12 2.5l1.6 5.2h5.4l-4.4 3.2 1.7 5.2L12 13.9 7.7 16.1l1.7-5.2-4.4-3.2h5.4L12 2.5z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.98.36 1.94.7 2.86a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.92.34 1.88.57 2.86.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="section-label font-sans text-[11px] font-medium tracking-[0.28em] text-terracotta uppercase">
      <span>{children}</span>
    </p>
  );
}

export default function Home() {
  return (
    <div className="page-bg min-h-full">
      <main className="mx-auto flex w-full max-w-[420px] flex-col items-center px-5 pb-12 pt-8 sm:px-6 sm:pt-10">
        {/* Header meta */}
        <header className="animate-fade-up mb-8 flex w-full items-center justify-between font-sans text-[10px] tracking-[0.22em] text-brown-soft uppercase">
          <span>Receita caseira</span>
          <span>Bento Gonçalves</span>
        </header>

        {/* Logo */}
        <div className="animate-fade-up-delay-1 logo-glow relative mb-7 rounded-full border-[5px] border-paper bg-paper p-1">
          <div className="relative h-[148px] w-[148px] overflow-hidden rounded-full sm:h-[164px] sm:w-[164px]">
            <Image
              src="/logo.jpeg"
              alt="Grostoli da Rua — receita caseira"
              fill
              priority
              sizes="164px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Intro */}
        <section className="animate-fade-up-delay-2 mb-9 text-center">
          <h1 className="font-serif text-[1.85rem] leading-tight text-brown sm:text-[2.1rem]">
            <span className="font-medium text-terracotta">
              Grostoli da Rua
            </span>
          </h1>
          <p className="mt-3 font-sans text-[13px] font-light tracking-wide text-brown-soft">
            Receita caseira · Feito com carinho
          </p>
          <p className="mt-1.5 font-sans text-[13px] font-light text-brown-soft">
            Seja bem-vindo(a)!
          </p>
        </section>

        {/* Links */}
        <section className="animate-fade-up-delay-3 mb-10 w-full">
          <SectionLabel>LINKS</SectionLabel>

          <div className="mt-5 flex flex-col gap-3.5">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-pill flex w-full items-center gap-3.5 rounded-full bg-paper px-3.5 py-3.5 shadow-[var(--shadow)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(196,90,44,0.1)] text-terracotta">
                <PhoneIcon />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block font-serif text-[17px] leading-tight text-brown">
                  Contato para Encomendas
                </span>
                <span className="mt-0.5 block font-sans text-[10px] tracking-[0.14em] text-brown-soft uppercase">
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-pill flex w-full items-center gap-3.5 rounded-full bg-paper px-3.5 py-3.5 shadow-[var(--shadow)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[rgba(196,90,44,0.1)] text-terracotta">
                <PinIcon />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block font-serif text-[17px] leading-tight text-brown">
                  Endereço
                </span>
                <span className="mt-0.5 block font-sans text-[10px] leading-snug tracking-[0.06em] text-brown-soft uppercase">
                  R. Comendador José A. Zaneti, 1794
                </span>
              </span>
            </a>
          </div>
        </section>

        {/* Cardápio */}
        <section className="animate-fade-up-delay-4 mb-10 w-full">
          <SectionLabel>CARDÁPIO</SectionLabel>

          <div className="menu-card mt-5 rounded-[1.75rem] px-6 py-9 text-center sm:px-8 sm:py-10">
            <div
              className="pointer-events-none absolute -right-2 top-8 z-10 flex h-[4.5rem] w-[4.5rem] -rotate-12 flex-col items-center justify-center rounded-full bg-terracotta text-paper shadow-[0_6px_18px_rgba(58,36,24,0.18)] sm:-right-3"
              aria-label="Preço fixo R$ 15,00"
            >
              <span className="font-sans text-[9px] font-medium tracking-[0.2em] uppercase opacity-90">
                preço
              </span>
              <span className="font-serif text-[1.15rem] leading-none">
                R$&nbsp;15
              </span>
            </div>

            <p className="font-sans text-[10px] font-medium tracking-[0.32em] text-terracotta uppercase">
              Carta da casa
            </p>

            <h2 className="mt-2 font-serif text-[1.7rem] leading-snug text-brown sm:text-[1.85rem]">
              Nossos sabores
            </h2>

            <div className="menu-ornament mt-4">
              <MenuStar />
            </div>

            {/* Seco */}
            <div className="mt-8">
              <h3 className="font-serif text-[1.15rem] text-brown">
                Grostoli Seco
              </h3>
              <p className="mt-1 font-sans text-[10px] tracking-[0.2em] text-terracotta uppercase">
                crocante · artesanal
              </p>

              <div className="mt-5 space-y-3.5 text-left">
                <div className="menu-item">
                  <span className="font-serif text-[15px] text-brown">Doce</span>
                  <span className="menu-item-dots" aria-hidden />
                  <span className="font-sans text-[11px] font-light tracking-wide text-brown-soft">
                    clássico
                  </span>
                </div>
                <div className="menu-item">
                  <span className="font-serif text-[15px] text-brown">
                    Salgado
                  </span>
                  <span className="menu-item-dots" aria-hidden />
                  <span className="font-sans text-[11px] font-light tracking-wide text-brown-soft">
                    da fazenda
                  </span>
                </div>
              </div>
            </div>

            <div className="menu-ornament my-8">
              <MenuStar />
            </div>

            {/* Fofinho */}
            <div>
              <h3 className="font-serif text-[1.15rem] text-brown">
                Grostoli Fofinho
              </h3>
              <p className="mt-1 font-sans text-[10px] tracking-[0.2em] text-terracotta uppercase">
                macio · recheado de sabor
              </p>

              <ul className="mt-5 space-y-3.5 text-left">
                {fofinhoFlavors.map((flavor) => (
                  <li key={flavor.name} className="menu-item">
                    <span className="font-serif text-[15px] text-brown">
                      {flavor.name}
                    </span>
                    <span className="menu-item-dots" aria-hidden />
                    <span className="shrink-0 font-sans text-[11px] font-light tracking-wide text-brown-soft">
                      {flavor.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-9 font-sans text-[10px] font-medium tracking-[0.22em] text-terracotta/80 uppercase">
              Peça pelo WhatsApp
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="animate-fade-up-delay-4 w-full text-center">
          <p className="font-sans text-[11px] font-medium tracking-[0.24em] text-terracotta uppercase">
            Obrigado pela visita
          </p>
          <p className="mt-3 mx-auto max-w-[280px] font-sans text-[12px] font-light leading-relaxed text-brown-soft">
            {ADDRESS}
          </p>
          <p className="mt-5 font-sans text-[10px] tracking-wide text-brown-soft/70">
            © {new Date().getFullYear()} — Grostoli da Rua
          </p>
          <p className="mt-4 font-sans text-[10px] tracking-wide text-brown-soft/55">
            Página desenvolvida por{" "}
            <a
              href="https://www.instagram.com/codebyfranco/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-terracotta/80 underline decoration-terracotta/30 underline-offset-2 transition-colors hover:text-terracotta"
            >
              codebyfranco
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
