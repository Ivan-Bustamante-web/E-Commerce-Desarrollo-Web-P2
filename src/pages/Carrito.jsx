import { Container, Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, IconButton } from '@mui/material';
import { useCart } from '../contexts/CartContext';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';

export default function Carrito() {
  const { carrito, total, eliminarProducto, vaciarCarrito } = useCart();

  if (carrito.length === 0) {
    return (
      <Container maxWidth="md" sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h5" color="textSecondary" gutterBottom>Tu carrito de TodoFix está vacío.</Typography>
        <Button variant="contained" component={Link} to="/productos" sx={{ mt: 2 }}>Ir a la tienda</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Tu Carrito de Compras</Typography>
      
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: '#f1f5f9' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Producto</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Cantidad</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Precio Unitario</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Subtotal</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {carrito.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.title}</TableCell>
                <TableCell align="center">{item.cantidad}</TableCell>
                <TableCell align="right">${item.price}</TableCell>
                <TableCell align="right">${item.price * item.cantidad}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => eliminarProducto(item.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#f8fafc', borderRadius: 2 }}>
        <Button variant="outlined" color="error" onClick={vaciarCarrito}>Vaciar Carrito</Button>
        <Box textAlign="right">
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Total: ${total}</Typography>
          <Button variant="contained" color="success" size="large" sx={{ mt: 2 }} onClick={() => alert("Simulación de checkout completada con exito. ¡Gracias por comprar en TodoFix!")}>
            Proceder al Pago
          </Button>
        </Box>
      </Box>
    </Container>
  );
}