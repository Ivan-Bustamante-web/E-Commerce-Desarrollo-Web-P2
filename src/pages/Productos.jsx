import { useState, useEffect } from 'react';
import { Container, Grid, TextField, MenuItem, Box, Typography, CircularProgress } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

export default function Productos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaQuery = searchParams.get('cat') || '';

  const { products, loading } = useProducts(categoriaQuery);
  const { categories } = useCategories();

  // Estados locales para los filtros controlados (useState)
  const [buscar, setBuscar] = useState('');
  const [categoriaSel, setCategoriaSel] = useState(categoriaQuery);

  // Sincronizar el selector si cambia la URL por el Navbar del Home
  useEffect(() => {
    setCategoriaSel(categoriaQuery);
  }, [categoriaQuery]);

  const handleSearchChange = (e) => setBuscar(e.target.value);

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setCategoriaSel(val);
    setSearchParams(val ? { cat: val } : {});
  };

  // Filtrado final en memoria por el buscador por nombre
  const productosFiltrados = products.filter((prod) =>
    prod.title.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Catálogo de Electrónica y Hardware</Typography>
      
      {/* Controles de Filtro y Busqueda */}
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <TextField
          label="Buscar por nombre..."
          variant="outlined"
          value={buscar}
          onChange={handleSearchChange}
          sx={{ flexGrow: 1, minWidth: '250px' }}
        />
        <TextField
          select
          label="Categoría"
          value={categoriaSel}
          onChange={handleCategoryChange}
          sx={{ minWidth: '200px' }}
        >
          <MenuItem value="">Todas las categorías</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Listado de Productos */}
      {loading ? (
        <Box display="flex" justifyContent="center" my={5}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((prod) => (
              <Grid item key={prod.id} xs={12} sm={6} md={4}>
                <ProductCard product={prod} />
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography variant="body1" textAlign="center" color="textSecondary" my={4}>
                No se encontraron productos que coincidan con la busqueda.
              </Typography>
            </Grid>
          )}
        </Grid>
      )}
    </Container>
  );
}