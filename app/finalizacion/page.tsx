const finalizarPedido = () => {
  setMostrarMensaje(true);

  // Vaciar carrito en localStorage
  localStorage.removeItem("carrito");

  // Opcional: también limpiar estados
  setCarrito([]);
  setTipoEntrega(null);
  setFormaPago(null);

  // Si quieres redirigir después de unos segundos:
  // setTimeout(() => router.push("/"), 3000);
};