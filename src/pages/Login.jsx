import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../util/authAction';

function Login() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = await loginUser(usuario, password);

    if (result.success) {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/');
    } else {
      setError(result.message);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className=" w-[800px] bg-white rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 p-4">
            Iniciar Sesión
          </h2>
          
          <div className="flex flex-col gap-2 p-10 ">
            <label 
              htmlFor="usuario" 
              className="font-semibold text-gray-600"
            >
              Usuario
            </label>
            <input
              id="usuario"
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              className="px-4 max-w-[600px] w-full py-2 border m-auto border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <label 
              htmlFor="password"
              className="font-semibold text-gray-600"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="max-w-[600px] w-full m-auto px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-red-600 bg-red-100 border border-red-400 p-3 rounded-md text-center mx-10 mb-6">
              {error}
            </p>
          )}

          <div className="px-10 pb-10">
            <button 
              type="submit"
              className="max-w-[600px] w-full m-auto py-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition duration-300"
            >
              Iniciar Sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
