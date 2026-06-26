
export default function Header() {
  return (
    <header className="bg-gray-900 text-white">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">Sweet - Regalos y bisutería</span>
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt=""
              className="h-8 w-auto"
            />
          </a>
        </div>

        <div className="hidden items-center gap-8 lg:flex">
          <a href="/Clientes" className="text-sm font-semibold text-white">
            Clientes
          </a>
          <a href="/Facturas" className="text-sm font-semibold text-white">
            Facturas
          </a>
          <a href="/Perfiles" className="text-sm font-semibold text-white">
            Perfiles
          </a>
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a href="/" className="text-sm font-semibold text-white">
            Iniciar sesión <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
