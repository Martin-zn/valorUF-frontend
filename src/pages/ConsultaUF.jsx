import React from "react";
import { useConsultaUF } from "../hooks/useConsultaUF";


function ConsultaUF() {
  const { fecha, setFecha, resultado, error, loading, handleConsulta } = useConsultaUF();

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Consulta de Valor UF
      </h2>

      <div className="bg-white p-10 rounded-xl shadow-lg max-w-[1000px] mx-auto h-[400px] flex flex-col justify-between">
        {/* Campo de fecha */}
        <div className="w-full flex flex-col items-center">
          <label
            htmlFor="fecha"
            className="block text-lg font-semibold text-gray-700 mb-3 text-center cursor-pointer"
          >
            Seleccione una fecha
          </label>
          <div
            className="w-full max-w-sm relative"
            onClick={() => document.getElementById("fecha")?.showPicker?.()}
          >
            <input
              id="fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg cursor-pointer"
            />
          </div>
        </div>

   
        <button
          onClick={handleConsulta}
          disabled={loading}
          className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold text-lg rounded-lg hover:bg-blue-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Consultando..." : "Consultar UF"}
        </button>

       
        <div className="space-y-4 mt-6">
          {error && (
            <p className="w-full text-red-600 bg-red-100 border border-red-400 p-4 rounded-lg font-medium text-center">
              {error}
            </p>
          )}
          {resultado && (
            <p className="w-full text-green-700 bg-green-100 border border-green-400 p-4 rounded-lg font-medium text-xl text-center">
              {resultado}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 min-h-[60px] text-center"></div>
    </div>
  );
}

export default ConsultaUF;
