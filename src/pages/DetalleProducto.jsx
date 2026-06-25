import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Grid, Box, Typography, Button, CircularProgress, Alert } from '@mui/material';
import { apiService } from '../services/api';
import { useCart } from '../contexts/CartContext';

export default function DetalleProducto() {
  const { id } = useParams(); // Parametro dinamico de React Router
  const navigate = useNavigate();
  const { agregarProducto } = useCart();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        setLoading(true);
        const data = await apiService.getProductById(id);
        setProducto(data);
      } catch (err) {
        setError("El producto solicitado no existe.");
      } finally {
        setLoading(false);
      }
    };
    cargarDetalle();
  }, [id]);

  if (loading) return <Box display="flex" justifyContent="center" my={10}><CircularProgress /></Box>;
  if (error) return <Container maxWidth="md" sx={{ mt: 4 }}><Alert severity="error">{error}</Alert><Button onClick={() => navigate('/productos')} sx={{ mt: 2 }}>Volver al catálogo</Button></Container>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={5}>
        <Grid item xs={12} md={6}>
          <Box component="img" src={producto.images?.[0]} alt={producto.title} sx={{ width: '100%', borderRadius: 4, boxShadow: 3 }} />
        </Grid>
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>{producto.title}</Typography>
          <Typography variant="subtitle1" color="textSecondary" sx={{ mb: 2 }}>Categoría: {producto.category?.name}</Typography>
          <Typography variant="h4" color="primary" sx={{ mb: 3, fontWeight: 'bold' }}>${producto.price}</Typography>
          <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: '#475569' }}>{producto.description}</Typography>
          
          <Button variant="contained" color="success" size="large" onClick={() => agregarProducto(producto, 1)} sx={{ py: 1.5, fontSize: '1.1rem' }}>
            Añadir al Carrito
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
}