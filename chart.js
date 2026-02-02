document.addEventListener("DOMContentLoaded", () => {

  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  const incomeEl   = document.querySelector(".summary-value.income");
  const expenseEl  = document.querySelector(".summary-value.expense");
  const economyEl  = document.querySelectorAll(".summary-value")[2];
  const chartBox   = document.querySelector(".chart-container");

  if(transactions.length === 0){
    chartBox.innerHTML = "<p style='color:#64748b'>Nenhuma transação cadastrada</p>";
    return;
  }

  let income = 0;
  let expense = 0;

  transactions.forEach(t=>{
    if(t.type === "income") income += t.value;
    else expense += t.value;
  });

  const economy = income - expense;

  incomeEl.innerText  = income.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
  expenseEl.innerText = expense.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
  economyEl.innerText = economy.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

  drawChart(income, expense);

  function drawChart(income, expense){
    const canvas = document.getElementById("incomeExpenseChart");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0,0,canvas.width,canvas.height);

    const max = Math.max(income, expense, 1);
    const scale = 150 / max;

    ctx.fillStyle = "#10b981";
    ctx.fillRect(80,180-income*scale,40,income*scale);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(160,180-expense*scale,40,expense*scale);

    ctx.fillStyle="#64748b";
    ctx.fillText("Receitas",75,195);
    ctx.fillText("Despesas",155,195);
  }

});

const reportList = document.getElementById("reportList");

transactions.forEach(t=>{
  reportList.innerHTML += `
    <div class="transaction-item ${t.type}">
      <div class="transaction-left">
        <div class="transaction-icon ${t.type}">
          ${t.type==="income"?"↑":"↓"}
        </div>
        <div class="transaction-info">
          <p class="transaction-title">${t.description}</p>
          <p class="transaction-date">${t.date}</p>
        </div>
      </div>
      <p class="transaction-amount ${t.type}">
        ${t.type==="income"?"+":"-"} ${t.value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
      </p>
    </div>
  `;
});

const printBtn = document.getElementById("printReport");

if(printBtn){
  printBtn.onclick = () => window.print();
}
