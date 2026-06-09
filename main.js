// const historyEl = document.querySelector(".history");
// const currentOutput = document.querySelector(".currentOutput");

// let preInput = "";
// let currentInput = "0";
// let operation = null;
// let resetDisplay = false;
// //bo nho dem tinh luy tien
// let lastOperation = null;
// let lastOperand = null;

// //xu ly in ra man hinh
// function display() {
//   currentOutput.innerText = currentInput;
//   //neu chuc nang va so 1 ko rong
//   if (operation && preInput !== "") {
//     historyEl.innerText = `${preInput} ${operation}`;
//   }
// }

// //nhap so
// function pressNum(num) {
//   //neu vua tinh xong go so moi,xoa du lieu cu
//   if (resetDisplay) {
//     lastOperand = null;
//     lastOperation = null;
//     currentInput = num;
//     resetDisplay = false;
//   } else if (currentInput === "0") {
//     //
//     currentInput = num;
//   } else {
//     currentInput += num;
//   }
//   display();
// }

// //hien thi cac phep toan
// function pressOp(op) {
//   if (operation && !resetDisplay) {
//     calculate();
//   }
//   preInput = currentInput;
//   operation = op;
//   resetDisplay = true;
//   display();
// }

// //clear,clear all,%,+-,luy tien,caculator,1/x,x^2,can2

// function calculate() {
//   //kq
//   let result;
//   //2 truong hop phep tinh = va = =
//   if (operation) {
//     const prev = parseFloat(preInput);
//     const current = parseFloat(currentInput);

//     lastOperation = operation;
//     lastOperand = current;

//     switch (operation) {
//       case "+":
//         result = prev + current;
//         break;
//       case "-":
//         result = prev - current;
//         break;
//       case "×":
//         result = prev * current;
//         break;
//       case "÷":
//         result = current === 0 ? "error" : prev / current;
//         break;
//       default:
//         return;
//     }
//     //hien ket qua tren historyEl 25 + 25 = 50;
//     historyEl.innerText = `${prev} ${operation} ${current} =`;
//     //sau khi thuc hien phep tinh xong clear ope va so thu nhat
//     operation = null;
//     preInput = "";
//   } else if (lastOperation) {
//     //neu bam = them lan nua luy tien 25+25= 50 -> 50+25
//     //25+25 = 50, lastope= +, current =25 , lastoperad =50 ,
//     //tuc la prev+current 25+ 50
//     const prev = parseFloat(currentInput);
//     const current = lastOperand;

//     switch (lastOperation) {
//       case "+":
//         result = prev + current;
//         break;
//       case "-":
//         result = prev - current;
//         break;
//       case "×":
//         result = prev * current;
//         break;
//       case "÷":
//         result = current === 0 ? "error" : prev / current;
//         break;
//       default:
//         return;
//     }
//     //hien thi ket qua historyEl luy tien
//     historyEl.innerText = `${currentInput} ${lastOperation} ${lastOperand} =`;
//   } else {
//     //khi nhap = ma ko co phep tinh gi 25=
//     historyEl.innerText = `${currentInput} =`;
//     resetDisplay = true; //bam so tiep theo se ghi de len
//     return;
//   }
//   currentInput = result.toString();
//   resetDisplay = true;
//   display();
// }
// //xoa du lieu all
// function clearAll() {
//   currentInput = "0";
//   preInput = "";
//   operation = null;
//   lastOperand = null;
//   lastOperation = null;
//   resetDisplay = false;
//   historyEl.innerText = "";
//   display();
// }
// //xoa input
// function clearEntry() {
//   currentInput = "0";
//   display();
// }

// //xoa ki tu dang truoc
// function backSpace() {
//   if (resetDisplay) return;
//   if (currentInput.length > 1) {
//     currentInput = currentInput.slice(0, -1);
//   } else {
//     currentInput = "0";
//   }
//   display();
// }
// //doi am duong
// function toggleSign() {
//   if (currentInput === "0") {
//     return;
//   }
//   currentInput = (parseFloat(currentInput) * -1).toString();
//   display();
// }

// //tinh pham tram
// function percent() {
//   if (preInput !== "") {
//     currentInput = (
//       (parseFloat(preInput) * parseFloat(currentInput)) /
//       100
//     ).toString();
//   } else {
//     currentInput = (parseFloat(currentInput) / 100).toString();
//   }
//   display();
// }
// function pressInstantOp(type) {
//   const val = parseFloat(currentInput);
//   let result;

//   switch (type) {
//     case "1/x":
//       result = val === 0 ? "error" : 1 / val;
//       historyEl.innerText = `1/${currentInput}`;
//       break;
//     case "sqr":
//       result = val * val;
//       historyEl.innerText = `srq(${currentInput})`;
//       break;
//     case "sqrt":
//       result=Math.sqrt(val);
//       historyEl.innerText=`√(${currentInput})`;
//       break;
//   }
//   currentInput=result.toString();
//   resetDisplay=true;
//   display()
// }
// function pressDot(){
//   if(resetDisplay){
//     currentInput="0.";
//     resetDisplay=false;
//     display();
//     return;
//   }
//   if(!currentInput.includes(".")){
//     currentInput += "."
//   }
//   display();
// }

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
  if (resetDisplay) return;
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
      break;
    case "sqr":
      result = val * val;
      historyEl.innerText = `sqr(${currentInput})`;
      break;
    case "sqrt":
      result = Math.sqrt(currentInput);
      historyEl.innerText = `√(${currentInput})`;
      break;
  }
  currentInput = result.toString();
  display();
}
