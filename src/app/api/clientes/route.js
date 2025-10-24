import { pool } from "@/lib/db";

export async function GET() {
  const [rows] = await pool.query("SELECT * FROM cliente");
  return Response.json(rows);
}

export async function POST(req) {
  const data = await req.json();
  const { nombre, email, telefono } = data;

  await pool.query(
    "INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)",
    [nombre, email, telefono]
  );

  return Response.json({ message: "Cliente creado" });
}
