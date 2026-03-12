'use client';

import React, { useState, useEffect } from "react";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  marca: string;
  cantidad?: number;
}

export default function CatalogPage() {
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [mensaje, setMensaje] = useState("");
  const [pagina, setPagina] = useState(1);
  const productosPorPagina = 6;

  // Productos de prueba
  const productos: Producto[] = [
    { id: 1, nombre: "Lente clásico", precio: 1250, marca: "Armani Exchange", imagen: "/aros/lente1.png" },
    { id: 2, nombre: "Lente moderno", precio: 1875, marca: "Barbie" },
    { id: 3, nombre: "Lente deportivo", precio: 1500, marca: "Oakley" },
    { id: 4, nombre: "Lente elegante", precio: 2000, marca: "Ray-Ban" },
    { id: 5, nombre: "Lente juvenil", precio: 1375, marca: "Prada" },
    { id: 6, nombre: "Lente premium", precio: 2500, marca: "Dolce & Gabbana" },
    { id: 7, nombre: "Lente clásico 2", precio: 1300, marca: "Armani Exchange" },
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
    <main className="min-h-screen bg-gray-200 p-8">

      <h1 className="text-4xl font-bold text-center mb-8">Catálogo de Lentes</h1>

      {/* Mensaje */}
      {mensaje && (
        <div className="fixed top-24 right-6 bg-red-600 text-white px-5 py-3 rounded-lg shadow-xl z-50 animate-fadeInOut">
          {mensaje}
        </div>
      )}

      {/* Productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {productosPagina.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition text-center"
          >
            <div className="bg-gray-100 h-40 flex items-center justify-center rounded mb-3">
              <span className="text-gray-400 font-semibold">Imagen {p.id}</span>
            </div>
            <h2 className="font-bold text-lg">{p.nombre}</h2>
            <p className="text-gray-500">{p.marca}</p>
            <p className="text-red-600 font-semibold mt-1">Lps {p.precio}</p>
            <button
              onClick={() => agregarAlCarrito(p)}
              className="mt-3 w-full bg-red-600 text-white py-2 rounded hover:bg-black transition font-semibold"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      {/* Paginación */}
      <div className="flex justify-center gap-3 mt-8">
        <button
          onClick={() => setPagina((prev) => Math.max(prev - 1, 1))}
          className="px-4 py-2 bg-white border rounded hover:bg-red-600 hover:text-white transition"
          disabled={pagina === 1}
        >
          Anterior
        </button>
        <span className="px-4 py-2 font-semibold">{pagina} / {totalPaginas}</span>
        <button
          onClick={() => setPagina((prev) => Math.min(prev + 1, totalPaginas))}
          className="px-4 py-2 bg-white border rounded hover:bg-red-600 hover:text-white transition"
          disabled={pagina === totalPaginas}
        >
          Siguiente
        </button>
      </div>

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