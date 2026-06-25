import { Container, Paper, Typography, Box, Button, Alert } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Perfil() {
  const { usuario, logout } = useUser();
  const { carrito } = useCart();
  const navigate = useNavigate();

  // Si no esta logueado, se despliega el mensaje correspondiente tal como pide la consigna
  if (!usuario) {
    return (
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Debés iniciar sesion para visualizar el panel de perfil de usuario.
        </Alert>
        <Button variant="contained" onClick={() => navigate('/login')} fullWidth>
          Ir al Login
        </Button>
      </Container>
    );
  }

  // Cuenta la cantidad total de articulos listos para comprar
  const productosEnCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Perfil de Usuario
        </Typography>
        <Box sx={{ my: 3 }}>
          <Typography variant="body1" sx={{ mb: 1 }}><strong>Nombre completo:</strong> {usuario.nombre}</Typography>
          <Typography variant="body1" sx={{ mb: 1 }}><strong>Email registrado:</strong> {usuario.email}</Typography>
          <Typography variant="body1" sx={{ mb: 1 }}><strong>Estado del Carrito:</strong> Tenés {productosEnCarrito} productos listos para procesar.</Typography>
        </Box>
        <Button variant="contained" color="error" fullWidth onClick={() => { logout(); navigate('/'); }}>
          Cerrar Sesion
        </Button>
      </Paper>
    </Container>
  );
}