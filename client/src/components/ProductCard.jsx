import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import apiAuth from "../services/apiAuth";

export default function ProductCard({ product, showDetails = true }) {
  const navigate = useNavigate();
  const [agregando, setAgregando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Generar estrellas aleatorias para valoración (simulado)
  const rating = 5;
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  const agregarAlCarrito = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      setMensaje("Debes iniciar sesión");
      setTimeout(() => setMensaje(""), 2000);
      return;
    }

    setAgregando(true);
    setMensaje("");

    try {
      const token = await user.getIdToken();
      await apiAuth(token).post("/cart", {
        productId: product._id,
        quantity: 1
      });
      setMensaje("✅ Agregado!");
      setTimeout(() => setMensaje(""), 2000);
    } catch (err) {
      console.error("Error adding to cart:", err);
      setMensaje("❌ Error");
      setTimeout(() => setMensaje(""), 2000);
    } finally {
      setAgregando(false);
    }
  };

  const handleClick = () => {
    navigate(`/productos/${product._id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="border border-gray-200 rounded-xl p-4 flex flex-col hover:shadow-xl transition-shadow duration-300 bg-white cursor-pointer"
    >
      {/* Imagen del producto */}
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={`http://localhost:5000/${product.imagen}`}
          alt={product.nombre}
          className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {/* Badge de descuento o nuevo */}
        {product.descuento && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            -{product.descuento}%
          </span>
        )}
        {/* Badge de estado */}
        {product.estado !== "activo" && (
          <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs font-bold px-2 py-1 rounded">
            Pausado
          </span>
        )}
      </div>

      {/* Información del producto */}
      <div className="mt-4 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">
          {product.nombre}
        </h3>
        
        {/* Categoría */}
        <p className="text-gray-500 text-xs mb-2">
          {product.categoria}
        </p>

        {/* Valoración con estrellas */}
        <div className="text-yellow-400 text-sm mb-2">
          {stars}
        </div>

        {/* Precio */}
        <div className="mt-auto">
          <span className="text-2xl font-bold text-red-600">
            ${product.precio}
          </span>
          {product.precioAnterior && (
            <span className="text-gray-400 line-through text-sm ml-2">
              ${product.precioAnterior}
            </span>
          )}
        </div>

        {/* Botones de acción */}
        <div className="mt-3 space-y-2">
          {/* Ver detalles */}
          {showDetails && (
            <button 
              className="w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg font-semibold transition-colors duration-300"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/productos/${product._id}`);
              }}
            >
              Ver detalles
            </button>
          )}
          
          {/* Añadir al carrito */}
          <button 
            onClick={agregarAlCarrito}
            disabled={agregando || product.estado !== "activo"}
            className="w-full bg-black hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {agregando ? "Agregando..." : "Añadir al carrito"}
          </button>
          
          {mensaje && (
            <p className={`text-center text-sm font-semibold ${mensaje.includes("✅") ? "text-green-600" : "text-red-600"}`}>
              {mensaje}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
