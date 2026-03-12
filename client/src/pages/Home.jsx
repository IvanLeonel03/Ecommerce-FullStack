import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [email, setEmail] = useState("");

  // Cargar productos destacados
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Filtrar solo productos activos
        const activeProducts = data.filter(p => p.estado === "activo");
        // Tomar los primeros 8 productos como destacados
        setProducts(activeProducts.slice(0, 8));
      })
      .catch((err) => console.error("Error cargando productos:", err));
  }, []);

  // Manejar suscripción al newsletter
  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      alert(`¡Gracias! Te has suscrito con: ${email}`);
      setEmail("");
    }
  };

  return (
    <>
      {/* SLIDER / BANNER PRINCIPAL */}
      <section className="relative bg-black overflow-hidden">
        {/* Imagen de fondo */}
        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Banner principal"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          
          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80"></div>
          
          {/* Contenido del banner */}
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-wide leading-tight">
              La limpieza que tu auto merece
            </h1>
            
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Transforma tu vehículo con productos de calidad profesional. 
              Brillo impecable en cada detalle.
            </p>
            
            <Link
              to="/productos"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition duration-300 transform hover:scale-105"
            >
              Ver colección
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS DESTACADAS */}
      <section className="max-w-6xl mx-auto mt-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
          Compra por categorías
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Encontrá todo lo que necesitás para el cuidado de tu vehículo
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <Link
            to="/productos?cat=LAVA AUTOS"
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
              <span className="text-6xl">🧼</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
              <h3 className="text-white font-bold text-xl group-hover:text-red-500 transition">
                Lava Autos
              </h3>
              <p className="text-gray-300 text-sm">Limpieza profunda</p>
            </div>
          </Link>

          <Link
            to="/productos?cat=PLASTICOS RENOVADOS"
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-500 flex items-center justify-center">
              <span className="text-6xl">🚘</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
              <h3 className="text-white font-bold text-xl group-hover:text-red-500 transition">
                Plásticos Renovados
              </h3>
              <p className="text-gray-300 text-sm">Brillo garantizado</p>
            </div>
          </Link>

          <Link
            to="/productos?cat=PERFUMES"
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center">
              <span className="text-6xl">🌸</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
              <h3 className="text-white font-bold text-xl group-hover:text-red-500 transition">
                Perfumes
              </h3>
              <p className="text-gray-300 text-sm">Fragancias duraderas</p>
            </div>
          </Link>

          <Link
            to="/productos?cat=ACCESORIOS"
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-500 flex items-center justify-center">
              <span className="text-6xl">✨</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
              <h3 className="text-white font-bold text-xl group-hover:text-red-500 transition">
                Accesorios
              </h3>
              <p className="text-gray-300 text-sm">Todo para detallar</p>
            </div>
          </Link>
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS / MÁS VENDIDOS */}
      <section className="max-w-6xl mx-auto mt-20 px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">
            Los más vendidos
          </h2>
          <Link
            to="/productos"
            className="text-red-600 hover:text-red-700 font-semibold transition"
          >
            Ver todos →
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500">Cargando productos...</p>
          </div>
        )}
      </section>

      {/* SOBRE NOSOTROS */}
      <section className="mt-20 bg-black text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Hecho a mano con amor
          </h2>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            En <strong>Shiny Car</strong> creemos en la limpieza que marca la diferencia. 
            Por eso seleccionamos cada producto pensando en la durabilidad y el brillo perfecto 
            de tu vehículo. Started from a passion for cars and detailing, we created this 
            store to bring professional-quality products directly to your garage.
          </p>
          
          <Link
            to="/informacion"
            className="inline-block border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-3 rounded-lg font-bold transition duration-300"
          >
            Conócenos
          </Link>
        </div>
      </section>

      {/* VENTAJAS / SERVICIOS */}
      <section className="max-w-6xl mx-auto mt-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Envío gratis */}
          <div className="bg-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="font-bold text-lg mb-2">Envío gratis desde 30€</h3>
            <p className="text-gray-600 text-sm">
              Recibí tus productos sin costo adicional
            </p>
          </div>

          {/* Devoluciones fáciles */}
          <div className="bg-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">↩️</div>
            <h3 className="font-bold text-lg mb-2">Devoluciones fáciles (30 días)</h3>
            <p className="text-gray-600 text-sm">
              Si no te gusta, te devolvemos el dinero
            </p>
          </div>

          {/* Pago seguro */}
          <div className="bg-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="font-bold text-lg mb-2">Pago 100% seguro</h3>
            <p className="text-gray-600 text-sm">
              Tus datos están protegidos
            </p>
          </div>

          {/* Atención al cliente */}
          <div className="bg-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-bold text-lg mb-2">Atención al cliente</h3>
            <p className="text-gray-600 text-sm">
              Estamos para ayudarte siempre
            </p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mt-20 bg-red-600 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Suscríbete y obtén un 10% de descuento
          </h2>
          <p className="text-white/80 mb-8">
            Enterate de las novedades y ofertas exclusivas antes que nadie
          </p>
          
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="px-6 py-3 rounded-lg w-full sm:w-80 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition"
            >
              Suscribirme
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white pt-16 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Columna 1: Logo y descripción */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-red-600">Shiny Car</h3>
              <p className="text-gray-400 text-sm mb-4">
                Tu tienda de confianza para productos de limpieza y detailing profesional. 
                Brillo y protección para tu vehículo.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-red-500 transition">📘</a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition">📸</a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition">🐦</a>
              </div>
            </div>

            {/* Columna 2: Enlaces rápidos */}
            <div>
              <h4 className="font-bold text-lg mb-4">Enlaces rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/productos" className="text-gray-400 hover:text-red-500 transition">
                    Productos
                  </Link>
                </li>
                <li>
                  <Link to="/contactos" className="text-gray-400 hover:text-red-500 transition">
                    Contacto
                  </Link>
                </li>
                <li>
                  <Link to="/informacion" className="text-gray-400 hover:text-red-500 transition">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Columna 3: Políticas */}
            <div>
              <h4 className="font-bold text-lg mb-4">Políticas</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/informacion" className="text-gray-400 hover:text-red-500 transition">
                    Envíos
                  </Link>
                </li>
                <li>
                  <Link to="/informacion" className="text-gray-400 hover:text-red-500 transition">
                    Devoluciones
                  </Link>
                </li>
                <li>
                  <Link to="/informacion" className="text-gray-400 hover:text-red-500 transition">
                    Privacidad
                  </Link>
                </li>
              </ul>
            </div>

            {/* Columna 4: Métodos de pago */}
            <div>
              <h4 className="font-bold text-lg mb-4">Medios de pago</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-gray-800 px-3 py-1 rounded text-sm">💳 Visa</span>
                <span className="bg-gray-800 px-3 py-1 rounded text-sm">💳 Mastercard</span>
                <span className="bg-gray-800 px-3 py-1 rounded text-sm">💳 Mercado Pago</span>
                <span className="bg-gray-800 px-3 py-1 rounded text-sm">🏦 Transferencia</span>
              </div>
              <p className="text-gray-500 text-xs">
                © 2026 Shiny Car. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
