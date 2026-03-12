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
  const [cantidadCarrito, setCantidadCarrito] = useState(0);
  const [usuarioLogueado, setUsuarioLogueado] = useState(false);

  const marcas = [
    "/marcas/marca1.png","/marcas/marca2.png","/marcas/marca3.png",
    "/marcas/marca4.png","/marcas/marca5.png","/marcas/marca6.png",
    "/marcas/marca7.png","/marcas/marca8.png","/marcas/marca9.png",
    "/marcas/marca10.png","/marcas/marca11.png","/marcas/marca12.png",
    "/marcas/marca13.png"
  ];

  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem("carrito") || "[]");
    setCantidadCarrito(carrito.reduce((acc, p) => acc + (p.cantidad || 1), 0));
    if (typeof window !== "undefined" && localStorage.getItem("usuario")) {
      setUsuarioLogueado(true);
    }
  }, []);

  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
    "/videos/video3.mp4",
    "/videos/video4.mp4",
    "/videos/video5.mp4",
    "/videos/video6.mp4"
  ];

  return (
    <main className="min-h-screen bg-white p-6 lg:p-10">

      {/* ------------------ Header ------------------ */}
      <header className="sticky top-0 z-50 w-full flex flex-col lg:flex-row items-center justify-between bg-white px-4 py-2 gap-6 border-b border-gray-300">
        <div className="flex items-center gap-6">
          <Image src="/logovector.png" alt="Unilen Óptica Logo" width={160} height={140} />
          <div>
            <h1 className="text-3xl font-bold text-black mb-1">Óptica</h1>
            <p className="text-sm text-gray-600 mb-2">Comprometidos con tu claridad.</p>
            <a href="https://wa.me/50487954789" className="flex items-center gap-2 font-semibold text-black hover:text-red-600 transition">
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
            { href: "/horario", label: "Horarios" }
          ].map((item) => (
            <a key={item.href} href={item.href} className="px-4 py-2 rounded-md font-semibold text-black hover:text-red-600 transition">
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

      {/* ------------------ Hero Section ------------------ */}
      <div className="max-w-[1440px] mx-auto px-4 mt-12 mb-16">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-12">

          {/* Carrusel de Imágenes */}
          <div className="w-full lg:w-[350px] flex-shrink-0">
            <div className="rounded-lg overflow-hidden shadow-xl h-[400px]">
              <Swiper spaceBetween={0} slidesPerView={1} loop autoplay={{ delay: 3000 }} modules={[Autoplay]} className="w-full h-full">
                {["/promos/optica1.jpg","/promos/optica2.jpg","/promos/optica3.jpg"].map((src, idx) => (
                  <SwiperSlide key={idx}>
                    <Image src={src} alt={`Promo ${idx+1}`} width={350} height={400} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Texto central */}
          <div className="flex-grow flex flex-col justify-center px-4 space-y-8">
            <div className="max-w-md">
              <h2 className="text-4xl font-bold text-red-600 leading-tight">Miradas que inspiran confianza</h2>
              <p className="text-lg text-gray-700 mt-6">
                Descubre lentes pensados para resaltar tu estilo y cuidar tu salud visual con la mejor tecnología.
              </p>
            </div>
            <a href="/catalog" className="w-full max-w-md py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-lg text-center uppercase tracking-wider">
              Ver catálogo
            </a>
          </div>

          {/* Carrusel de Videos */}
          <div className="w-full lg:w-[350px] flex-shrink-0 flex flex-col">
            <h3 className="text-center font-bold text-gray-700 mb-4 uppercase tracking-widest text-sm">Nuestra Experiencia</h3>
            <div className="rounded-lg overflow-hidden shadow-xl h-[400px] bg-black">
              <Swiper
                spaceBetween={0}
                slidesPerView={1}
                loop
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                modules={[Autoplay, Pagination]}
                className="w-full h-full"
              >
                {videos.map((videoSrc, index) => (
                  <SwiperSlide key={index}>
                    <div className="w-full h-full">
                      <video key={videoSrc} src={videoSrc} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

        </div>
      </div>

      {/* ------------------ Carrusel de Marcas ------------------ */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-center">Nuestras Marcas</h2>
        <hr className="border-t-2 border-white my-8" />
        <div className="overflow-hidden relative">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {marcas.concat(marcas).map((marca, idx) => (
              <div key={idx} className="flex-shrink-0 w-48 h-24 flex items-center justify-center bg-transparent rounded-lg shadow hover:scale-105 transition">
                <Image src={marca} alt={`Marca ${idx+1}`} width={160} height={80} className="object-contain" />
              </div>
            ))}
          </div>
        </div>
        <hr className="border-t-2 border-white my-8" />
      </div>

      {/* ------------------ Footer ------------------ */}
      <footer className="w-full py-10 bg-gradient-to-b from-white to-red-300 px-10 mt-16 text-black">
        <div className="flex flex-col lg:flex-row justify-start items-start gap-20">
          <div className="flex flex-col items-start mb-6 lg:mb-0">
            <Image src="/logovector.png" alt="Logo Unilen" width={140} height={60} className="object-contain" />
          </div>

          <div className="flex flex-col font-semibold mb-6 lg:mb-0">
            <span className="mb-3">Redes Sociales</span>
            <a href="https://www.facebook.com/UnilenOptica/?locale=es_LA" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#1877F2] hover:text-[#0c6ae6]"><FaFacebookF /> Facebook</a>
            <a href="https://www.instagram.com/UnilenOptica/" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#E4405F] hover:text-[#c13584]"><FaInstagram /> Instagram</a>
            <a href="https://twitter.com/UnilenOptica" rel="noreferrer" className="flex items-center gap-2 mt-2 text-[#1DA1F2] hover:text-[#1427b4]"><FaTwitter /> X / Twitter</a>
          </div>

          <div className="flex flex-col lg:flex-row justify-between font-semibold gap-12">
            <div className="flex flex-col mb-6 lg:mb-0">
              <span className="mb-3">Términos Legales</span>
              <a href="/terminos-y-condiciones" className="mt-2 hover:text-black no-underline">Términos y condiciones</a>
              <a href="/politica-privacidad" className="mt-2 hover:text-black no-underline">Política de privacidad</a>
            </div>

            <div className="flex flex-col">
              <span className="mb-3">Administrar Cuenta</span>
              <a href="/mi-cuenta" className="mt-3 hover:text-black no-underline">Mi cuenta</a>
              <a href="/registro" className="mt-2 hover:text-black no-underline">Registrarme</a>
            </div>

            <div className="flex flex-col">
              <span className="mb-3 font-semibold text-black">Sobre Nosotros</span>
              <a href="/sobre-nosotros#mision" className="mt-3 hover:text-black no-underline">Misión</a>
              <a href="/sobre-nosotros#vision" className="mt-2 hover:text-black no-underline">Visión</a>
              <a href="/sobre-nosotros#bolsa" className="mt-2 hover:text-black no-underline">Bolsa de Empleo</a>
            </div>

            <div className="flex flex-col">
              <span className="mb-3 font-semibold text-black">Innovación y Respuestas</span>
              <a href="/innovacion-y-respuestas" className="mt-3 hover:text-black no-underline">Tecnologia</a>
              <a href="/innovacion-y-respuestas" className="mt-2 hover:text-black no-underline">Alianzas</a>
              <a href="/innovacion-y-respuestas" className="mt-2 hover:text-black no-underline">Preguntas Frecuentes</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Estilos Marquee --- */}
      <style jsx>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: inline-flex; animation: marquee 25s linear infinite; }
      `}</style>
    </main>
  );
}