"use client";

import { useEffect, useState } from "react";
import ClienteForm from "@/components/clientes/ClienteForm";
import ClienteTable from "@/components/clientes/ClienteTable";

export default function ClientesPage() {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchClientes();
  }, []);

  async function fetchClientes() {
    const res = await fetch("/api/clientes");
    const data = await res.json();
    setClientes(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      await fetch(`/api/clientes/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditingId(null);
    } else {
      await fetch("/api/clientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({ nombre: "", email: "", telefono: "" });
    fetchClientes();
  }

  async function deleteCliente(id) {
    await fetch(`/api/clientes/${id}`, { method: "DELETE" });
    fetchClientes();
  }

  function editCliente(cliente) {
    setForm({
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
    });
    setEditingId(cliente.id);
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 p-6">
      <h1 className="text-3xl font-semibold mb-6 text-center text-gray-800">
        Gestión de Clientes
      </h1>

      <ClienteForm
        onSubmit={handleSubmit}
        editingId={editingId}
        form={form}
        setForm={setForm}
      />

      <ClienteTable
        clientes={clientes}
        onEdit={editCliente}
        onDelete={deleteCliente}
      />
    </div>
  );
}
