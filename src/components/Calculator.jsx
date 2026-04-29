import { useState } from "react";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";

 

function Calculator() {

  const [display, setDisplay] = useState("0");
  const [firstNum, setFirstNum] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  const calculate = (num1, num2, op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") {
      if (b === 0) return "Error";
      return a / b;
    }
    return b;
  };

  const handleButton = (value, type) => {

    if (value === "AC") {
      setDisplay("0");
      setFirstNum(null);
      setOperator(null);
      setWaitingForSecond(false);
      return;
    }

    if (value === "+/-") {
      setDisplay((prev) => String(parseFloat(prev) * -1));
      return;
    }

    if (value === "%") {
      setDisplay((prev) => String(parseFloat(prev) / 100));
      return;
    }

    if (type === "number" || type === "zero") {
      if (value === "." && display.includes(".")) return;
      if (waitingForSecond) {
        setDisplay(value === "." ? "0." : value);
        setWaitingForSecond(false);
      } else {
        setDisplay((prev) =>
          prev === "0" && value !== "." ? value : prev + value
        );
      }
      return;
    }

    if (type === "operator") {
      if (operator && !waitingForSecond) {
        const result = calculate(firstNum, display, operator);
        setDisplay(String(result));
        setFirstNum(String(result));
      } else {
        setFirstNum(display);
      }
      setOperator(value);
      setWaitingForSecond(true);
      return;
    }

    if (value === "=") {
      if (!operator || !firstNum) return;
      const result = calculate(firstNum, display, operator);
      const finalResult = parseFloat(result.toFixed(10));
      setDisplay(String(finalResult));
      setFirstNum(null);
      setOperator(null);
      setWaitingForSecond(false);
    }
  };

  return (
     
    <div className="min-h-screen bg-[#2a2b3d] flex items-center justify-center">

       
      <div className="w-80 bg-[#1e1f2e] rounded-3xl overflow-hidden shadow-2xl">

         
        <Display
          firstNum={firstNum}
          operator={operator}
          display={display}
        />

         
        <ButtonGrid onButtonClick={handleButton} />

      </div>
    </div>
  );
}

export default Calculator;