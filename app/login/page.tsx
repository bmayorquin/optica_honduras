"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Lógica de autenticación
    if (email && password) {
      // Guardamos el usuario en localStorage
      localStorage.setItem("usuario", email);

      // Redirigir al home o a la cuenta
      router.push("/mi-cuenta");
    } else {
      alert("Por favor ingresa tu correo y contraseña.");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center text-red-600 mb-6">
          Iniciar Sesión
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <button
            type="submit"
            className="bg-red-600 text-white font-semibold rounded-lg px-4 py-2 hover:bg-red-700 transition"
          >
            Acceder
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          ¿No tienes cuenta?{" "}
          <a href="/registro" className="text-red-600 hover:underline">
            Regístrate aquí
          </a>
        </p>
      </div>

      {/* Logo en la parte inferior */}
      <div className="mt-10">
        <Image
          src="/logovector.png"
          alt="Logo Unilen Óptica"
          width={160}
          height={80}
          className="object-contain"
        />
      </div>
    </main>
  );
}