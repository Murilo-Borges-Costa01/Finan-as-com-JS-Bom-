// =======================================
// CARREGA TRANSAÇÕES DO LOCALSTORAGE
// Se não existir, cria um array vazio
// =======================================
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// =======================================
// SALVA TRANSAÇÕES NO LOCALSTORAGE
// =======================================
function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}


// =======================================
// CALCULA SALDO TOTAL, RECEITAS E DESPESAS
// =======================================
function calculateBalance() {
  let income = 0;
  let expense = 0;

  // Percorre todas as transações
  transactions.forEach(t => {
    if (t.type === "income") income += t.value;
    else expense += t.value;
  });

  return {
    income,               // Total de entradas
    expense,              // Total de saídas
    total: income - expense // Saldo final
  };
}


// =======================================
// ATUALIZA OS VALORES DO DASHBOARD
// =======================================
function updateDashboard() {
  const balance = calculateBalance();

  // Atualiza saldo total
  document.querySelector(".balance-amount").innerText =
    balance.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // Atualiza total de receitas
  document.querySelector(".stat-card.income .stat-value").innerText =
    balance.income.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // Atualiza total de despesas
  document.querySelector(".stat-card.expense .stat-value").innerText =
    balance.expense.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


// =======================================
// RENDERIZA AS TRANSAÇÕES NA TELA
// =======================================
function renderTransactions() {
  const list = document.getElementById("transactionList");
  if (!list) return;

  // Limpa lista antes de redesenhar
  list.innerHTML = "";

  // Mostra somente as 5 últimas transações
  transactions.slice(-5).reverse().forEach((t, index) => {
    const realIndex = transactions.length - 1 - index;

    const item = document.createElement("div");
    item.className = `transaction-item ${t.type}`;

    item.innerHTML = `
      <div class="transaction-left">
        <div class="transaction-icon ${t.type}">
          ${t.type === "income" ? "↑" : "↓"}
        </div>
        <div class="transaction-info">
          <p class="transaction-title">${t.description}</p>
          <p class="transaction-date">${t.date}</p>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:10px">
        <p class="transaction-amount ${t.type}">
          ${t.type === "income" ? "+" : "-"} 
          ${t.value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
        </p>
        <button class="delete-btn" onclick="deleteTransaction(${realIndex})">✖</button>
      </div>
    `;

    list.appendChild(item);
  });
}


// =======================================
// ADICIONA UMA NOVA TRANSAÇÃO
// =======================================
function addTransaction(desc, value, type) {
  transactions.push({
    description: desc,
    value: Number(value),
    type: type,
    date: new Date().toLocaleDateString("pt-BR")
  });

  saveTransactions();
  updateDashboard();
  renderTransactions();
}


// =======================================
// REMOVE UMA TRANSAÇÃO PELO ÍNDICE
// =======================================
function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveTransactions();
  updateDashboard();
  renderTransactions();
}


// =======================================
// CONTROLE DO MODAL (ABRIR, FECHAR, SALVAR)
// =======================================
document.addEventListener("DOMContentLoaded", () => {

  updateDashboard();
  renderTransactions();

  // Captura elementos da tela
  const openModalBtn = document.getElementById("openModal");
  const modal = document.getElementById("transactionModal");
  const closeModalBtn = document.getElementById("closeModal");
  const saveBtn = document.getElementById("saveTransaction");

  const descInput = document.getElementById("descInput");
  const valueInput = document.getElementById("valueInput");
  const typeInput = document.getElementById("typeInput");

  // Abre modal
  openModalBtn.onclick = () => modal.classList.remove("hidden");

  // Fecha modal e limpa campos
  closeModalBtn.onclick = () => {
    modal.classList.add("hidden");
    clearModal();
  };

  // Salva nova transação
  saveBtn.onclick = () => {
    const desc = descInput.value.trim();
    const value = valueInput.value;
    const type = typeInput.value;

    if (!desc || !value) {
      alert("Preencha todos os campos!");
      return;
    }

    addTransaction(desc, value, type);
    modal.classList.add("hidden");
    clearModal();
  };

  // Limpa inputs do modal
  function clearModal() {
    descInput.value = "";
    valueInput.value = "";
    typeInput.value = "income";
  }
});
