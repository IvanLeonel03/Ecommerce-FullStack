import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import api from "../services/api";
import apiAuth from "../services/apiAuth";

export default function ProductoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [agregando, setAgregando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        navigate("/productos");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const agregarAlCarrito = async () => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      setMensaje("Debes iniciar sesión para agregar al carrito");
      return;
    }

    setAgregando(true);
    setMensaje("");

    try {
      const token = await user.getIdToken();
      await apiAuth(token).post("/cart", {
        productId: product._id,
        quantity: cantidad
      });
      setMensaje("✅ Producto agregado al carrito");
      setTimeout(() => setMensaje(""), 3000);
    } catch (err) {
      console.error("Error adding to cart:", err);
      setMensaje("❌ Error al agregar al carrito");
    } finally {
      setAgregando(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center">
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  // Generar estrellas
  const stars = "★".repeat(5) + "☆".repeat(0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Migas de pan */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-red-600 transition">Inicio</Link>
          </li>
          <li className="text-gray-400">›</li>
          <li>
            <Link to="/productos" className="hover:text-red-600 transition">Productos</Link>
          </li>
          <li className="text-gray-400">›</li>
          <li className="text-gray-800 font-medium">{product.nombre}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Imagen del producto */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src={`http://localhost:5000/${product.imagen}`}
            alt={product.nombre}
            className="w-full h-[400px] object-cover"
          />
        </div>

        {/* Información del producto */}
        <div>
          <span className="inline-block bg-red-100 text-red-600 text-sm font-semibold px-3 py-1 rounded-full mb-3">
            {product.categoria}
          </span>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {product.nombre}
          </h1>

          {/* Valoración */}
          <div className="text-yellow-400 text-lg mb-4">
            {stars} <span className="text-gray-400 text-sm">(5 reseñas)</span>
          </div>

          {/* Precio */}
          <div className="mb-6">
            <span className="text-4xl font-bold text-red-600">
              ${product.precio}
            </span>
          </div>

          {/* Descripción */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Descripción</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.descripcion || "Producto de limpieza profesional para vehículos. Mantén tu auto impecable con este producto de alta calidad."}
            </p>
          </div>

          {/* Stock */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">
                ✅ Stock disponible ({product.stock} unidades)
              </span>
            ) : (
              <span className="text-red-600 font-semibold">
                ❌ Sin stock
              </span>
            )}
          </div>

          {/* Cantidad y agregar al carrito */}
          {product.estado === "activo" && product.stock > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-700">Cantidad:</label>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-semibold">{cantidad}</span>
                  <button
                    onClick={() => setCantidad(Math.min(product.stock, cantidad + 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={agregarAlCarrito}
                disabled={agregando}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 disabled:opacity-50"
              >
                {agregando ? "Agregando..." : "🛒 Agregar al Carrito"}
              </button>

              {mensaje && (
                <p className={`text-center font-semibold ${mensaje.includes("✅") ? "text-green-600" : "text-red-600"}`}>
                  {mensaje}
                </p>
              )}
            </div>
          )}

          {product.estado !== "activo" && (
            <div className="bg-gray-100 p-4 rounded-lg text-center">
              <p className="text-gray-600 font-semibold">
                Este producto no está disponible actualmente
              </p>
            </div>
          )}

          {/* Volver */}
          <div className="mt-6">
            <Link
              to="/productos"
              className="text-red-600 hover:text-red-700 font-semibold"
            >
              ← Volver a Productos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
