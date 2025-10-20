import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  substract = "-",
  multiply = "x",
  divide = "/",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("");
  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");

  const lastOperation = useRef<Operator | undefined>(undefined);

  const toogleSign = () => {
    if (!number.startsWith("-") && !number.startsWith("0")) {
      return setNumber((prevNumber) => {
        return "-" + prevNumber;
      });
    } else if (number.startsWith("0")) {
      return;
    }
    setNumber((prevNumber) => {
      return prevNumber.slice(1);
    });
  };

  const reset = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = undefined;
  };

  const deleteLast = () => {
    if (number === "0") return;
    if (number.length <= 1 || (number.startsWith("-") && number.length === 2))
      return setNumber("0");

    setNumber((prevNumber) => {
      return prevNumber.slice(0, prevNumber.length - 1);
    });
  };
  useEffect(() => {
    //TODO: Calcular resultado
    setFormula(number);
  }, [number]);

  const buildNumber = (numberString: string) => {
    //No aceptar doble punto
    if (numberString === "." && number.includes(".")) return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      if (numberString === "0" && !number.includes(".")) return;
    }
    setNumber(number + numberString);
  };

  return {
    formula,
    number,
    prevNumber,
    buildNumber,
    toogleSign,
    reset,
    deleteLast,
  };
};
