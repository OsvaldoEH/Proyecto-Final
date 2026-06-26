import Navigation from "@/components/navbar";
import Footer from "@/components/footer";

const Perfiles = [
  {
    nombre: "María González"
  },
  {
    nombre: "Juan Pérez" 
  },
  {
    nombre: "Ana López"
  },
];

export default function ClientesPage() {
  return (
    
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white p-6">
    <Navigation />  
      <div className="mx-auto max-w-6xl rounded-2xl border border-pink-100 bg-white p-6 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900">Perfiles</h1>
            <p className="mt-1 text-sm text-zinc-600">
              Listado de Perfiles registrados en Sweet
            </p>
          </div>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
            {Perfiles.length} registrados
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-zinc-200">
          <table className="min-w-full divide-y divide-zinc-200 text-left text-sm">
            <thead className="bg-zinc-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-zinc-700">Nombre</th>
                <th className="px-4 py-3 font-semibold text-zinc-700">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 bg-white">
              {Perfiles.map((perfil, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 font-medium text-zinc-900">{perfil.nombre}</td>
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