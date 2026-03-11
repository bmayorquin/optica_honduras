"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineShoppingCart } from "react-icons/ai";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  marca: string;
  imagen: string;
  cantidad?: number;
}

export default function CatalogPage() {
  const router = useRouter();
  const [mensaje, setMensaje] = useState("");
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [pagina, setPagina] = useState(1);
  const productosPorPagina = 6;

  const productos: Producto[] = [
    { id: 1, nombre: "Lente clásico", precio: 1250, marca: "Armani Exchange", imagen: "/aros/lente1.png" },
    { id: 2, nombre: "Lente moderno", precio: 1875, marca: "Barbie", imagen: "/aros/lente2.png" },
    { id: 3, nombre: "Lente deportivo", precio: 1500, marca: "Oakley", imagen: "/aros/lente3.png" },
    { id: 4, nombre: "Lente elegante", precio: 2000, marca: "Ray-Ban", imagen: "/aros/lente4.png" },
    { id: 5, nombre: "Lente juvenil", precio: 1375, marca: "Prada", imagen: "/aros/lente5.png" },
    { id: 6, nombre: "Lente premium", precio: 2500, marca: "Dolce & Gabbana", imagen: "/aros/lente6.png" },
    { id: 7, nombre: "Lente clásico 2", precio: 1300, marca: "Armani Exchange", imagen: "/aros/lente1.png" },
    { id: 8, nombre: "Lente moderno 2", precio: 1900, marca: "Barbie", imagen: "/aros/lente2.png" },
    { id: 9, nombre: "Lente deportivo 2", precio: 1550, marca: "Oakley", imagen: "/aros/lente3.png" },
  ];

  useEffect(() => {
    const storedCart = localStorage.getItem("carrito");
    if (storedCart) setCarrito(JSON.parse(storedCart));
  }, []);

  const agregarAlCarrito = (producto: Producto) => {
    const existe = carrito.find((p) => p.id === producto.id);
    let nuevoCarrito: Producto[];

    if (existe) {
      nuevoCarrito = carrito.map((p) =>
        p.id === producto.id ? { ...p, cantidad: (p.cantidad || 0) + 1 } : p
      );
    } else {
      nuevoCarrito = [...carrito, { ...producto, cantidad: 1 }];
    }

    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    setMensaje(`✅ "${producto.nombre}" agregado al carrito`);
    setTimeout(() => setMensaje(""), 2000);
  };

  const indiceUltimo = pagina * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosPagina = productos.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(productos.length / productosPorPagina);

  return (
    <main className="min-h-screen bg-gray-100 relative p-4">

      {/* HEADER */}
      <header className="flex justify-between items-center p-4 mb-6 rounded-lg bg-red-100 shadow-md sticky top-0 z-40">
        <button
          onClick={() => router.back()}
          className="bg-white hover:bg-red-600 text-red-600 hover:text-white py-2 px-4 rounded transition font-semibold"
        >
          Volver
        </button>

        <h1 className="text-3xl font-bold text-red-600 tracking-wide">
          Catálogo de Lentes
        </h1>

        <Link href="/carrito">
          <div className="relative inline-block cursor-pointer">
            <AiOutlineShoppingCart className="text-red-600 text-4xl hover:text-black transition" />
            {carrito.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow">
                {carrito.reduce((acc: number, p: Producto) => acc + (p.cantidad || 0), 0)}
              </span>
            )}
          </div>
        </Link>
      </header>

      {/* MENSAJE */}
      {mensaje && (
        <div className="fixed top-24 right-6 bg-red-600 text-white px-5 py-3 rounded-lg shadow-xl z-50 animate-fadeInOut">
          {mensaje}
        </div>
      )}

      {/* SECCIÓN DE PRODUCTOS - GRID CONSISTENTE */}
      <section className="bg-white rounded-xl p-4 shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {productosPagina.map((p) => (
            <div
              key={p.id}
              className="group bg-white p-2 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center max-w-xs mx-auto border border-gray-200"
            >
              <div className="bg-white rounded-lg p-1 border border-red-100 shadow-sm">
                <Image
                  src={p.imagen}
                  alt={p.nombre}
                  width={160}
                  height={100}
                  className="mx-auto rounded group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h2 className="mt-1 text-md font-semibold group-hover:text-red-600 transition">
                {p.nombre}
              </h2>

              <p className="text-gray-500 text-sm mt-1">{p.marca}</p>

              <p className="text-red-600 font-bold mt-1 text-md">Lps {p.precio}</p>

              <button
                onClick={() => agregarAlCarrito(p)}
                className="mt-1 w-full bg-red-600 text-white py-1.5 rounded-lg hover:bg-black transition font-semibold text-sm"
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>

        {/* PAGINACIÓN */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => setPagina((prev) => Math.max(prev - 1, 1))}
            className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-red-600 hover:text-white transition font-semibold"
            disabled={pagina === 1}
          >
            Anterior
          </button>

          <span className="px-3 py-2 font-semibold">{pagina} / {totalPaginas}</span>

          <button
            onClick={() => setPagina((prev) => Math.min(prev + 1, totalPaginas))}
            className="px-3 py-2 bg-white border border-gray-300 rounded hover:bg-red-600 hover:text-white transition font-semibold"
            disabled={pagina === totalPaginas}
          >
            Siguiente
          </button>
        </div>
      </section>

      {/* LOGO */}
      <div className="flex justify-center mt-10">
        <Image
          src="/logovector.png"
          alt="Logo de Unilen"
          width={260}
          height={150}
          className="object-contain opacity-90"
        />
      </div>

      {/* ANIMACIÓN */}
      <style jsx>{`
        @keyframes fadeInOut {
          0%,100% { opacity:0; transform:translateY(-10px); }
          10%,90% { opacity:1; transform:translateY(0); }
        }
        .animate-fadeInOut {
          animation: fadeInOut 2s ease-in-out;
        }
      `}</style>
    </main>
  );
}