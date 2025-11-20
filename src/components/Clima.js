import React, { useState } from "react";

function Clima() {
  const [ciudad, setCiudad] = useState("");
  const [pais, setPais] = useState("");
  const [info, setInfo] = useState(null);
  const [icono, setIcono] = useState("");

  const buscarClima = async (e) => {
    e.preventDefault();

    if (!ciudad || !pais) {
      alert("Complete todos los campos");
      return;
    }

    const API_KEY = "e519e67dbf8d9d196d74fbb7b2d56096"; // OpenWeather
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${API_KEY}&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod == 404) {
        alert("Ciudad no encontrada");
        return;
      }

      setInfo({
        nombre: data.name,
        temp: data.main.temp,
        temp_min: data.main.temp_min,
        temp_max: data.main.temp_max,
        descripcion: data.weather[0].description,
      });

      setIcono(`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`);
    } catch (error) {
      alert("Error consultando clima");
    }
  };

  return (
    <div style={styles.pagina}>
      <div style={styles.card}>
        <h1 style={styles.titulo}>🌤️ Consulta el Clima</h1>

        {info && (
          <div style={styles.resultado} className="fade-in">
            <h2>{info.nombre}</h2>

            <img src={icono} alt="icono clima" style={styles.icono} />

            <h1 style={styles.temperatura}>{info.temp}°C</h1>
            <p style={styles.descripcion}>{info.descripcion.toUpperCase()}</p>

            <p>🌡️ Max: {info.temp_max}°C</p>
            <p>❄️ Min: {info.temp_min}°C</p>
          </div>
        )}

        <form onSubmit={buscarClima} style={styles.formulario}>
          <input
            type="text"
            placeholder="Ciudad"
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="País (PE, AR, MX...)"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            style={styles.input}
          />

          <button style={styles.boton}>Buscar Clima</button>
        </form>
      </div>

      {/* Animación */}
      <style>
        {`
          .fade-in {
            animation: fadeIn 0.8s ease-in-out;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  pagina: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "450px",
    background: "white",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  titulo: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "25px",
    color: "#333",
  },
  resultado: {
    marginBottom: "25px",
  },
  icono: {
    width: "120px",
  },
  temperatura: {
    fontSize: "60px",
    fontWeight: "bold",
    margin: "10px 0",
  },
  descripcion: {
    fontSize: "18px",
    fontStyle: "italic",
    color: "#555",
    marginBottom: "10px",
  },
  formulario: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "2px solid #ddd",
    fontSize: "18px",
    outline: "none",
    transition: "0.2s",
  },
  boton: {
    padding: "14px",
    background: "#4facfe",
    color: "white",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
    borderRadius: "10px",
    transition: "0.2s",
  },
};

export default Clima;
