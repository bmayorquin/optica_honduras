'use client';

import Image from "next/image";
import "flowbite";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useState, useEffect } from "react";

// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

export default function Home() {
  // -----------------------------
  // Estado del carrito y usuario
  // -----------------------------
  const [cantidadCarrito, setCantidadCarrito] = useState(0);
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);

  // -----------------------------
  // Lista de marcas
  // -----------------------------
  const marcas = [
    "/marcas/marca1.png",
    "/marcas/marca2.png",
    "/marcas/marca3.png",
    "/marcas/marca4.png",
    "/marcas/marca5.png",
    "/marcas/marca6.png",
    "/marcas/marca7.png",
    "/marcas/marca8.png",
    "/marcas/marca9.png",
    "/marcas/marca10.png",
    "/marcas/marca11.png",
    "/marcas/marca12.png",
    "/marcas/marca13.png",
  ];

  // -----------------------------
  // useEffect inicial para carrito y usuario
  // -----------------------------
  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem("carrito") || "[]");
    setCantidadCarrito(carrito.reduce((acc, p) => acc + (p.cantidad || 1), 0));

    if (localStorage.getItem("usuario")) setUsuarioLogueado(true);
  }, []);

  return (
    <main className="min-h-screen bg-white p-10">

      {/* -----------------------------
          Header / Navegación
      ----------------------------- */}
      <header className="sticky top-0 z-50 w-full flex flex-col lg:flex-row items-center justify-between bg-white px-4 py-2 gap-6 border-b border-gray-300">
        <div className="flex items-center gap-6">
          <Image src="/logovector.png" alt="Unilen Óptica Logo" width={160} height={140} />
          <div>
            <h1 className="text-3xl font-bold text-black mb-1">Óptica</h1>
            <p className="text-sm text-gray-600 mb-2">Comprometidos con tu claridad.</p>
            <a
              href="https://wa.me/50487954789"
              className="flex items-center gap-2 font-semibold text-black hover:text-red-600 transition"
            >
              <FaWhatsapp className="text-green-500 text-xl" /> 8795-4789
            </a>
          </div>
        </div>

        <nav className="flex flex-wrap gap-6 justify-center">
          {[{ href: "/", label: "Inicio" },
            { href: "/appointment", label: "Agendar cita" },
            { href: "/catalog", label: "Ver catálogo" },
            { href: "/services", label: "Servicios" },
            { href: "/contact", label: "Contacto" },
            { href: "/horario", label: "Horarios" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-md font-semibold text-black hover:text-red-600 transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          {usuarioLogueado ? (
            <a href="/mi-cuenta" className="text-red-600 font-semibold hover:text-black transition">Mi Cuenta</a>
          ) : (
            <a href="/login" className="text-red-600 font-semibold hover:text-black transition">Ingresa aquí</a>
          )}

          <a href="/carrito" className="relative cursor-pointer">
            <AiOutlineShoppingCart className="text-red-600 text-4xl hover:text-black transition" />
            {cantidadCarrito > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cantidadCarrito}
              </span>
            )}
          </a>
        </div>
      </header>

      {/* -----------------------------
          Carrusel Principal / Promos
      ----------------------------- */}
      <div className="flex items-start justify-start px-4 sm:px-0 mb-16 mt-12">
        <div className="flex w-full max-w-5xl flex-col lg:flex-row gap-6">

          {/* Swiper de promociones */}
          <div className="lg:w-1/2 flex justify-start mb-6 lg:mb-0 relative pb-12">
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 3000 }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="w-full"
            >
              <SwiperSlide>
                <Image src="/promos/optica1.jpg" alt="Promo 1" width={400} height={400} className="object-cover rounded-lg" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src="/promos/optica2.jpg" alt="Promo 2" width={400} height={400} className="object-cover rounded-lg" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src="/promos/optica3.jpg" alt="Promo 3" width={400} height={400} className="object-cover rounded-lg" />
              </SwiperSlide>
            </Swiper>
          </div>




          {/* Texto promocional */}
          <div className="lg:w-1/2 flex flex-col justify-center px-6">
            <h2 className="text-3xl font-bold text-red-600 mb-4">Miradas que inspiran confianza</h2>
            <p className="text-lg text-gray-700 mb-6">
              Descubre lentes pensados para resaltar tu estilo y cuidar tu salud visual.
            </p>
            <a href="/catalog" className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-center">
              Ver catálogo
            </a>
          </div>

        </div>
      </div>
      

      {/* -----------------------------
          Carrusel de Marcas
      ----------------------------- */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-center">Nuestras Marcas</h2>
        <hr className="border-t-2 border-black my-8" />
        <div className="overflow-hidden relative">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {marcas.map((marca, index) => (
              <div key={index} className="flex-shrink-0 w-48 h-24 flex items-center justify-center bg-transparent rounded-lg shadow hover:scale-105 transition">
                <Image src={marca} alt={`Marca ${index + 1}`} width={160} height={80} className="object-contain" />
              </div>
            ))}
          </div>
        </div>
        <hr className="border-t-2 border-black my-8" />
      </div>

            


      {/* -----------------------------
          Footer
      ----------------------------- */}
      <footer className="w-full py-10 bg-gradient-to-b from-white to-red-200 px-10 mt-16 text-black">
        <div className="flex flex-col lg:flex-row justify-start items-start gap-25">

          {/* Logo */}
          <div className="flex flex-col items-start mb-6 lg:mb-0">
            <Image src="/logovector.png" alt="Logo Unilen" width={140} height={60} className="object-contain" />
          </div>

          {/* Redes sociales */}
          <div className="flex flex-col font-semibold mb-6 lg:mb-0">
            <span className="mb-3">Redes Sociales</span>
            <a href="https://www.facebook.com/UnilenOptica/?locale=es_LA" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#1877F2] hover:text-[#0c6ae6]">
              <FaFacebookF /> Facebook
            </a>
            <a href="https://www.instagram.com/UnilenOptica/" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#E4405F] hover:text-[#c13584]">
              <FaInstagram /> Instagram
            </a>
            <a href="https://twitter.com/UnilenOptica" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#1DA1F2] hover:text-[#5b2c81]">
              <FaTwitter /> X / Twitter
            </a>
          </div>

          {/* Servicios y cuenta */}
          <div className="flex flex-col lg:flex-row justify-between font-semibold gap-12">

            <div className="flex flex-col mb-6 lg:mb-0">
              <span className="mb-3">Términos Legales</span>
              <a href="/terminos-y-condiciones" className="mt-2 hover:text-gray-200 no-underline">Términos y condiciones</a>
              <a href="/politica-privacidad" className="mt-2 hover:text-gray-200 no-underline">Política de privacidad</a>
            </div>

            <div className="flex flex-col">
              <span className="mb-3">Administrar Cuenta</span>
              <a href="/mi-cuenta" className="mt-3 hover:text-gray-200 no-underline">Mi cuenta</a>
              <a href="/registro" className="mt-2 hover:text-gray-200 no-underline">Registrarme</a>
            </div>

            <div className="flex flex-col">
              <span className="mb-3 font-semibold text-red-600">Sobre Nosotros</span>
              <a href="/sobre-nosotros#mision" className="mt-3 hover:text-red-600 no-underline">Misión</a>
              <a href="/sobre-nosotros#vision" className="mt-2 hover:text-red-600 no-underline">Visión</a>
              <a href="/sobre-nosotros#bolsa" className="mt-2 hover:text-red-600 no-underline">Bolsa de Empleo</a>
            </div>

          </div>
        </div>
      </footer>

      

      {/* -----------------------------
          Estilos CSS adicionales
      ----------------------------- */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </main>
  );
}