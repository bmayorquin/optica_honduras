// testimonios/page.tsx
import { FaQuoteLeft } from "react-icons/fa";

export default function TestimoniosPage() {
  return (
    <div className="bg-gray-100 py-12 px-6">
      {/* Título principal */}
      <h1 className="text-3xl font-bold text-center mb-10">Testimonios</h1>

      {/* Contenedor de testimonios */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Testimonio 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaQuoteLeft className="text-red-600 text-2xl mb-4" />
          <p className="italic text-gray-700">
            “Mis lentes de UNILEN cambiaron mi día a día. Excelente atención y calidad.”
          </p>
          <span className="block mt-4 text-sm text-gray-500">— María G.</span>
        </div>

        {/* Testimonio 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaQuoteLeft className="text-red-600 text-2xl mb-4" />
          <p className="italic text-gray-700">
            “El examen de la vista fue rápido y profesional. Me siento más seguro con mis nuevos lentes.”
          </p>
          <span className="block mt-4 text-sm text-gray-500">— Carlos R.</span>
        </div>

        {/* Testimonio 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaQuoteLeft className="text-red-600 text-2xl mb-4" />
          <p className="italic text-gray-700">
            “Excelente servicio y precios accesibles. Definitivamente recomiendo UNILEN Óptica.”
          </p>
          <span className="block mt-4 text-sm text-gray-500">— Andrea P.</span>
        </div>
      </div>
    </div>
  );
}