import { Box, Container, Typography, Grid, Link } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#0f172a', color: '#94a3b8', py: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="#f8fafc" gutterBottom>
              TodoFix
            </Typography>
            <Typography variant="body2">
              Líderes en hardware, servicio tecnico especializado y distribución de electronica de alta gama.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="#f8fafc" gutterBottom>
              Contacto
            </Typography>
            <Typography variant="body2">Email: soporte@todofix.com</Typography>
            <Typography variant="body2">Telefono: +54 (69) 1234-5678</Typography>
            <Typography variant="body2">Direccion: Av. Lamia Cassa 4321, Misiones</Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="#f8fafc" gutterBottom>
              Redes Sociales
            </Typography>
            <Link href="#" color="inherit" underline="hover" sx={{ display: 'block' }}>Instagram - @TodoFixOK</Link>
            <Link href="#" color="inherit" underline="hover" sx={{ display: 'block' }}>Facebook - TodoFix Oficial</Link>
            <Link href="#" color="inherit" underline="hover" sx={{ display: 'block' }}>YouTube - TodoFix Tech</Link>
          </Grid>
        </Grid>
        <Box mt={5} textAlign="center">
          <Typography variant="body2" color="#64748b">
            &copy; {new Date().getFullYear()} TodoFix S.A. Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}