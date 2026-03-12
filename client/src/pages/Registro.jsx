import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    username: "",
    email: "",
    password: "",
    password2: "",
    telefono: "",
    direccion: "",
    photoURL: "",
  });

  const [ok, setOk] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Registro con email + contraseña
  const handleRegister = async (e) => {
    e.preventDefault();
    setOk("");
    setError("");

    if (form.password !== form.password2) {
      return setError("❌ Las contraseñas no coinciden");
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, form.email, form.password);

      // Crear documento en Firestore
      await setDoc(doc(db, "users", res.user.uid), {
        uid: res.user.uid,
        email: form.email,
        nombre: form.nombre,
        apellido: form.apellido,
        username: form.username,
        telefono: form.telefono,
        direccion: form.direccion,
        photoURL: form.photoURL || "",
        role: "user",
        profileCompleted: true,
        createdAt: new Date(),
      });

      setOk("🎉 Cuenta creada correctamente");
      navigate("/dashboard"); // ⚡ coincidencia exacta con ruta App.jsx

    } catch (err) {
      console.log(err);
      setError("❌ No se pudo crear la cuenta");
    }
  };

  // Registro / login con Google
  const handleGoogleRegister = async () => {
    setError("");
    setOk("");

    try {
      const res = await signInWithPopup(auth, googleProvider);

      // Verificar si ya existe el documento
      const userDocRef = doc(db, "users", res.user.uid);
      const userSnap = await getDoc(userDocRef);

      if (!userSnap.exists()) {
        await setDoc(userDocRef, {
          uid: res.user.uid,
          email: res.user.email,
          nombre: res.user.displayName?.split(" ")[0] || "",
          apellido: res.user.displayName?.split(" ")[1] || "",
          username: res.user.email.split("@")[0],
          telefono: "",
          direccion: "",
          photoURL: res.user.photoURL || "",
          role: "user",
          profileCompleted: false,
          createdAt: new Date(),
        });
      }

      setOk("🚀 Ingresaste con Google");
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      setError("❌ No se pudo ingresar con Google");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="p-6 rounded-lg shadow-lg w-96 flex flex-col gap-3"
      >
        <h2 className="text-xl font-bold text-center">Crear cuenta</h2>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {ok && <p className="text-green-600 text-sm">{ok}</p>}

        {/* Nombre y apellido */}
        <div className="grid grid-cols-2 gap-2">
          <input
            name="nombre"
            placeholder="Nombre"
            className="border rounded px-3 py-2"
            value={form.nombre}
            onChange={handleChange}
            required
          />
          <input
            name="apellido"
            placeholder="Apellido"
            className="border rounded px-3 py-2"
            value={form.apellido}
            onChange={handleChange}
            required
          />
        </div>

        {/* Username */}
        <input
          name="username"
          placeholder="Nombre de usuario"
          className="border rounded px-3 py-2"
          value={form.username}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          className="border rounded px-3 py-2"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Teléfono */}
        <input
          name="telefono"
          placeholder="Teléfono"
          className="border rounded px-3 py-2"
          value={form.telefono}
          onChange={handleChange}
        />

        {/* Dirección */}
        <input
          name="direccion"
          placeholder="Dirección"
          className="border rounded px-3 py-2"
          value={form.direccion}
          onChange={handleChange}
        />

        {/* Passwords */}
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          className="border rounded px-3 py-2"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password2"
          placeholder="Repetir contraseña"
          className="border rounded px-3 py-2"
          value={form.password2}
          onChange={handleChange}
          required
        />

        <button type="submit" className="bg-black text-white rounded py-2 mt-2">
          Crear cuenta
        </button>

        <div className="text-center text-sm">o</div>

        <button
          type="button"
          onClick={handleGoogleRegister}
          className="border rounded py-2"
        >
          Registrarse con Google
        </button>
      </form>
    </div>
  );
}
