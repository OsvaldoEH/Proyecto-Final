"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Nuevos diseños",
    subtitle: "Descubre colecciones únicas para cada ocasión.",
    image: "/image/banner/Banner-Modelo.jpg",
  },
  {
    title: "Elegancia y brillo",
    subtitle: "Joyas y accesorios que destacan tu estilo.",
    image: "/image/banner/Banner-OroLaminado.png",
  },
  {
    title: "Promociones especiales",
    subtitle: "Aprovecha descuentos exclusivos esta semana.",
    image: "/image/banner/Banner_web.png",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl shadow-xl">
        <div className="relative h-[320px] sm:h-[420px] lg:h-[500px]">
          {slides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === current ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
              <div className="relative z-10 flex h-full flex-col items-start justify-center px-6 py-10 text-white sm:px-10 lg:px-16">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-200">
                  Sweet
                </p>
                <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl lg:text-5xl">
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-lg text-base text-zinc-200 sm:text-lg">
                  {slide.subtitle}
                </p>
                <button className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100">
                  Ver más
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              onClick={() => setCurrent(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === current ? "w-8 bg-white" : "w-2.5 bg-white/60"
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
