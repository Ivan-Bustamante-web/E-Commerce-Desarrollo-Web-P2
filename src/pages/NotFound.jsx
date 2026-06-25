import { Container, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 10 }}>
      <Box sx={{ p: 5 }}>
        <Typography variant="h1" color="error" sx={{ fontWeight: 'bold', fontSize: '6rem' }}>404</Typography>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'medium' }}>Error: Página no encontrada</Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
          Lo sentimos, la seccion o el componente de PC que estás buscando en TodoFix no existe o ha sido movido.
        </Typography>
        <Button variant="contained" component={Link} to="/" size="large">
          Volver al Inicio
        </Button>
      </Box>
    </Container>
  );
}