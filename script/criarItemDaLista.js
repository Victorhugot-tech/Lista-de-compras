import { gerarDiaDaSemana } from "./gerarDiaDaSemana.js";

export const inputItem = document.getElementById("input-item");
let contador = 0;

export function criarItemDaLista() {
  if (!inputItem.value.trim()) return null;

  const itemDaLista = document.createElement("li");
  const containerItemDaLista = document.createElement("div");
  containerItemDaLista.classList.add("lista-item-container");

  // Checkbox
  const inputCheckBox = document.createElement("input");
  inputCheckBox.type = "checkbox";
  inputCheckBox.id = "checkbox-" + contador++;

  // Texto do item
  const nomeItem = document.createElement("p");
  nomeItem.innerText = inputItem.value + " ";

  // Data/hora
  const dataHora = document.createElement("span");
  dataHora.innerText = `(${gerarDiaDaSemana()})`;
  dataHora.classList.add("texto-data");

  nomeItem.appendChild(dataHora);

  inputCheckBox.addEventListener("change", () => {
    nomeItem.style.textDecoration = inputCheckBox.checked ? "line-through" : "none";
  });

  // Botão editar
  const botaoEditar = document.createElement("button");
  botaoEditar.innerText = "✏️";
  botaoEditar.classList.add("botao-editar");

  botaoEditar.addEventListener("click", () => {
    const inputEdicao = document.createElement("input");
    inputEdicao.type = "text";
    inputEdicao.value = nomeItem.childNodes[0].nodeValue.trim();
    inputEdicao.classList.add("input-edicao");

    containerItemDaLista.replaceChild(inputEdicao, nomeItem);
    inputEdicao.focus();

    const finalizarEdicao = () => {
      if (inputEdicao.value.trim() !== "") {
        nomeItem.childNodes[0].nodeValue = inputEdicao.value + " ";
      }
      containerItemDaLista.replaceChild(nomeItem, inputEdicao);
    };

    inputEdicao.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === "Escape") finalizarEdicao();
    });
    inputEdicao.addEventListener("blur", finalizarEdicao);
  });

  // Botão excluir
  const botaoExcluir = document.createElement("button");
  botaoExcluir.innerText = "🗑️";
  botaoExcluir.classList.add("botao-excluir");

  botaoExcluir.addEventListener("click", () => {
    itemDaLista.remove();
    import("./verificarListaVazia.js").then((mod) => mod.default(document.getElementById("lista-de-compras")));
  });

  // Montagem final
  containerItemDaLista.appendChild(inputCheckBox);
  containerItemDaLista.appendChild(nomeItem);
  containerItemDaLista.appendChild(botaoEditar);
  containerItemDaLista.appendChild(botaoExcluir);
  itemDaLista.appendChild(containerItemDaLista);

  return itemDaLista;
};
