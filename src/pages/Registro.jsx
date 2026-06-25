import { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Alert, Paper } from '@mui/material';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Registro() {
  const { registro } = useUser();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (!nombre || !email || !password) {
      setErrorMsg('Todos los campos son obligatorios.');
      return;
    }
    if (password !== confirmar) {
      setErrorMsg('Las contraseñas no coinciden.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    registro(nombre, email, password);
    navigate('/perfil');
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 6 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" component="h1" textAlign="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Crear Cuenta TodoFix
        </Typography>
        {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}

        <Box component="form" onSubmit={handleRegister}>
          <TextField margin="normal" required fullWidth label="Nombre Completo" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <TextField margin="normal" required fullWidth label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField margin="normal" required fullWidth label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <TextField margin="normal" required fullWidth label="Confirmar Contraseña" type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)} />
          
          <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, py: 1.2 }}>
            Registrarse
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}