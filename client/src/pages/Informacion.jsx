import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Informacion() {
  const [activeSection, setActiveSection] = useState("nosotros");

  // Función para renderizar el contenido según la sección activa
  const renderContent = () => {
    switch (activeSection) {
      case "nosotros":
        return <SobreNosotros />;
      case "faq":
        return <FAQ />;
      case "envios":
        return <PoliticaEnvios />;
      case "devoluciones":
        return <PoliticaDevoluciones />;
      case "terminos":
        return <TerminosCondiciones />;
      case "privacidad":
        return <PoliticaPrivacidad />;
      default:
        return <SobreNosotros />;
    }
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
          <li className="text-gray-800 font-medium">Información</li>
        </ol>
      </nav>

      {/* TÍTULO */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Información
        </h1>
        <p className="text-gray-500 text-lg">
          Todo lo que necesitas saber sobre nosotros y nuestros servicios
        </p>
      </div>

      {/* NAVEGACIÓN POR SECCIONES */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {[
          { id: "nosotros", label: "Sobre Nosotros" },
          { id: "faq", label: "Preguntas Frecuentes" },
          { id: "envios", label: "Envíos" },
          { id: "devoluciones", label: "Devoluciones" },
          { id: "terminos", label: "Términos y Condiciones" },
          { id: "privacidad", label: "Privacidad" },
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeSection === section.id
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* CONTENIDO */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
        {renderContent()}
      </div>
    </div>
  );
}

// === SECCIÓN 1: SOBRE NOSOTROS ===
function SobreNosotros() {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Nuestra Historia
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <p className="text-gray-600 leading-relaxed mb-4">
            <strong>Shiny Car</strong> nació de una pasión genuina por los automóviles y el detalle. 
            Hace algunos años, nos dimos cuenta de que encontrar productos de limpieza profesionales 
            para vehículos era más difícil de lo que debería ser.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Decidimos cambiar eso. Comenzamos seleccionando los mejores productos de detailing 
            y limpieza para crear una tienda que ofreciera calidad profesional directamente 
            en la puerta de tu garage.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Hoy, continuamos con la misión de ayudarte a mantener tu vehículo impecável. 
            Cada producto que vendemos ha sido probado y seleccionado pensando en 
            el brillo y la protección que tu auto merece.
          </p>
        </div>

        <div className="bg-gray-100 rounded-xl p-6">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Nuestra Misión</h3>
          <p className="text-gray-600 mb-6">
            Ofrecer productos de limpieza profesional para vehículos, 
            haciendo que el cuidado de tu auto sea accesible, fácil y satisfactorio.
          </p>

          <h3 className="font-bold text-lg text-gray-800 mb-4">Nuestros Valores</h3>
          <ul className="space-y-2 text-gray-600">
            <li>✅ Calidad profesional en cada producto</li>
            <li>✅ Atención personalizada</li>
            <li>✅ Envíos rápidos y seguros</li>
            <li>✅ Compromiso con tu satisfacción</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 p-6 bg-red-50 rounded-xl">
        <p className="text-gray-700 text-center">
          <strong>¿Tienes alguna consulta?</strong>{" "}
          <Link to="/contactos" className="text-red-600 hover:text-red-700 underline">
            Contáctanos
          </Link>{" "}
          y te ayudaremos con gusto.
        </p>
      </div>
    </div>
  );
}

// === SECCIÓN 2: PREGUNTAS FRECUENTES ===
function FAQ() {
  const faqs = [
    {
      pregunta: "¿Cuánto tarda el envío?",
      respuesta: "Procesamos los pedidos en 24 horas hábiles. El envío estándar tarda entre 3 y 7 días hábiles según tu ubicación. Para envíos express (24-48h), contáctanos para verificar disponibilidad.",
    },
    {
      pregunta: "¿Cómo puedo devolver un producto?",
      respuesta: "Tienes 30 días naturales para devolver cualquier producto. El artículo debe estar sin usar, en su embalagem original y en perfecto estado. Escríbenos a shinycar@gmail.com con tu número de pedido y te enviaremos las instrucciones.",
    },
    {
      pregunta: "¿Qué métodos de pago aceptan?",
      respuesta: "Aceptamos todos los métodos de pago: tarjetas de crédito y débito (Visa, Mastercard, American Express), Mercado Pago, transferencias bancarias y pagos en efectivo contra entrega.",
    },
    {
      pregunta: "¿Hacen envíos a todo el país?",
      respuesta: "Sí, realizamos envíos a todo Argentina. El envío es gratis para compras superiores a $30.000. Para compras menores, el costo de envío varía según tu ubicación.",
    },
    {
      pregunta: "¿Los productos son seguros para mi vehículo?",
      respuesta: "Todos nuestros productos están formulados para uso automotriz profesional. Son seguros para pinturas, plásticos, cromados y interiores de tu vehículo cuando se usan según las instrucciones.",
    },
    {
      pregunta: "¿Ofrecen asesoramiento sobre productos?",
      respuesta: "¡Por supuesto! Contáctanos por WhatsApp o email y nuestro equipo te ayudará a elegir el producto perfecto para las necesidades específicas de tu vehículo.",
    },
  ];

  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Resolvemos tus dudas
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details
            key={index}
            className="group bg-gray-50 rounded-lg cursor-pointer"
          >
            <summary className="flex items-center justify-between p-4 font-medium text-gray-800 list-none">
              {faq.pregunta}
              <span className="transition group-open:rotate-180">
                ▼
              </span>
            </summary>
            <div className="p-4 pt-0 text-gray-600">
              {faq.respuesta}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

// === SECCIÓN 3: POLÍTICA DE ENVÍOS ===
function PoliticaEnvios() {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Información de envío
      </h2>

      <div className="space-y-6">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
            🚚 Costes de envío
          </h3>
          <ul className="text-gray-600 space-y-2">
            <li>• <strong>Envío gratis</strong> para compras superiores a $30.000</li>
            <li>• <strong>Envío estándar</strong>: $2.500 para compras menores a $30.000</li>
            <li>• <strong>Envío express</strong>: Consultar disponibilidad por zona</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
            ⏱️ Plazos de entrega
          </h3>
          <ul className="text-gray-600 space-y-2">
            <li>• Procesamos tu pedido en <strong>24 horas hábiles</strong></li>
            <li>• El envío tarda entre <strong>3 y 7 días hábiles</strong> (según zona)</li>
            <li>• Pedidos realizados antes de las 12:00 se procesan el mismo día</li>
            <li>• Los sábados y domingos no cuentan como días hábiles</li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
            📦 Empresa de mensajería
          </h3>
          <p className="text-gray-600">
            Realizamos envíos a través de empresas líderes en logística: 
            OCA, Correo Argentino, Andreani y Mercado Envíos. 
            Una vez despachado tu pedido, recibirás un código de seguimiento 
            por email para rastrear tu envío en tiempo real.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
            📍 Zonas de entrega
          </h3>
          <p className="text-gray-600">
            Realizamos envíos a todo el territorio argentino. 
            Para envíos a zonas remotas o territorios especiales, 
            el plazo puede extenderse. Contáctanos para más información.
          </p>
        </div>
      </div>
    </div>
  );
}

// === SECCIÓN 4: POLÍTICA DE DEVOLUCIONES ===
function PoliticaDevoluciones() {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Cambios y Devoluciones
      </h2>

      <div className="space-y-6">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3">
            ⏰ Plazo para devoluciones
          </h3>
          <p className="text-gray-600">
            Tienes <strong>30 días naturales</strong> desde la fecha de recepción 
            del producto para solicitar una devolución. Pasado este plazo, 
            no aceptamos devoluciones.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3">
            📋 Condiciones del producto
          </h3>
          <p className="text-gray-600 mb-3">
            Para aceptar tu devolución, el producto debe cumplir con:
          </p>
          <ul className="text-gray-600 space-y-2">
            <li>✅ Estar <strong>sin usar</strong> y en perfecto estado</li>
            <li>✅ Conservar <strong>todas las etiquetas</strong> originales</li>
            <li>✅ Estar en su <strong>embalaje original</strong></li>
            <li>✅ Incluir el <strong>comprobante de compra</strong></li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3">
            📝 Procedimiento de devolución
          </h3>
          <ol className="text-gray-600 space-y-2 list-decimal list-inside">
            <li>Envíanos un email a <strong>shinycar@gmail.com</strong> indicando:</li>
            <li className="ml-4">- Número de pedido</li>
            <li className="ml-4">- Producto(s) a devolver</li>
            <li className="ml-4">- Motivo de la devolución</li>
            <li>Nuestro equipo te responderá en 24-48 horas con las instrucciones</li>
            <li>Embalaja el producto y envíalo a la dirección que te indiquemos</li>
            <li>Recibirás el reembolso en 5-10 días hábiles tras recibir el producto</li>
          </ol>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg text-gray-800 mb-3">
            💰 Reembolso
          </h3>
          <p className="text-gray-600">
            El reembolso se realizará mediante el mismo método de pago utilizado 
            en la compra. Los gastos de envío original no son reembolsables 
            (a menos que el producto llegue dañado o incorrecto).
          </p>
        </div>
      </div>
    </div>
  );
}

// === SECCIÓN 5: TÉRMINOS Y CONDICIONES ===
function TerminosCondiciones() {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Términos y Condiciones
      </h2>

      <div className="text-gray-600 space-y-4 text-sm">
        <p>
          <strong>Última actualización:</strong> 2026
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">1. Aceptación de términos</h3>
        <p>
          Al acceder y utilizar este sitio web, aceptas cumplir y estar bound by 
          estos Términos y Condiciones. Si no estás de acuerdo con alguno de 
          estos términos, por favor no utilices este sitio.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">2. Uso del sitio</h3>
        <p>
          Este sitio web es para uso personal y no comercial. Te comprometes a 
          no utilizar el sitio de manera ilegal o que pueda dañar, deshabilitar 
          o afectar el funcionamiento del sitio.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">3. Cuentas de usuario</h3>
        <p>
          Al registrarte, eres responsable de mantener la confidencialidad de tu 
          cuenta y contraseña. Aceptas ser responsable de todas las actividades 
          que ocurran bajo tu cuenta.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">4. Pedidos y pagos</h3>
        <p>
          Al realizar un pedido, confirmas que toda la información proporcionada 
          es veraz. Nos reservamos el derecho de rechazar o cancelar cualquier 
          pedido a nuestra discreción.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">5. Precios y disponibilidad</h3>
        <p>
          Los precios mostrados están sujetos a cambios sin previo aviso. 
          Los productos están sujetos a disponibilidad. En caso de 
          indisponibilidad, te notificaremos y ofreceremos alternativas.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">6. Propiedad intelectual</h3>
        <p>
          Todo el contenido de este sitio es propiedad de Shiny Car y está 
          protegido por las leyes de propiedad intelectual aplicables.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">7. Limitación de responsabilidad</h3>
        <p>
          Shiny Car no será responsable por daños indirectos, incidentales 
          o consecuentes derivados del uso de este sitio web.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">8. Modificaciones</h3>
        <p>
          Nos reservamos el derecho de modificar estos términos en cualquier 
          momento. Las modificaciones entrarán en vigor desde su publicación 
          en el sitio.
        </p>

        <p className="mt-8 text-gray-500">
          Para cualquier consulta sobre estos términos, contáctanos en 
          shinycar@gmail.com
        </p>
      </div>
    </div>
  );
}

// === SECCIÓN 6: POLÍTICA DE PRIVACIDAD ===
function PoliticaPrivacidad() {
  return (
    <div className="animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Política de Privacidad y Cookies
      </h2>

      <div className="text-gray-600 space-y-4 text-sm">
        <p>
          <strong>Última actualización:</strong> 2026
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">1. Información que recopilamos</h3>
        <p>
          Recopilamos la siguiente información personal:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Nombre y apellido</li>
          <li>Dirección de correo electrónico</li>
          <li>Número de teléfono</li>
          <li>Dirección de envío y facturación</li>
          <li>Información de pago (procesada de forma segura)</li>
          <li>Historial de pedidos</li>
        </ul>

        <h3 className="font-bold text-gray-800 text-lg mt-6">2. Cómo usamos tu información</h3>
        <p>Utilizamos tu información personal para:</p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Procesar y entregar tus pedidos</li>
          <li>Comunicarnos contigo sobre el estado de tu pedido</li>
          <li>Enviarte newsletters y ofertas promocionales (solo si lo autorizas)</li>
          <li>Mejorar nuestra tienda y experiencia de usuario</li>
          <li>Cumplir con obligaciones legales</li>
        </ul>

        <h3 className="font-bold text-gray-800 text-lg mt-6">3. Protección de datos</h3>
        <p>
          Implementamos medidas de seguridad para proteger tu información personal. 
          Tus datos se almacenan de forma segura y el acceso está limitado a 
          personal autorizado. Utilizamos encriptación SSL para todas las transacciones.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">4. Compartición de datos</h3>
        <p>
          <strong>No vendemos</strong> tu información personal a terceros. 
          Compartimos datos solo con:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Proveedores de pago (para procesar transacciones)</li>
          <li>Empresas de envío (para entregar tu pedido)</li>
          <li>Cuando sea requerido por ley</li>
        </ul>

        <h3 className="font-bold text-gray-800 text-lg mt-6">5. Cookies</h3>
        <p>
          Utilizamos cookies para mejorar tu experiencia de navegación. Las cookies 
          nos ayudan a:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Recordar tus preferencias</li>
          <li>Analizar el tráfico del sitio</li>
          <li>Personalizar el contenido</li>
        </ul>
        <p className="mt-2">
          Puedes desactivar las cookies en la configuración de tu navegador, 
          aunque esto puede afectar algunas funciones del sitio.
        </p>

        <h3 className="font-bold text-gray-800 text-lg mt-6">6. Tus derechos</h3>
        <p>Tienes derecho a:</p>
        <ul className="list-disc list-inside space-y-1 ml-4">
          <li>Acceder a tus datos personales</li>
          <li>Rectificar información incorrecta</li>
          <li>Solicitar la eliminación de tus datos</li>
          <li>Opt-out de comunicaciones promocionales</li>
        </ul>

        <h3 className="font-bold text-gray-800 text-lg mt-6">7. Contacto</h3>
        <p>
          Si tienes preguntas sobre esta política de privacidad, contáctanos en 
          <strong> shinycar@gmail.com</strong>
        </p>
      </div>
    </div>
  );
}
