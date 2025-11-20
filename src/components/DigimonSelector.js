import React, { useState, useEffect } from "react";

const DigimonSelector = () => {
  const [digimones, setDigimones] = useState([]);
  const [loading, setLoading] = useState(false);

  const [selectedList, setSelectedList] = useState(
    JSON.parse(localStorage.getItem("digimonesSeleccionados") || "[]")
  );

  const fetchDigimon = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://digimon-api.vercel.app/api/digimon");
      const data = await res.json();
      setDigimones(data);
    } catch (err) {
      console.error("Error cargando digimon:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDigimon();
  }, []);

  const addToLocalStorage = (digimon) => {
    const exists = selectedList.some((d) => d.name === digimon.name);
    if (exists) return;

    const newList = [
      ...selectedList,
      { name: digimon.name, img: digimon.img, level: digimon.level },
    ];

    localStorage.setItem("digimonesSeleccionados", JSON.stringify(newList));
    setSelectedList(newList);
  };

  return (
    <div>
      <h2>📘 Digidex React</h2>

      <p>
        <b>Digimon seleccionados para el juego:</b> {selectedList.length}
      </p>

      {loading && <p>Cargando Digimon...</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {digimones.map((d, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              width: "160px",
              textAlign: "center",
              backgroundColor: "#f5f5f5",
            }}
          >
            <img
              src={d.img}
              alt={d.name}
              width={96}
              height={96}
              style={{ cursor: "pointer" }}
            />

            <h4 style={{ textTransform: "capitalize", marginTop: "5px" }}>
              {d.name}
            </h4>

            <p style={{ fontSize: "12px", color: "#555" }}>Nivel: {d.level}</p>

            <button
              onClick={() => addToLocalStorage(d)}
              style={{
                marginTop: "8px",
                backgroundColor: selectedList.some(
                  (dig) => dig.name === d.name
                )
                  ? "#22bb33"
                  : "#007bff",
                color: "white",
                padding: "6px 10px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {selectedList.some((dig) => dig.name === d.name)
                ? "✓ Seleccionado"
                : "Seleccionar"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DigimonSelector;
