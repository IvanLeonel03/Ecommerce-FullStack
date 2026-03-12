import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("TODOS");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("destacados");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [searchParams] = useSearchParams();

  // Obtener categoría de URL si existe
  useEffect(() => {
    const catParam = searchParams.get("cat");
    if (catParam) {
      setCategory(catParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        // Filtrar solo productos activos para la página pública
        const activeProducts = res.data.filter(p => p.estado === "activo");
        setProducts(activeProducts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtrar productos
  const filteredProducts = products
    .filter((p) =>
      category === "TODOS" ? true : p.categoria === category
    )
    .filter((p) =>
      p.nombre.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => p.precio >= priceRange.min && p.precio <= priceRange.max);

  // Ordenar productos
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "precio-menor":
        return a.precio - b.precio;
      case "precio-mayor":
        return b.precio - a.precio;
      case "nombre-asc":
        return a.nombre.localeCompare(b.nombre);
      case "novedades":
      default:
        return 0;
    }
  });

  // Obtener categorías únicas para el filtro
  const categories = ["TODOS", ...new Set(products.map((p) => p.categoria))];

  // Rango de precios
  const priceRanges = [
    { label: "Todos los precios", min: 0, max: 10000 },
    { label: "Menos de $1.000", min: 0, max: 1000 },
    { label: "$1.000 - $2.000", min: 1000, max: 2000 },
    { label: "$2.000 - $3.000", min: 2000, max: 3000 },
    { label: "Más de $3.000", min: 3000, max: 10000 },
  ];

  if (loading) return <p className="text-center mt-10">Cargando productos...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* MIGAS DE PAN */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-red-600 transition">
              Inicio
            </Link>
          </li>
          <li className="text-gray-400">›</li>
          <li className="text-gray-800 font-medium">Productos</li>
          {category !== "TODOS" && (
            <>
              <li className="text-gray-400">›</li>
              <li className="text-red-600 font-medium">{category}</li>
            </>
          )}
        </ol>
      </nav>

      {/* TÍTULO */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          {category === "TODOS" ? "Todos los Productos" : category}
        </h1>
        <p className="text-gray-500 mt-2">
          {sortedProducts.length} producto{sortedProducts.length !== 1 ? "s" : ""} encontrado{sortedProducts.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* SIDEBAR - FILTROS */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          {/* Buscador */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Buscar</h3>
            <input
              type="text"
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600 transition"
            />
          </div>

          {/* Filtro por categoría */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Categorías</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition ${
                    category === cat
                      ? "bg-red-600 text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {cat === "TODOS" ? "Todas las categorías" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Filtro por precio */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-3">Precio</h3>
            <div className="space-y-2">
              {priceRanges.map((range, index) => (
                <button
                  key={index}
                  onClick={() => setPriceRange({ min: range.min, max: range.max })}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition ${
                    priceRange.min === range.min && priceRange.max === range.max
                      ? "bg-red-600 text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1">
          {/* ORDENAR POR */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600 transition bg-white"
              >
                <option value="destacados">Destacados</option>
                <option value="precio-menor">Precio: menor a mayor</option>
                <option value="precio-mayor">Precio: mayor a menor</option>
                <option value="nombre-asc">Nombre: A-Z</option>
                <option value="novedades">Novedades</option>
              </select>
            </div>

            {/* VISTA DE CUADRÍCULA */}
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm">Ver:</span>
              <button className="p-2 bg-red-600 text-white rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* CUADRÍCULA DE PRODUCTOS */}
          {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No se encontraron productos</p>
              <button
                onClick={() => {
                  setCategory("TODOS");
                  setSearch("");
                  setPriceRange({ min: 0, max: 10000 });
                }}
                className="mt-4 text-red-600 hover:text-red-700 font-medium"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {/* TEXTO SEO */}
          <div className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Productos de limpieza profesional para vehículos
            </h2>
            <p className="text-gray-600 leading-relaxed">
              En <strong>Shiny Car</strong> encontrarás la mejor selección de productos de detailing y limpieza para tu vehículo. 
              Desde shampoos de lavado premium hasta renovadores de plásticos, perfumes de larga duración y accesorios profesionales. 
              Todos nuestros productos están diseñados para garantizar el brillo y la protección que tu auto merece. 
              ¡Dale a tu vehículo el cuidado que se merece con nuestra línea completa de productos de limpieza profesional!
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
