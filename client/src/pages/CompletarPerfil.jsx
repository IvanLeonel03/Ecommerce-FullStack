import React, { useState } from "react";
import { auth } from "../firebase";
import { db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function CompletarPerfil() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    telefono: "",
    direccion: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    await updateDoc(doc(db, "users", auth.currentUser.uid), {
      telefono: form.telefono,
      direccion: form.direccion,
      profileCompleted: true,
    });

    navigate("/Dashboard");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSave}
        className="p-6 shadow rounded w-96 flex flex-col gap-3"
      >
        <h2 className="text-xl font-bold text-center">
          Completar perfil
        </h2>

        <input
          name="telefono"
          placeholder="Teléfono"
          className="border rounded px-3 py-2"
          onChange={handleChange}
          required
        />

        <input
          name="direccion"
          placeholder="Dirección"
          className="border rounded px-3 py-2"
          onChange={handleChange}
          required
        />

        <button className="bg-black text-white py-2 rounded">
          Guardar
        </button>
      </form>
    </div>
  );
}
