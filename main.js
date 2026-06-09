
const historyEl = document.querySelector(".history");
const currentOutput = document.querySelector(".currentOutput");

let preInput = "";
let currentInput = "0";
let operation = null;
let resetDisplay = false;
//khi nhap so noi voi nhau thi false,khi nhap phep tinh true

lastOperation = null;
lastOperand = null;

//ham display
function display() {
  currentOutput.innerText = currentInput;
  if (operation && preInput !== "") {
    historyEl.innerText = `${preInput} ${operation}`;
  }
}
function pressNum(num) {
  //neu vua tinh xong go so moi,xoa du lieu cu
  if (resetDisplay) {
    currentInput = num;
    resetDisplay = false;
  } else if (currentInput === "0") {
    //neu vua clear xong
    currentInput = num;
  } else {
    currentInput += num;
  }
  display();
}
function pressOp(op) {
  if (operation && !resetDisplay) {
    calculate();
  }
  preInput = parseFloat(currentInput).toString();
  operation = op;
  resetDisplay = true;
  display();
}
function calculate() {
  let result;

  if (operation) {
    const prev = parseFloat(preInput);
    const current = parseFloat(currentInput);

    lastOperation = operation;
    lastOperand = current;

    switch (operation) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "×":
        result = prev * current;
        break;
      case "÷":
        result = current === "0" ? "error" : prev / current;
        break;
      default:
        return;
    }
    historyEl.innerText = `${prev} ${operation} ${current} = `;
    operation = null;
    preInput = "";
  } else if (lastOperation) {
    ///luy tien

    const prev = parseFloat(currentInput);
    const current = parseFloat(lastOperand);

    switch (lastOperation) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "×":
        result = prev * current;
        break;
      case "÷":
        result = current === "0" ? "error" : prev / current;
        break;
      default:
        return;
    }
    historyEl.innerText = `${prev} ${lastOperation} ${current} = `;
  } else {
    historyEl.innerText = `${currentInput} = `;
  }
  currentInput = result.toString();
  resetDisplay = true;
  display();
}
function clearEntry() {
  currentInput = "0";
  display();
}
function clearAll() {
  preInput = "";
  currentInput = "0";
  operation = null;
  resetDisplay = false;
  lastOperation = null;
  lastOperand = null;
  historyEl.innerText = "";
  display();
}
function backSpace() {
  if (resetDisplay) {
    return;
  }
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  display();
}
function toggleSign() {
  if (currentInput === 0) return;
  currentInput = parseFloat(currentInput * -1).toString();
  display();
}
function pressDot() {
  if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  display();
}

function pressInstantOp(type) {
  const val = parseFloat(currentInput);

  let result;
  switch (type) {
    case "1/x":
      result = val === 0 ? "err" : 1 / val;
      historyEl.innerHTML = `1/${currentInput}`;
      resetDisplay=true
      break;
    case "sqr":
      result = val * val;
      historyEl.innerText = `sqr(${currentInput})`;
      resetDisplay=true
      break;
    case "sqrt":
      result = Math.sqrt(currentInput);
      historyEl.innerText = `√(${currentInput})`;
      resetDisplay=true
      break;
  }
  currentInput = result.toString();
  display();
}
