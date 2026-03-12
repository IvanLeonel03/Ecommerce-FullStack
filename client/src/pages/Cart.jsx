import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import apiAuth from "../services/apiAuth";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actualizando, setActualizando] = useState(false);
  const navigate = useNavigate();

  const loadCart = async () => {
    const auth = getAuth();
    const user = auth.currentUser;
    
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const token = await user.getIdToken();
      const res = await apiAuth(token).get("/cart");
      setCart(res.data);
    } catch (err) {
      console.error("Error loading cart:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    setActualizando(true);
    try {
      const token = await user.getIdToken();
      await apiAuth(token).delete(`/cart/${productId}`);
      loadCart();
    } catch (err) {
      console.error("Error removing item:", err);
    } finally {
      setActualizando(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    setActualizando(true);
    try {
      const token = await user.getIdToken();
      await apiAuth(token).put(`/cart/${productId}`, { quantity });
      loadCart();
    } catch (err) {
      console.error("Error updating quantity:", err);
    } finally {
      setActualizando(false);
    }
  };

  // Calcular totales
  const calcularTotales = () => {
    if (!cart || !cart.items || cart.items.length === 0) {
      return { subtotal: 0, items: 0 };
    }

    let subtotal = 0;
    cart.items.forEach(item => {
      if (item.product && item.product.precio) {
        subtotal += item.product.precio * item.quantity;
      }
    });

    return {
      subtotal,
      items: cart.items.reduce((acc, item) => acc + item.quantity, 0)
    };
  };

  const { subtotal, items } = calcularTotales();

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-lg">Cargando carrito...</p>
      </div>
    );
  }

  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <div className="bg-gray-100 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🛒 Tu carrito está vacío
          </h2>
          <p className="text-gray-600 mb-6">
            Inicia sesión para ver tu carrito
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/login"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Iniciar Sesión
            </Link>
            <Link
              to="/productos"
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Ver Productos
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Migas de pan */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-red-600 transition">Inicio</Link>
          </li>
          <li className="text-gray-400">›</li>
          <li className="text-gray-800 font-medium">Carrito</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        🛒 Mi Carrito
      </h1>

      {(!cart || !cart.items || cart.items.length === 0) ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl">
          <p className="text-xl text-gray-600 mb-4">Tu carrito está vacío</p>
          <Link
            to="/productos"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Ver Productos
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.product._id}
                className="flex gap-4 bg-white p-4 rounded-xl shadow border border-gray-100"
              >
                {/* Imagen */}
                <Link to={`/productos/${item.product._id}`}>
                  <img
                    src={`http://localhost:5000/${item.product.imagen}`}
                    alt={item.product.nombre}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </Link>

                {/* Información */}
                <div className="flex-1">
                  <Link
                    to={`/productos/${item.product._id}`}
                    className="font-bold text-gray-800 hover:text-red-600"
                  >
                    {item.product.nombre}
                  </Link>
                  <p className="text-gray-500 text-sm">
                    {item.product.categoria}
                  </p>
                  <p className="text-red-600 font-bold text-xl mt-1">
                    ${item.product.precio}
                  </p>
                </div>

                {/* Cantidad y eliminar */}
                <div className="flex flex-col items-end justify-between">
                  {/* Cantidad */}
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                      disabled={actualizando}
                      className="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                      disabled={actualizando}
                      className="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Eliminar */}
                  <button
                    onClick={() => removeItem(item.product._id)}
                    disabled={actualizando}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Resumen del Pedido
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Productos ({items})</span>
                  <span className="font-semibold">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Envío</span>
                  <span className="font-semibold text-green-600">Gratis</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-red-600">${subtotal}</span>
                </div>
              </div>

              <button
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition"
                onClick={() => alert("Próximamente: Finalizar compra")}
              >
                Finalizar Compra
              </button>

              <Link
                to="/productos"
                className="block text-center mt-4 text-gray-600 hover:text-red-600"
              >
                ← Seguir comprando
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
