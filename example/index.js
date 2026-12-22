const display = document.querySelector(".display");
const listButtons = document.querySelectorAll(".button");
let error = "";

const stateCalculator = {
  firstOperand: "",
  secondOperand: "",
  operator: "",
  waitingForSecond: false,
  result: null,
};

const handleDisplay = (value = "0") => {
  display.textContent = value ? value : "0";
};

const handleReset = () => {
  stateCalculator.firstOperand = "";
  stateCalculator.secondOperand = "";
  stateCalculator.operator = "";
  stateCalculator.waitingForSecond = false;
  stateCalculator.result = null;
  handleDisplay();
};

const handleDigit = (value) => {
  if (stateCalculator.operator) {
    stateCalculator.secondOperand += value;
    display.textContent =
      stateCalculator.firstOperand +
      stateCalculator.operator +
      stateCalculator.secondOperand;
  } else {
    stateCalculator.firstOperand += value;
    display.textContent = stateCalculator.firstOperand;
  }
};

const handleOperator = (value) => {
  if (stateCalculator.firstOperand) {
    stateCalculator.operator = value;
    stateCalculator.waitingForSecond = true;
    display.textContent = stateCalculator.firstOperand + stateCalculator.operator;
  }
};

const handleCalculate = () => {
  if (
    !stateCalculator.firstOperand ||
    !stateCalculator.operator ||
    !stateCalculator.secondOperand
  ) {
    return;
  }

  let result = null;
  const a = Number(stateCalculator.firstOperand);
  const b = Number(stateCalculator.secondOperand);

  switch (stateCalculator.operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b === 0 ? 0 : a / b;
      break;
    default:
      return;
  }
  display.textContent = result;

  stateCalculator.firstOperand = result;
  stateCalculator.secondOperand = "";
  stateCalculator.operator = "";
};

Array.from(listButtons).forEach((button) => {
  button.addEventListener("click", (e) => {
    const value = e.target.innerText;

    console.log(stateCalculator, "stateCalculator");

    switch (value) {
      case "AC":
        handleReset();
        break;
      case "+":
      case "-":
      case "*":
      case "/":
      case "%":
        handleOperator(value);
        break;
      case "=":
        handleCalculate();
        break;

      default:
        handleDigit(value);
        break;
    }
  });
});


const blob = new ArrayBuffer(16);

console.log(blob);
