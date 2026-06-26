import Navigation from "@/components/navbar";
import Footer from "@/components/footer";

const clientes = [
  {
    nombre: "María González",
    rfc: "GOMM800101ABC",
    direccion: "Av. Principal 123, CDMX",
    telefono: "55 1234 5678",
    email: "maria@example.com",
  },
  {
    nombre: "Juan Pérez",
    rfc: "PEPJ850202XYZ",
    direccion: "Calle Sol 45, Querétaro",
    telefono: "442 987 6543",
    email: "juan@example.com",
  },
  {
    nombre: "Ana López",
    rfc: "LOPA900303QWE",
    direccion: "Blvd. Reforma 78, Guadalajara",
    telefono: "333 456 7890",
    email: "ana@example.com",
  },
];

export default function ClientesPage() {
  return (
    
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white p-6">
    <Navigation />  
      <div className="mx-auto max-w-6xl rounded-2xl border border-pink-100 bg-white p-6 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">Clientes</h1>
            <p className="mt-1 text-sm text-zinc-600">
              Listado de clientes registrados en Sweet
            </p>
          </div>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
            {clientes.length} registrados
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-zinc-200">
          <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
            <thead className="bg-zinc-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-zinc-700">Nombre</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">RFC</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">Dirección</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">Teléfono</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">Email</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 bg-white">
              {clientes.map((cliente) => (
                <tr key={cliente.email} className="hover:bg-pink-50">
                  <td className="px-4 py-3 font-medium text-zinc-900">{cliente.nombre}</td>
                  <td className="px-4 py-3 text-zinc-700">{cliente.rfc}</td>
                  <td className="px-4 py-3 text-zinc-700">{cliente.direccion}</td>
                  <td className="px-4 py-3 text-zinc-700">{cliente.telefono}</td>
                  <td className="px-4 py-3 text-zinc-700">{cliente.email}</td>
                  <td className="px-4 py-3 text-zinc-700">
                    <button className="rounded-md bg-pink-500 px-4 py-2 text-sm font-medium text-white hover:bg-pink-600">
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
}