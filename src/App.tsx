import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const questions = [
  {
    type: "mcq",
    q: "¿Qué se debe hacer con los dispositivos de seguridad?",
    options: [
      "Quitarlos si estorban",
      "Ignorarlos",
      "Nunca eliminarlos o manipularlos",
      "Usarlos opcionalmente",
    ],
    answer: 2,
  },
  {
    type: "tf",
    q: "El cinturón de seguridad es obligatorio en equipos industriales.",
    answer: true,
  },
  {
    type: "fill",
    q: "Se requiere protección contra caídas a partir de ___ pies.",
    answer: "6",
  },
  {
    type: "mcq",
    q: "¿Qué EPP se usa en riesgo eléctrico?",
    options: [
      "Guantes normales",
      "Equipo apropiado EPP",
      "Nada",
      "Casco únicamente",
    ],
    answer: 1,
  },
  {
    type: "tf",
    q: "Se puede trabajar sin LOTO en mantenimiento.",
    answer: false,
  },
  {
    type: "mcq",
    q: "Para entrar a espacio confinado se necesita:",
    options: ["Permiso aprobado", "Nada", "Solo casco", "Supervisor"],
    answer: 0,
  },
  { type: "tf", q: "Se permiten pantalones rotos en planta.", answer: false },
  {
    type: "fill",
    q: "La inspección debe hacerse antes de ___ la máquina.",
    answer: "utilizar",
  },
  {
    type: "mcq",
    q: "¿Qué hacer en evacuación?",
    options: [
      "Correr sin dirección",
      "Seguir flechas verdes",
      "Ignorar alarmas",
      "Esperar sentado",
    ],
    answer: 1,
  },
  {
    type: "mcq",
    q: "¿Qué es 5S?",
    options: [
      "Regla de seguridad",
      "Metodología de orden y limpieza",
      "Equipo",
      "Norma legal",
    ],
    answer: 1,
  },
  { type: "tf", q: "El casco es un EPP utilizado en planta.", answer: true },
  {
    type: "mcq",
    q: "¿Qué NO está permitido?",
    options: [
      "Usar casco",
      "Fumar en planta",
      "Reportar riesgos",
      "Usar botas",
    ],
    answer: 1,
  },
  {
    type: "fill",
    q: "Un evento con potencial de daño se llama ____ miss.",
    answer: "near",
  },
  {
    type: "tf",
    q: "Un accidente requiere atención médica más allá de primeros auxilios.",
    answer: true,
  },
  {
    type: "mcq",
    q: "¿Qué hacer ante derrame químico?",
    options: [
      "Ignorarlo",
      "Cubrir y reportar",
      "Caminar sobre él",
      "Limpiar sin avisar",
    ],
    answer: 1,
  },
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [usedCodes, setUsedCodes] = useState([]);
  const [answer, setAnswer] = useState("");
  const [finished, setFinished] = useState(false);

  const startGame = () => {
    if (name && code.length === 6 && !usedCodes.includes(code)) {
      setStarted(true);
      setUsedCodes([...usedCodes, code]);
    } else {
      alert("Ingrese datos válidos o código ya utilizado");
    }
  };

  const handleAnswer = (ans) => {
    const current = questions[index];
    let correct = false;
    if (current.type === "mcq") correct = ans === current.answer;
    if (current.type === "tf") correct = ans === current.answer;
    if (current.type === "fill") correct = ans.toLowerCase() === current.answer;

    if (correct) setScore(score + 1);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setAnswer("");
    } else {
      setFinished(true);
    }
  };

  if (!started) {
    return (
      <Card className="p-4 max-w-md mx-auto mt-10">
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Registro</h2>
          <Input
            placeholder="Nombre y Apellido"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="Código (6 dígitos)"
            className="mt-2"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button className="mt-4" onClick={startGame}>
            Iniciar Juego
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card className="p-4 max-w-md mx-auto mt-10">
        <CardContent>
          <h2 className="text-xl font-bold">Resultados</h2>
          <p>
            Puntaje: {score} / {questions.length}
          </p>
        </CardContent>
      </Card>
    );
  }

  const current = questions[index];

  return (
    <Card className="p-4 max-w-md mx-auto mt-10">
      <CardContent>
        <h2 className="text-lg font-bold mb-3">Pregunta {index + 1}</h2>
        <p className="mb-3">{current.q}</p>

        {current.type === "mcq" &&
          current.options.map((opt, i) => (
            <Button
              key={i}
              className="block mb-2"
              onClick={() => handleAnswer(i)}
            >
              {opt}
            </Button>
          ))}

        {current.type === "tf" && (
          <div>
            <Button className="mr-2" onClick={() => handleAnswer(true)}>
              Verdadero
            </Button>
            <Button onClick={() => handleAnswer(false)}>Falso</Button>
          </div>
        )}

        {current.type === "fill" && (
          <div>
            <Input value={answer} onChange={(e) => setAnswer(e.target.value)} />
            <Button className="mt-2" onClick={() => handleAnswer(answer)}>
              Responder
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
