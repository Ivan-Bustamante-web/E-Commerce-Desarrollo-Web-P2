import { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Alert, Paper } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const { login } = useUser();
  const navigate = useNavigate();

  // Estados controlados de formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Evitamos la recarga de página por defecto
    if (!email.includes('@') || password.length < 6) {
      setErrorMsg('Por favor ingrese un email valido y una contraseña de mínimo 6 caracteres.');
      return;
    }

    const exito = login(email, password);
    if (exito) {
      navigate('/perfil');
    } else {
      setErrorMsg('Credenciales invalidas. Tip: Usa admin@todofix.com / 123456');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" component="h1" textAlign="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Iniciar Sesión
        </Typography>
        {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}
        
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Correo Electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.2 }}>
            Ingresar
          </Button>
          <Typography variant="body2" textAlign="center">
            ¿No tenes cuenta? <Link to="/registro" style={{ color: '#0284c7' }}>Registrate acá</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}