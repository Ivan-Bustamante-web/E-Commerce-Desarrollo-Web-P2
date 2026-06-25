import { Card, CardMedia, CardContent, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { agregarProducto } = useCart();

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'between', boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={product.images?.[0] || 'https://via.placeholder.com/300'}
        alt={product.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Categoría: {product.category?.name || 'Electrónica'}
        </Typography>
        <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
          ${product.price}
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
        <Button size="small" variant="outlined" fullWidth onClick={() => navigate(`/producto/${product.id}`)}>
          Ver detalle
        </Button>
        <Button size="small" variant="contained" color="success" fullWidth onClick={() => agregarProducto(product, 1)}>
          Comprar
        </Button>
      </Box>
    </Card>
  );
}