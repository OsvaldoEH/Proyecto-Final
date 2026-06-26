export default function Footer() {
  return (
    <footer className="border-t border-pink-100 bg-gradient-to-r from-pink-50 via-white to-rose-50 py-8 text-sm text-zinc-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 md:flex-row lg:px-8">
        <div>
          <p className="font-semibold text-zinc-900">Sweet</p>
          <p className="mt-1">Bisutería, joyería y regalos con estilo.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/Clientes" className="transition hover:text-pink-500">
            Clientes
          </a>
          <a href="/Facturas" className="transition hover:text-pink-500">
            Facturas
          </a>
          <a href="/Perfiles" className="transition hover:text-pink-500">
            Perfiles
          </a>
        </div>
      </div>
    </footer>
  );
}
