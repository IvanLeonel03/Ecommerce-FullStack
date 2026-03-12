import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Contactos() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular envío del formulario
    console.log("Datos enviados:", formData);
    setEnviado(true);
    // Resetear después de 3 segundos
    setTimeout(() => {
      setEnviado(false);
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        asunto: "",
        mensaje: "",
      });
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* MIGAS DE PAN */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-red-600 transition">
              Inicio
            </Link>
          </li>
          <li className="text-gray-400">›</li>
          <li className="text-gray-800 font-medium">Contacto</li>
        </ol>
      </nav>

      {/* TÍTULO */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          ¿Hablamos?
        </h1>
        <p className="text-gray-500 text-lg">
          Estamos aquí para ayudarte con cualquier consulta
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* FORMULARIO DE CONTACTO */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Envíanos un mensaje
          </h2>

          {enviado ? (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
              <p className="font-bold">¡Mensaje enviado correctamente!</p>
              <p className="text-sm">Te responderemos lo antes posible.</p>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nombre */}
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo *
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                placeholder="Juan Pérez"
              />
            </div>

            {/* Email y Teléfono en fila */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                  placeholder="tuemail@ejemplo.com"
                />
              </div>
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono (opcional)
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition"
                  placeholder="+54 9 11 1234 5678"
                />
              </div>
            </div>

            {/* Asunto */}
            <div>
              <label htmlFor="asunto" className="block text-sm font-medium text-gray-700 mb-2">
                Asunto *
              </label>
              <select
                id="asunto"
                name="asunto"
                value={formData.asunto}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition bg-white"
              >
                <option value="">Selecciona un asunto</option>
                <option value="consulta">Consulta sobre productos</option>
                <option value="pedido">Información sobre pedido</option>
                <option value="envio">Preguntas sobre envíos</option>
                <option value="devolucion">Devoluciones</option>
                <option value="otro">Otro motivo</option>
              </select>
            </div>

            {/* Mensaje */}
            <div>
              <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                Mensaje *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                required
                rows="5"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition resize-none"
                placeholder="Escribe tu mensaje aquí..."
              ></textarea>
            </div>

            {/* Botón enviar */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-[1.02]"
            >
              Enviar mensaje
            </button>
          </form>
        </div>

        {/* INFORMACIÓN DE CONTACTO */}
        <div className="space-y-8">
          {/* Datos de contacto */}
          <div className="bg-black text-white p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">
              Información de contacto
            </h2>

            <div className="space-y-5">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="text-2xl">📧</div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="font-semibold">shinycar@gmail.com</p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-4">
                <div className="text-2xl">📱</div>
                <div>
                  <p className="text-gray-400 text-sm">Teléfono</p>
                  <p className="font-semibold">+54 9 11 2345 6789</p>
                  <p className="text-gray-400 text-sm mt-1">Lun a Vie: 9:00 - 18:00</p>
                </div>
              </div>

              {/* Ubicación */}
              <div className="flex items-start gap-4">
                <div className="text-2xl">📍</div>
                <div>
                  <p className="text-gray-400 text-sm">Ubicación</p>
                  <p className="font-semibold">Zona Sur, Buenos Aires</p>
                  <p className="text-gray-400 text-sm">Argentina</p>
                </div>
              </div>
            </div>
          </div>

          {/* Redes Sociales */}
          <div className="bg-gray-100 p-8 rounded-xl">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Síguenos en redes sociales
            </h2>
            <p className="text-gray-600 mb-6">
              Conoce las últimas novedades, ofertas y consejos de cuidado para tu vehículo
            </p>
            
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com/shiny__car_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:scale-110 transition transform"
              >
                📸
              </a>
              
              {/* Facebook */}
              <a
                href="https://facebook.com/shinycar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:scale-110 transition transform"
              >
                📘
              </a>
              
              {/* WhatsApp */}
              <a
                href="https://wa.me/5491123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full hover:scale-110 transition transform"
              >
                💬
              </a>
            </div>
          </div>

          {/* Horario de atención */}
          <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 mb-3">
              🕐 Horario de atención
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span className="font-medium">9:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábados</span>
                <span className="font-medium">9:00 - 13:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingos</span>
                <span className="font-medium">Cerrado</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* MAPA (Opcional) */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Nuestra ubicación
        </h2>
        <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52563.94437799838!2d-58.48519902547714!3d-34.61504317354559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e68!2sBuenos%20Aires%2C%20CABA!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Shiny Car"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
