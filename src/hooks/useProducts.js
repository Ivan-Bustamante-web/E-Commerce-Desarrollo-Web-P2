import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useProducts = (categoryId = '') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setLoading(true);
        const data = await apiService.getProducts(categoryId);
        
        // Mapeamos los datos de Platzi para que simulen componentes de Hardware en TodoFix
        const productosAdaptados = data.map((p, idx) => {
          if (p.category.id !== 2) {
            // Personalizacion cosmetica de datos de la API para adaptarla a TodoFix
            const nombresPC = ["Gabinete Gamer RGB", "Memoria RAM 16GB DDR4", "Placa de Video RTX 4060", "Procesador Intel i7", "Fuente Certificada 750W", "Disco SSD NVMe 1TB", "Motherboard ASUS Rog", "Monitor Gamer 144Hz"];
            p.title = nombresPC[idx % nombresPC.length] + " - " + p.title.substring(0, 15);
          }
          return p;
        });

        setProducts(productosAdaptados);
        setError(null);
      } catch (err) {
        setError(err.message || 'Error al cargar productos');
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, [categoryId]); // Se vuelve a ejecutar si cambia la categoría elegida

  return { products, loading, error };
};