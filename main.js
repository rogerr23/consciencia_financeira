var listaDiario = [];
var listaGastos = [];

var diarioSalvo = localStorage.getItem("listaDiario");
var gastosSalvos = localStorage.getItem("listaGastos");

if (diarioSalvo != null) {
  listaDiario = JSON.parse(diarioSalvo);
}

if (gastosSalvos != null) {
  listaGastos = JSON.parse(gastosSalvos);
}

function mostrarPagina(nome) {
  document.getElementById("resumo").classList.remove("ativa");
  document.getElementById("diario").classList.remove("ativa");
  document.getElementById("gastos").classList.remove("ativa");

  document.getElementById("botao-resumo").classList.remove("ativo");
  document.getElementById("botao-diario").classList.remove("ativo");
  document.getElementById("botao-gastos").classList.remove("ativo");

  document.getElementById(nome).classList.add("ativa");
  document.getElementById("botao-" + nome).classList.add("ativo");
}

function salvarDiario() {
  var data = document.getElementById("data-diario").value;
  var humor = document.getElementById("humor").value;
  var texto = document.getElementById("texto-diario").value;

  if (data == "" || humor == "" || texto == "") {
    alert("Preencha todos os campos do diário.");
    return;
  }

  var registro = {
    data: data,
    humor: humor,
    texto: texto
  };

  listaDiario.push(registro);
  localStorage.setItem("listaDiario", JSON.stringify(listaDiario));

  document.getElementById("data-diario").value = "";
  document.getElementById("humor").value = "";
  document.getElementById("texto-diario").value = "";

  document.getElementById("mensagem-diario").innerHTML = "Diário salvo com sucesso!";
}

function salvarGasto() {
  var data = document.getElementById("data-gasto").value;
  var descricao = document.getElementById("descricao").value;
  var valor = document.getElementById("valor").value;
  var categoria = document.getElementById("categoria").value;
  var impulsivo = document.getElementById("impulsivo").value;

  if (data == "" || descricao == "" || valor == "" || categoria == "") {
    alert("Preencha todos os campos da compra.");
    return;
  }

  var gasto = {
    data: data,
    descricao: descricao,
    valor: Number(valor),
    categoria: categoria,
    impulsivo: impulsivo
  };

  listaGastos.push(gasto);
  localStorage.setItem("listaGastos", JSON.stringify(listaGastos));

  document.getElementById("data-gasto").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("valor").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("impulsivo").value = "Planejada";

  document.getElementById("mensagem-gasto").innerHTML = "Gasto salvo com sucesso!";
}
