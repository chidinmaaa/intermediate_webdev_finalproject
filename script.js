const calculate = () => {
  let p = Number(document.getElementById("principal").value);
  let r = Number(document.getElementById("rate").value);
  let t = Number(document.getElementById("time").value);
//   let simpleInterest = (p * r * t) / 100;
//   let amount = p + simpleInterest;

  let simpleInterest = calculateSimpleInterest(p,r,t);
  let amount = calculatePayableAmount(p, simpleInterest);

  let result = document.getElementById("result");

  result.innerHTML = `<div>Principal Amount: <span>${p.toFixed(2)}</span></div>
  <div>Total Interest: <span>${simpleInterest.toFixed(2)}</span></div>
  <div>Total Amount: <span>${amount.toFixed(2)}</span></div>`;
};

const calculateSimpleInterest = (p,r,t) => {
  return simpleInterest = (p * r * t) / 100;
}

const calculatePayableAmount = (p, i) => {
  return amount = p + i; 
}

if (typeof module !== 'undefined')
  module.exports = { calculateSimpleInterest, calculateTotalPayableAmount, calculate };
