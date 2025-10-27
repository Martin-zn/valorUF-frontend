import { useState } from "react";

export function useConsultaUF() {
  const [fecha, setFecha] = useState("");
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formatFechaForAPI = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };

  const formatValor = (valor) => {
    return new Intl.NumberFormat("es-CL", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valor);
  };

  const handleConsulta = async () => {
    setLoading(true);
    setError("");
    setResultado("");

    if (!fecha) {
      setError("La fecha no puede estar vacía");
      setLoading(false);
      return;
    }

    const hoy = new Date();
    const fechaSeleccionada = new Date(fecha + "T00:00:00-04:00");
    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada > hoy) {
      setError("La fecha no puede ser futura");
      setLoading(false);
      return;
    }

    const fechaAPI = formatFechaForAPI(fecha);

    try {
      const response = await fetch(`https://mindicador.cl/api/uf/${fechaAPI}`);

      if (!response.ok) throw new Error("Error en el servidor de la API");

      const data = await response.json();

      if (data.serie && data.serie.length > 0) {
        const valorUF = data.serie[0].valor;
        const valorFormateado = formatValor(valorUF);
        setResultado(`El valor de la UF para el ${fechaAPI} es: $${valorFormateado}`);
      } else {
        setError("No se encontraron datos para la fecha seleccionada.");
      }
    } catch (err) {
      console.error(err);
      setError("Error al consultar la API. Intente más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return {
    fecha,
    setFecha,
    resultado,
    error,
    loading,
    handleConsulta,
  };
}
