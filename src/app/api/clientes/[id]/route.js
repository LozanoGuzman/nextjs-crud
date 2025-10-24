import { pool } from "@/lib/db";

// PUT: Actualizar un cliente existente
export async function PUT(req, { params }) {
  const { id } = params;
  const data = await req.json();
  const { nombre, email, telefono } = data;

  await pool.query(
    "UPDATE cliente SET nombre = ?, email = ?, telefono = ? WHERE id = ?",
    [nombre, email, telefono, id]
  );

  return Response.json({ message: "Cliente actualizado" });
}

// DELETE: Eliminar un cliente
export async function DELETE(req, { params }) { // req la petición HTTP.
  const { id } = params; // obtiene el id de la URL
  await pool.query("DELETE FROM cliente WHERE id = ?", [id]);
  return Response.json({ message: "Cliente eliminado" });
}
