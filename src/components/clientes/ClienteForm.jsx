"use client";
import { useState, useEffect } from "react";

export default function ClienteForm({ onSubmit, editingId, form, setForm }) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white shadow-lg rounded-lg p-6 mb-8 max-w-md mx-auto border-t-4 border-blue-500"
    >
      <h2 className="text-xl font-medium mb-4 text-gray-700">
        {editingId ? "Editar Cliente" : "Agregar Nuevo Cliente"}
      </h2>

      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Nombre:</label>
        <input
          type="text"
          placeholder="Nombre completo"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Email:</label>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Teléfono:</label>
        <input
          type="text"
          placeholder="Número de teléfono"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className={`w-full ${
          editingId ? "bg-green-600" : "bg-blue-600"
        } text-white py-2 rounded hover:bg-opacity-90 transition`}
      >
        {editingId ? "Actualizar Cliente" : "Agregar Cliente"}
      </button>
    </form>
  );
}
