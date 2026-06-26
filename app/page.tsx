import Navigation from "@/components/navbar";
import Footer from "@/components/footer";
import Carousel from "@/components/carousel";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top,_#fff7f8_0%,_#fdfcfb_55%,_#f8f1ea_100%)] font-sans text-zinc-800">
      <Navigation />
      <main className="flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
        <section className="mx-auto mb-8 w-full max-w-7xl rounded-[2rem] border border-pink-100 bg-white/80 px-6 py-10 text-center shadow-[0_20px_60px_-20px_rgba(244,114,182,0.25)] backdrop-blur sm:px-10 lg:px-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">
            Bisutería • Joyería • Regalos
          </p>
          <h1 className="mb-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            Descubre la dulzura de Sweet
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-zinc-600">
            Regalos memorables, piezas delicadas y accesorios que iluminan cada ocasión especial.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/Clientes"
              className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-600"
            >
              Ver colecciones
            </a>
            <a
              href="/Facturas"
              className="rounded-full border border-pink-200 px-5 py-2.5 text-sm font-semibold text-pink-600 transition hover:bg-pink-50"
            >
              Ofertas especiales
            </a>
          </div>
        </section>

        <Carousel />

        <section className="mx-auto mt-4 grid w-full max-w-7xl gap-4 md:grid-cols-3">
          {[
            {
              title: "Joyas elegantes",
              text: "Piezas únicas para destacar tu estilo diario o tus momentos especiales.",
            },
            {
              title: "Regalos únicos",
              text: "Ideas perfectas para cumpleaños, bodas, aniversarios y detalles sorpresa.",
            },
            {
              title: "Calidad premium",
              text: "Materiales cuidadosos y acabados que transmiten belleza y elegancia.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-2 text-lg font-semibold text-zinc-900">{card.title}</h3>
              <p className="text-sm leading-7 text-zinc-600">{card.text}</p>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
