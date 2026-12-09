// 1) Alteração dinâmica: saudação conforme a hora
const saudacao = document.getElementById("saudacao");
if (saudacao) {
  const hora = new Date().getHours();
  let texto = "Boa noite";
  if (hora < 12) {
    texto = "Bom dia";
  } else if (hora < 18) {
    texto = "Boa tarde";
  }
  saudacao.textContent = texto + ", bem-vindo!";
}

// 2) Cenário: fazer pedido (evento click)
const botoes = document.querySelectorAll(".adicionar");
const listaPedido = document.getElementById("lista-pedido");
const spanTotal = document.getElementById("total");
const botaoLimpar = document.getElementById("limpar");
let total = 0;

if (listaPedido) {
  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const nome = botao.dataset.nome;
      const preco = Number(botao.dataset.preco);
      const item = document.createElement("li");
      item.textContent = nome + " - " + preco + " MT";
      listaPedido.appendChild(item);
      total = total + preco;
      spanTotal.textContent = total;
    });
  });

  botaoLimpar.addEventListener("click", function () {
    listaPedido.innerHTML = "";
    total = 0;
    spanTotal.textContent = total;
  });
}

// 3) Formulário: eventos input e submit
const form = document.getElementById("form-contacto");
if (form) {
  const telefone = document.getElementById("telefone");

  telefone.addEventListener("input", function () {
    telefone.value = telefone.value.replace(/\D/g, "");
  });

  form.addEventListener("submit", function (e) {
    const erros = [];
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const data = document.getElementById("data").value;
    const pessoas = document.getElementById("pessoas").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "") erros.push("O nome é obrigatório.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) erros.push("Email inválido.");
    if (!/^\d{9}$/.test(telefone.value)) erros.push("O telefone deve ter 9 dígitos.");
    if (data === "") erros.push("Escolhe a data.");
    if (pessoas === "") erros.push("Escolhe o número de pessoas.");
    if (mensagem === "") erros.push("A mensagem é obrigatória.");

    const caixa = document.getElementById("erros");
    if (erros.length > 0) {
      e.preventDefault();
      caixa.innerHTML = erros.join("<br>");
    } else {
      caixa.textContent = "";
    }
  });
}