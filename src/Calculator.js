import { useState } from "react";
import { evaluate } from "mathjs";
import "./Calculator.css";
function Calculator() {
  let [result, setResult] = useState("");
  let [hasDot, setHasDot] = useState(false);
  let operators = ["+", "-", "*", "/"];

  const chekInput = (text) => {
    if (text === "÷") return "/";
    if (text === "×") return "*";
    return text;
  };
  const clickHandler = (e) => {
    let Input = chekInput(e.target.innerText);

    if (Input === ".") {
      if (hasDot === true) return;
      else setHasDot(true);
    }
    if (operators.includes(Input)) {
      setHasDot(false);
    }
    setResult(result + Input);
  };
  const clearBtn = () => {
    setResult("");
    setHasDot(false);
  };
  const cBtn = () => {
    if (result.endsWith("."))
       setHasDot(false);
    setResult(result.slice(0, -1));
  };
  const equalBtn = () => {
    setResult(String(evaluate(result)));
    setHasDot(false);
  };

  return (
    <div className="container">
      <div className="display">{result || "0"}</div>
      <div className="keyboard">
        <button onClick={clearBtn} className="btn-func clear">
          clear
        </button>
        <button onClick={cBtn} className="btn-func">
          C
        </button>
        <button onClick={clickHandler} className="btn-op">
          ÷
        </button>

        <button onClick={clickHandler}>7</button>
        <button onClick={clickHandler}>8</button>
        <button onClick={clickHandler}>9</button>
        <button onClick={clickHandler} className="btn-op">
          ×
        </button>

        <button onClick={clickHandler}>4</button>
        <button onClick={clickHandler}>5</button>
        <button onClick={clickHandler}>6</button>
        <button onClick={clickHandler} className="btn-op">
          -
        </button>

        <button onClick={clickHandler}>1</button>
        <button onClick={clickHandler}>2</button>
        <button onClick={clickHandler}>3</button>
        <button onClick={clickHandler} className="btn-op">
          +
        </button>

        <button onClick={clickHandler} className="zero">
          0
        </button>
        <button onClick={clickHandler}>.</button>
        <button onClick={equalBtn} className="equal">
          =
        </button>
      </div>
    </div>
  );
}
export default Calculator;
