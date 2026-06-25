import { Container, Typography, Box, Button, Grid, CircularProgress, Link } from '@mui/material';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import ProductCard from '../components/ProductCard';
import { Link as RouterLink } from 'react-router-dom';

export default function Home() {
  const { products, loading } = useProducts();
  const { categories } = useCategories();

  // Seleccionar 8 productos aleatorios o los primeros 8 de la lista
  const destacados = products.slice(0, 8);

  return (
    <Container maxWidth="lg">
      {/* Banner Principal / Sección Destacada */}
      <Box sx={{ bgcolor: '#38bdf8', color: '#0f172a', p: 6, borderRadius: 4, mb: 6, textAlign: 'center', boxShadow: 2 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          ¡Bienvenidos a TodoFix!
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Armá tu PC Master Race con los mejores componentes del mercado y financiamiento exclusivo.
        </Typography>
        <Button variant="contained" size="large" component={RouterLink} to="/productos" sx={{ bgcolor: '#0f172a', color: '#fff', '&:hover': { bgcolor: '#1e293b' } }}>
          Ver Catálogo Completo
        </Button>
      </Box>

      {/* Navbar de Categorias secundario solicitado */}
      <Box sx={{ mb: 5, p: 2, bgcolor: '#e2e8f0', borderRadius: 2, display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <Link key={cat.id} component={RouterLink} to={`/productos?cat=${cat.id}`} sx={{ color: '#334155', fontWeight: 'bold', textDecoration: 'none', '&:hover': { color: '#0284c7' } }}>
            {cat.name}
          </Link>
        ))}
      </Box>

      {/* Grilla de 8 Productos Aleatorios / Destacados */}
      <Typography variant="h4" component="h2" sx={{ mb: 4, fontWeight: 'bold', color: '#1e293b' }}>
        Componentes Destacados
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" my={5}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {destacados.map((prod) => (
            <Grid item key={prod.id} xs={12} sm={6} md={3}>
              <ProductCard product={prod} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}