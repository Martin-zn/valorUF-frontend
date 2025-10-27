export const loginUser = async (usuario, password) => {
    try {
      const response = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, password }),
      });
  
      const data = await response.json();
  
      if (response.ok && data.success) {
        return { success: true, data };
      } else {
        return { success: false, message: data.message || 'Error en el inicio de sesión' };
      }
    } catch (error) {
      console.error('❌ Error al conectar con el servidor:', error);
      return { success: false, message: 'No se pudo conectar con el servidor' };
    }
  };
  