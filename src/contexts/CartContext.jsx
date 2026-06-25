import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);

  // Recalcular el total cada vez que el carrito cambie
  useEffect(() => {
    const nuevoTotal = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
    setTotal(nuevoTotal);
  }, [carrito]);

  const agregarProducto = (producto, cantidad = 1) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.find((item) => item.id === producto.id);
      if (existe) {
        // Clonamos y modificamos la cantidad sin mutar el estado directamente
        return prevCarrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item
        );
      }
      // Si es nuevo, lo agregamos con la propiedad cantidad
      return [...prevCarrito, { ...producto, cantidad }];
    });
  };

  const eliminarProducto = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return (
    <CartContext.Provider value={{ carrito, total, agregarProducto, eliminarProducto, vaciarCarrito }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook para consumir este contexto de forma limpia
export const useCart = () => useContext(CartContext);