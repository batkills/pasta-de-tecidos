const pecas = [
  { nome: "Terno risca de giz", detalhe: "Lã fria azul-marinho", preco: 2890, cat: "ternos", tecido: "t-risca" },
  { nome: "Terno cinza grafite", detalhe: "Lã fria, corte reto", preco: 2490, cat: "ternos", tecido: "t-cinza" },
  { nome: "Blazer espinha de peixe", detalhe: "Lã marrom, dois botões", preco: 1790, cat: "ternos", tecido: "t-espinha" },
  { nome: "Camisa oxford branca", detalhe: "Algodão, colarinho com botões", preco: 389, cat: "camisas", tecido: "t-oxford" },
  { nome: "Camisa de popeline azul", detalhe: "Algodão egípcio", preco: 359, cat: "camisas", tecido: "t-popelina" },
  { nome: "Gravata de seda bordô", detalhe: "Feita à mão, 7 cm", preco: 249, cat: "acessorios", tecido: "t-seda" },
  { nome: "Cachecol xadrez", detalhe: "Lã e cashmere", preco: 329, cat: "acessorios", tecido: "t-xadrez" }
];

const grade = document.getElementById("grade");
const contagem = document.getElementById("contagem");
const aviso = document.getElementById("aviso");
let itens = 0;
let temporizador;

const real = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function desenhar(cat) {
  grade.innerHTML = "";
  pecas
    .filter((p) => cat === "todos" || p.cat === cat)
    .forEach((p) => {
      const card = document.createElement("article");
      card.className = "peca";
      card.innerHTML = `
        <div class="tecido ${p.tecido}" role="img" aria-label="Amostra do tecido de ${p.nome}"></div>
        <h3>${p.nome}</h3>
        <p class="detalhe">${p.detalhe}</p>
        <p class="preco">${real(p.preco)}</p>
        <button type="button">Adicionar à sacola</button>`;
      card.querySelector("button").addEventListener("click", () => adicionar(p.nome));
      grade.appendChild(card);
    });
}

function adicionar(nome) {
  itens += 1;
  contagem.textContent = itens;
  aviso.textContent = `${nome} foi adicionado à sacola.`;
  aviso.classList.add("visivel");
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove("visivel"), 2200);
}

document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtro.ativo").classList.remove("ativo");
    botao.classList.add("ativo");
    desenhar(botao.dataset.cat);
  });
});

desenhar("todos");