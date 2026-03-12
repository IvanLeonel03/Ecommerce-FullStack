import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

import CartIcon from "../assets/Cart.png";
import LogoShiny from "../assets/LogoShiny.jpg";
import "../index.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);


  // Detectar usuario logueado
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setRole(null);

      if (currentUser) {
        try {
          const snap = await getDoc(doc(db, "users", currentUser.uid));
          if (snap.exists()) {
            setRole(snap.data().role);
          }
        } catch (error) {
          console.log("Error obteniendo rol:", error);
        }
      }
    });

    return () => unsub();
  }, []);


  // Buscar
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Buscando:", query);
  };

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Sesión cerrada");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="Navbar shadow mb-6">

      {/* BARRA SUPERIOR ANUNCIOS */}
      <section>
        <div className="Top-Nav-Bar overflow-hidden">
          <p className="text-center text-sm p-2 Offers-Top-Bar animate-marquee">
            Productos para detailing y lavado de vehículos 🏎️ —
            Punto oficial @toxic_shine ☠️ — Instagram @shiny__car_ —
            📍 Zona sur — 📦 Envíos a todo el país y punto de encuentro —
          </p>
        </div>
      </section>

      {/* FILA SUPERIOR */}
      <div className="w-full flex items-center justify-between px-6 py-3">

        {/* 🔍 IZQUIERDA — BUSCADOR */}
        <div className="w-1/3 flex justify-start">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border rounded-lg px-3 py-2 w-48"
            />
          </form>
        </div>

        {/* 🖼️ CENTRO — LOGO */}
        <div className="w-1/3 flex justify-center">
          <Link to="/">
            <img
              src={LogoShiny}
              alt="Logo Shiny"
              className="h-20 w-20 object-contain cursor-pointer"
            />
          </Link>
        </div>

        {/* 🔑 DERECHA — LOGIN / USUARIO / CARRITO */}
        <div className="w-1/3 flex justify-end items-center space-x-4">

          {/* 👉 SI NO HAY USUARIO */}
          {!user && (
            <>
              <Link to="/login" className="text-sm Links">Iniciar Sesión</Link>
              <Link to="/registro" className="text-sm Links">Crear Cuenta</Link>
            </>
          )}

          {/* 👉 SI HAY USUARIO */}
          {user && (
            <div className="flex items-center gap-2 ">

              <Link to="/dashboard" className="profile-link flex items-center gap-2 hover:opacity-80">

                {/* FOTO */}
                <img
                  src={user.photoURL || "https://via.placeholder.com/40"}
                  alt="Foto perfil"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover cursor-pointer"
                />

                {/* NOMBRE */}
                <span className="text-sm name-usuario cursor-pointer ">
                  {user.displayName || user.email}
                </span>

              </Link>

              <button
                onClick={handleLogout}
                className="text-sm text-red-600"
              >
                Salir
              </button>
            </div>

          )}

          {/* 🛒 CARRITO */}
          <Link to="/cart" className="relative">
            <img
              src={CartIcon}
              alt="Carrito"
              className="h-5 w-5 object-contain cursor-pointer Cart-Icon"
            />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* MENÚ INFERIOR */}
      <div className="space-x-6 mt-2 Links-Nav w-full text-center py-2">
        <Link to="/" className="text-sm Links">Home</Link>
        <Link to="/productos" className="text-sm Links">Productos</Link>
        <Link to="/contactos" className="text-sm Links">Contactos</Link>
        <Link to="/informacion" className="text-sm Links">Información</Link>

        {role === "admin" && (
          <Link to="/admin" className="text-sm Links text-red-600 font-semibold">
            Panel Admin
          </Link>
        )}

      </div>

    </nav>
  );
}
