import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await apiService.getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Error cargando categorias", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategorias();
  }, []);

  return { categories, loading };
};