import React, { useState, useEffect } from "react";
import axios from "axios";
import { auth } from "../firebase";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("agregar");

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* TÍTULO */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
        <p className="text-gray-500 mt-2">Gestiona tus productos y pedidos</p>
      </div>

      {/* TABS DE NAVEGACIÓN */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveTab("agregar")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === "agregar"
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          ➕ Agregar Producto
        </button>
        <button
          onClick={() => setActiveTab("gestionar")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === "gestionar"
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          📝 Gestionar Productos
        </button>
        <button
          onClick={() => setActiveTab("estadisticas")}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            activeTab === "estadisticas"
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          📊 Estadísticas
        </button>
      </div>

      {/* CONTENIDO SEGÚN TAB */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        {activeTab === "agregar" && <AgregarProducto />}
        {activeTab === "gestionar" && <GestionarProductos />}
        {activeTab === "estadisticas" && <Estadisticas />}
      </div>
    </div>
  );
}

// === COMPONENTE: AGREGAR PRODUCTO ===
function AgregarProducto() {
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    categoria: "LAVA AUTOS",
    descripcion: "",
    stock: "",
    estado: "activo",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    if (!img.type.startsWith("image/")) {
      return setError("Solo se permiten imágenes");
    }

    if (img.size > 2 * 1024 * 1024) {
      return setError("La imagen no puede superar 2MB");
    }

    setError("");
    setFile(img);
    setPreview(URL.createObjectURL(img));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Debes subir una imagen");

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const token = await auth.currentUser.getIdToken();

      const formData = new FormData();
      formData.append("nombre", form.nombre);
      formData.append("precio", form.precio);
      formData.append("categoria", form.categoria);
      formData.append("descripcion", form.descripcion);
      formData.append("stock", form.stock);
      formData.append("estado", form.estado);
      formData.append("imagen", file);

      await axios.post(
        "http://localhost:5000/api/admin/products",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Producto cargado correctamente ✅");
      
      setForm({
        nombre: "",
        precio: "",
        categoria: "LAVA AUTOS",
        descripcion: "",
        stock: "",
        estado: "activo",
      });
      setFile(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      setError("Error al cargar el producto");
    }

    setLoading(false);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Agregar Nuevo Producto
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* NOMBRE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre del producto *
          </label>
          <input
            name="nombre"
            placeholder="Ej: Shampoo Premium para Autos"
            value={form.nombre}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600"
            required
          />
        </div>

        {/* PRECIO */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Precio *
          </label>
          <input
            name="precio"
            type="number"
            placeholder="Ej: 2500"
            value={form.precio}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600"
            required
          />
        </div>

        {/* CATEGORÍA */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoría *
          </label>
          <select
            name="categoria"
            value={form.categoria}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 bg-white"
          >
            <option value="LAVA AUTOS">Lava Autos</option>
            <option value="PLASTICOS RENOVADOS">Plásticos Renovados</option>
            <option value="PERFUMES">Perfumes</option>
            <option value="ACCESORIOS">Accesorios</option>
          </select>
        </div>

        {/* STOCK */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Stock *
          </label>
          <input
            name="stock"
            type="number"
            placeholder="Cantidad disponible"
            value={form.stock}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600"
            required
          />
        </div>

        {/* ESTADO */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Estado
          </label>
          <select
            name="estado"
            value={form.estado}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 bg-white"
          >
            <option value="activo">Activo</option>
            <option value="pausado">Pausado</option>
          </select>
        </div>

        {/* IMAGEN */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Imagen del producto *
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600"
          />

          {preview && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
              <img
                src={preview}
                alt="preview"
                className="w-40 h-40 object-cover rounded-lg border-2 border-gray-200"
              />
            </div>
          )}
        </div>

        {/* DESCRIPCIÓN - OCUPA TODO EL ANCHO */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            name="descripcion"
            placeholder="Describe las características del producto..."
            value={form.descripcion}
            onChange={handleChange}
            rows="4"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 resize-none"
          />
        </div>

        {/* BOTÓN SUBMIT */}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 disabled:opacity-50"
          >
            {loading ? "Subiendo producto..." : "Guardar Producto"}
          </button>
        </div>
      </form>
    </div>
  );
}

// === COMPONENTE: GESTIONAR PRODUCTOS ===
function GestionarProductos() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("TODOS");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Obtener token para ver todos los productos (incluyendo pausados)
      const token = await auth.currentUser?.getIdToken();
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      
      const res = await axios.get("http://localhost:5000/api/products", config);
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este producto?")) return;

    try {
      const token = await auth.currentUser.getIdToken();
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
      alert("Producto eliminado ✅");
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el producto");
    }
  };

  const startEditing = (product) => {
    setEditingId(product._id);
    setEditForm({ ...product });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async (id) => {
    try {
      const token = await auth.currentUser.getIdToken();
      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        editForm,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setEditingId(null);
      fetchProducts();
      alert("Producto actualizado ✅");
    } catch (err) {
      console.error(err);
      alert("Error al actualizar el producto");
    }
  };

  // Filtrar productos
  const filteredProducts = products
    .filter((p) =>
      filterCategory === "TODOS" ? true : p.categoria === filterCategory
    )
    .filter((p) =>
      p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const categories = ["TODOS", ...new Set(products.map((p) => p.categoria))];

  if (loading) return <div className="p-8 text-center">Cargando productos...</div>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Gestionar Productos
      </h2>

      {/* FILTROS */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-red-600 bg-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "TODOS" ? "Todas las categorías" : cat}
            </option>
          ))}
        </select>
      </div>

      {/* TABLA DE PRODUCTOS */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-3 border-b">Imagen</th>
              <th className="text-left p-3 border-b">Nombre</th>
              <th className="text-left p-3 border-b">Precio</th>
              <th className="text-left p-3 border-b">Categoría</th>
              <th className="text-left p-3 border-b">Stock</th>
              <th className="text-left p-3 border-b">Estado</th>
              <th className="text-center p-3 border-b">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50 border-b">
                {/* IMAGEN */}
                <td className="p-3">
                  <img
                    src={`http://localhost:5000/${product.imagen}`}
                    alt={product.nombre}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                </td>

                {/* NOMBRE */}
                <td className="p-3">
                  {editingId === product._id ? (
                    <input
                      type="text"
                      value={editForm.nombre}
                      onChange={(e) =>
                        setEditForm({ ...editForm, nombre: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded px-2 py-1"
                    />
                  ) : (
                    <span className="font-medium">{product.nombre}</span>
                  )}
                </td>

                {/* PRECIO */}
                <td className="p-3">
                  {editingId === product._id ? (
                    <input
                      type="number"
                      value={editForm.precio}
                      onChange={(e) =>
                        setEditForm({ ...editForm, precio: e.target.value })
                      }
                      className="w-24 border border-gray-300 rounded px-2 py-1"
                    />
                  ) : (
                    <span className="text-green-600 font-bold">
                      ${product.precio}
                    </span>
                  )}
                </td>

                {/* CATEGORÍA */}
                <td className="p-3">
                  {editingId === product._id ? (
                    <select
                      value={editForm.categoria}
                      onChange={(e) =>
                        setEditForm({ ...editForm, categoria: e.target.value })
                      }
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="LAVA AUTOS">Lava Autos</option>
                      <option value="PLASTICOS RENOVADOS">Plásticos Renovados</option>
                      <option value="PERFUMES">Perfumes</option>
                      <option value="ACCESORIOS">Accesorios</option>
                    </select>
                  ) : (
                    <span className="text-gray-600">{product.categoria}</span>
                  )}
                </td>

                {/* STOCK */}
                <td className="p-3">
                  {editingId === product._id ? (
                    <input
                      type="number"
                      value={editForm.stock}
                      onChange={(e) =>
                        setEditForm({ ...editForm, stock: e.target.value })
                      }
                      className="w-20 border border-gray-300 rounded px-2 py-1"
                    />
                  ) : (
                    <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
                      {product.stock}
                    </span>
                  )}
                </td>

                {/* ESTADO */}
                <td className="p-3">
                  {editingId === product._id ? (
                    <select
                      value={editForm.estado}
                      onChange={(e) =>
                        setEditForm({ ...editForm, estado: e.target.value })
                      }
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="activo">Activo</option>
                      <option value="pausado">Pausado</option>
                    </select>
                  ) : (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.estado === "activo"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.estado}
                    </span>
                  )}
                </td>

                {/* ACCIONES */}
                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    {editingId === product._id ? (
                      <>
                        <button
                          onClick={() => saveEdit(product._id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                          💾
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                        >
                          ✕
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(product)}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                        >
                          🗑️
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center py-8 text-gray-500">
          No se encontraron productos
        </p>
      )}
    </div>
  );
}

// === COMPONENTE: ESTADÍSTICAS ===
function Estadisticas() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    activos: 0,
    pausados: 0,
    sinStock: 0,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      // Obtener token para ver todos los productos (incluyendo pausados)
      const token = await auth.currentUser?.getIdToken();
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      
      const res = await axios.get("http://localhost:5000/api/products", config);
      const data = res.data;
      setProducts(data);
      
      setStats({
        total: data.length,
        activos: data.filter((p) => p.estado === "activo").length,
        pausados: data.filter((p) => p.estado === "pausado").length,
        sinStock: data.filter((p) => p.stock === 0).length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const getCategoryStats = () => {
    const categories = {};
    products.forEach((p) => {
      categories[p.categoria] = (categories[p.categoria] || 0) + 1;
    });
    return categories;
  };

  const categoryStats = getCategoryStats();

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Estadísticas del Catálogo
      </h2>

      {/* TARJETAS DE ESTADÍSTICAS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl">
          <p className="text-blue-100">Total de Productos</p>
          <p className="text-4xl font-bold mt-2">{stats.total}</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl">
          <p className="text-green-100">Productos Activos</p>
          <p className="text-4xl font-bold mt-2">{stats.activos}</p>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl">
          <p className="text-yellow-100">Productos Pausados</p>
          <p className="text-4xl font-bold mt-2">{stats.pausados}</p>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-xl">
          <p className="text-red-100">Sin Stock</p>
          <p className="text-4xl font-bold mt-2">{stats.sinStock}</p>
        </div>
      </div>

      {/* ESTADÍSTICAS POR CATEGORÍA */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Productos por Categoría
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(categoryStats).map(([category, count]) => (
            <div
              key={category}
              className="bg-white p-4 rounded-lg border border-gray-200"
            >
              <p className="text-gray-600 text-sm">{category}</p>
              <p className="text-2xl font-bold text-gray-800">{count}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
