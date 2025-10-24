"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-8">📊 Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {/* Tarjeta Clientes */}
        <Link href="/clientes">
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <h2 className="text-xl font-semibold mb-2">👥 Clientes</h2>
            <p className="text-gray-600 text-sm">
              Ver, agregar, editar y eliminar clientes registrados.
            </p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg">
              Ir a Clientes
            </button>
          </div>
        </Link>

        {/* Aquí podrías agregar más tarjetas (por ejemplo Productos, Pedidos, etc.) */}
        <div className="bg-white shadow-md rounded-2xl p-6 opacity-60">
          <h2 className="text-xl font-semibold mb-2">📦 Productos</h2>
          <p className="text-gray-600 text-sm">
            (Próximamente) gestión de inventario y precios.
          </p>
        </div>
      </div>
    </main>
  );
}
