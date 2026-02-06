import { useMemo, useState } from "react";
import InputComponent from "./components/InputComponent";
import ResultComponent from "./components/ResultComponent";
import "./App.css";

export default function App() {
  // State само тук (lifting state up)
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("+");

  // Изчисляване + валидации
  const { result, error } = useMemo(() => {
    if (num1 === "" || num2 === "") return { result: null, error: "" };

    const a = Number(num1);
    const b = Number(num2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      return { result: null, error: "Грешка: въведи валидни числа!" };
    }

    if (operation === "/" && b === 0) {
      return { result: null, error: "Грешка: деление на 0 е невъзможно!" };
    }

    let r;
    switch (operation) {
      case "+":
        r = a + b;
        break;
      case "-":
        r = a - b;
        break;
      case "*":
        r = a * b;
        break;
      case "/":
        r = a / b;
        break;
      default:
        return { result: null, error: "Грешка: неизвестна операция!" };
    }

    return { result: r, error: "" };
  }, [num1, num2, operation]);

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", padding: 16 }}>
      <h2>Калкулатор (Lifting State Up)</h2>

      <InputComponent
        num1={num1}
        num2={num2}
        operation={operation}
        onNum1Change={setNum1}
        onNum2Change={setNum2}
        onOperationChange={setOperation}
      />

      <ResultComponent result={result} error={error} />
    </div>
  );
}
