import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  // Simulacion de base de datos local en memoria para validar el registro
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);

  const registro = (nombre, email, password) => {
    const nuevoUsuario = { nombre, email, password };
    setUsuariosRegistrados((prev) => [...prev, nuevoUsuario]);
    // Auto-login tras registrarse con exito
    setUsuario({ nombre, email });
    return true;
  };

  const login = (email, password) => {
    // Validamos contra los usuarios registrados localmente o uno por defecto
    const encontrado = usuariosRegistrados.find(u => u.email === email && u.password === password);
    
    // Dejamos un usuario hardcodeado de prueba por si no se registraron antes
    if (encontrado || (email === "admin@todofix.com" && password === "123456")) {
      setUsuario({
        nombre: encontrado ? encontrado.nombre : "Cliente Destacado",
        email: email
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuario(null);
  };

  return (
    <UserContext.Provider value={{ usuario, login, logout, registro }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);