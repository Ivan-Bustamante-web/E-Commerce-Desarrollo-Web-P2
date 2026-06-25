import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useUser } from '../contexts/UserContext';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default function Navbar() {
  const { carrito } = useCart();
  const { usuario, logout } = useUser();
  const navigate = useNavigate();

  // Cuenta total de unidades en el carrito
  const cantidadItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#1e293b' }}>
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: '#f8fafc', fontWeight: 'bold' }}>
          TodoFix
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Button color="inherit" component={Link} to="/productos">Productos</Button>
          <Button color="inherit" component={Link} to="/contacto">Contacto</Button>
          
          <Button color="inherit" component={Link} to="/carrito">
            <Badge badgeContent={cantidadItems} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </Button>

          {usuario ? (
            <>
              <Button color="inherit" component={Link} to="/perfil">Mi Perfil ({usuario.nombre})</Button>
              <Button variant="outlined" color="error" onClick={() => { logout(); navigate('/'); }}>Salir</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">Ingresar</Button>
              <Button variant="contained" color="primary" component={Link} to="/registro">Registrarse</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}