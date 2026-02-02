document.addEventListener("DOMContentLoaded", () => {

  // Busca transações salvas
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  // Se não existir nenhuma transação, esconde tudo
  if(transactions.length === 0){

    const allocation = document.querySelector(".allocation-section");
    const list = document.querySelector(".investments-list");
    const portfolio = document.querySelector(".portfolio-summary");

    if(allocation) allocation.style.display = "none";
    if(portfolio) portfolio.style.display = "none";

    // Mensagem padrão
    list.innerHTML = `
      <h3>Nenhum investimento cadastrado</h3>
      <p style="color:#64748b;font-size:14px">
        Cadastre entradas primeiro para começar seus investimentos.
      </p>
    `;
  }
});

let investments = JSON.parse(localStorage.getItem("investments")) || [];

const openBtn = document.getElementById("openInvestModal");
const modal = document.getElementById("investModal");
const closeBtn = document.getElementById("closeInvest");
const saveBtn = document.getElementById("saveInvest");

if(openBtn){
  openBtn.onclick=()=>modal.classList.remove("hidden");
  closeBtn.onclick=()=>modal.classList.add("hidden");

  saveBtn.onclick=()=>{
    const name = invName.value;
    const value = invValue.value;
    const type = invType.value;

    if(!name||!value) return alert("Preencha tudo!");

    investments.push({name,value,type});
    localStorage.setItem("investments",JSON.stringify(investments));
    location.reload();
  }
}
