const buttons = document.querySelectorAll("button");
const currentDisplay = document.querySelector(".current-operand");
const previousDisplay = document.querySelector(".previous-operand");

let operatorSymbol = null;
let currentData = null;
let previousData = null;
let total = null;

const operatorSign = {
  addition: "+",
  subtract: "-",
  multiply: "*",
  divide: "÷",
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.number) {
      handleDisplay(button.dataset.number);
    } else if (button.dataset.float) {
      handleDecimal();
    } else if (button.dataset.operator) {
      handleOperator(button.dataset.operator);
    } else if (button.dataset.equals) {
      handleEqual();
    } else if (button.dataset.reset) {
      handleReset();
    } else if (button.dataset.delete) {
      handleDeleteLastNumber();
    }
  });
});

function handleDisplay(number) {
  if (currentDisplay.textContent === "0") {
    currentDisplay.textContent = number;
  } else {
    currentDisplay.textContent += number;
  }
}

function handleDecimal() {
  if (
    currentDisplay.textContent === "" ||
    currentDisplay.textContent.includes(".")
  ) {
    return;
  } else {
    currentDisplay.textContent += ".";
  }
}

function handleOperator(operator) {
  if (currentDisplay.textContent === "") return;

  if (operatorSymbol !== null) return;

  operatorSymbol = operatorSign[operator];

  previousData = parseFloat(currentDisplay.textContent);
  previousDisplay.textContent = `${previousData} ${operatorSymbol}`;
  currentDisplay.textContent = "";
}

function handleEqual() {
  if (currentDisplay.textContent === "") return;

  currentData = parseFloat(currentDisplay.textContent);

  switch (operatorSymbol) {
    case "+":
      total = previousData + currentData;
      break;
    case "-":
      total = previousData - currentData;
      break;
    case "*":
      total = previousData * currentData;
      break;
    case "÷":
      if (currentData === 0 || previousData === 0) {
        currentDisplay.textContent = "Error";
        previousDisplay.textContent = "";
        setTimeout(() => {
          handleReset();
        }, 5000);
        return;
      }
      total = previousData / currentData;
      break;
    default:
      break;
  }
  currentDisplay.textContent = total;
  previousData = total;
  operatorSymbol = null;
  previousDisplay.textContent = "";
  currentData = null;
}

function handleReset() {
  operatorSymbol = null;
  currentData = null;
  previousData = null;
  total = null;
  currentDisplay.textContent = "";
  previousDisplay.textContent = "";
}

function handleDeleteLastNumber() {
  const deleteLastNum = currentDisplay.textContent.slice(0, -1);
  currentDisplay.textContent = deleteLastNum;
}



