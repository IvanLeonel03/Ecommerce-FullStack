import React from "react";
import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const redirectByRole = async (uid) => {
    const snap = await getDoc(doc(db, "users", uid));

    if (!snap.exists()) return navigate("/dashboard");

    const { role } = snap.data();
    if (role === "admin") navigate("/admin");
    else navigate("/dashboard");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");

    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      setOk("Sesión iniciada correctamente 🎉");
      await redirectByRole(res.user.uid);
    } catch {
      setError("Error al iniciar sesión");
    }
  };

  const handleGoogle = async () => {
    setError("");
    setOk("");

    try {
      const res = await signInWithPopup(auth, googleProvider);
      setOk("Ingresaste con Google 🚀");
      await redirectByRole(res.user.uid);
    } catch {
      setError("No se pudo iniciar con Google");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="p-6 rounded-lg shadow-lg w-80 flex flex-col gap-3"
      >
        <h2 className="text-xl font-bold text-center">Iniciar sesión</h2>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {ok && <p className="text-green-600 text-sm">{ok}</p>}

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded px-3 py-2"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded px-3 py-2"
          required
        />

        <button type="submit" className="bg-black text-white rounded py-2 mt-2">
          Entrar
        </button>

        <div className="text-center text-sm">o</div>

        <button
          type="button"
          onClick={handleGoogle}
          className="border rounded py-2"
        >
          Continuar con Google
        </button>
      </form>
    </div>
  );
}
