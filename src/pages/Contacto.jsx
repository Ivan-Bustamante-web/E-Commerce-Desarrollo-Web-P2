import { useState } from 'react';
import { Container, Typography, TextField, Button, Box, Alert, Paper } from '@mui/material';

export default function Contacto() {
  // Inputs controlados mediante useState
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (nombre && email && asunto && mensaje) {
      setEnviado(true);
      // Limpiamos los inputs tras el envio
      setNombre('');
      setEmail('');
      setAsunto('');
      setMensaje('');
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Contacto y Soporte
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
          Dejanos tu mensaje.
        </Typography>

        {enviado && <Alert severity="success" sx={{ mb: 3 }}>¡Mensaje enviado con éxito!</Alert>}

        <Box component="form" onSubmit={handleSendMessage} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField label="Nombre Completo" required fullWidth value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <TextField label="Email" type="email" required fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Asunto" required fullWidth value={asunto} onChange={(e) => setAsunto(e.target.value)} />
          <TextField label="Mensaje / Consulta Técnica" required fullWidth multiline rows={4} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
          
          <Button type="submit" variant="contained" color="primary" size="large" sx={{ alignSelf: 'flex-start', px: 4 }}>
            Enviar Consulta
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}