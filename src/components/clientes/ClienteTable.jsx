"use client";

export default function ClienteTable({ clientes, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
        <thead className="bg-blue-200">
          <tr>
            <th className="text-left px-4 py-2 border-b">ID</th>
            <th className="text-left px-4 py-2 border-b">Nombre</th>
            <th className="text-left px-4 py-2 border-b">Email</th>
            <th className="text-left px-4 py-2 border-b">Teléfono</th>
            <th className="text-center px-4 py-2 border-b">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.id} className="hover:bg-blue-50">
              <td className="px-4 py-2 border-b">{c.id}</td>
              <td className="px-4 py-2 border-b">{c.nombre}</td>
              <td className="px-4 py-2 border-b">{c.email}</td>
              <td className="px-4 py-2 border-b">{c.telefono}</td>
              <td className="px-4 py-2 border-b text-center flex justify-center gap-2">
                <button
                  onClick={() => onEdit(c)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(c.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
