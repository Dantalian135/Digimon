import React, { useEffect, useState } from "react";

const Cartas = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [finished, setFinished] = useState(false);

  // 5 minutos (300 s)
  const [timeLeft, setTimeLeft] = useState(300);

  // Puntaje
  const [score, setScore] = useState(
    Number(localStorage.getItem("puntajeDigimonCartas")) || 0
  );

  // Cargar cartas (Digimon seleccionados)
  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("digimonesSeleccionados")) || [];

    if (stored.length === 0) {
      alert("No hay Digimon seleccionados.");
      return;
    }

    let cardList = stored.flatMap((d) => [
      { id: d.name + "_1", name: d.name, img: d.img },
      { id: d.name + "_2", name: d.name, img: d.img },
    ]);

    cardList = cardList.sort(() => Math.random() - 0.5);

    setCards(cardList);
  }, []);

  // Temporizador
  useEffect(() => {
    if (finished) return;

    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, finished]);

  // Voltear carta
  const handleFlip = (index) => {
    if (finished) return;
    if (flipped.length === 2) return;
    if (flipped.includes(index)) return;
    if (matched.includes(cards[index].name)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [i1, i2] = newFlipped;

      setTimeout(() => {
        if (cards[i1].name === cards[i2].name) {
          setMatched((prev) => [...prev, cards[i1].name]);

          const newScore = score + 2;
          setScore(newScore);
          localStorage.setItem("puntajeDigimonCartas", newScore);
        }
        setFlipped([]);
      }, 600);
    }
  };

  // Ver si acabó el juego
  useEffect(() => {
    if (cards.length > 0 && matched.length === cards.length / 2) {
      setFinished(true);
    }
  }, [matched, cards]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? "0" + sec : sec}`;
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🎮 Juego de Cartas: Encuentra el Par (Digimon)</h2>

      <h3>⏳ Tiempo restante: {formatTime(timeLeft)}</h3>
      <h3>⭐ Puntaje: {score}</h3>

      <p>
        Pares encontrados: {matched.length}/{cards.length / 2}
      </p>

      {finished && (
        <div
          style={{
            padding: "15px",
            backgroundColor: "#e74c3c",
            color: "white",
            borderRadius: "8px",
            marginBottom: "20px",
            fontSize: "20px",
          }}
        >
          {timeLeft <= 0
            ? "⏳ ¡Tiempo agotado!"
            : "🎉 ¡Ganaste! Encontraste todos los pares!"}
          <br />
          Puntaje final: {score}
        </div>
      )}

      {/* Tablero */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
          gap: "12px",
          padding: "10px",
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
        {cards.map((card, index) => {
          const isFlipped =
            flipped.includes(index) || matched.includes(card.name);

          return (
            <div
              key={card.id}
              onClick={() => handleFlip(index)}
              style={{
                width: "100px",
                height: "130px",
                border: "2px solid #555",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isFlipped ? "#fff" : "#222",
                color: "#fff",
                cursor: "pointer",
                userSelect: "none",
                fontSize: "40px",
                overflow: "hidden",
              }}
            >
              {isFlipped ? (
                <img
                  src={card.img}
                  alt={card.name}
                  style={{ width: "90px", height: "90px" }}
                />
              ) : (
                "?"
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cartas;
