
const produtos = [
    {
        id: 1,
        nome: "Margherita",
        descricao: "Molho de tomate, mussarela, manjericão fresco e azeite.",
        preco: 42.0,
        imagem: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    },
    {
        id: 2,
        nome: "Calabresa",
        descricao: "Mussarela, calabresa fatiada e cebola roxa.",
        preco: 45.0,
        imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    },
    {
        id: 3,
        nome: "Pepperoni",
        descricao: "Mussarela e generosas fatias de pepperoni.",
        preco: 52.0,
        imagem: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80",
    },
    {
        id: 4,
        nome: "Quatro Queijos",
        descricao: "Mussarela, provolone, parmesão e gorgonzola.",
        preco: 55.0,
        imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    },
    {
        id: 5,
        nome: "Frango com Catupiry",
        descricao: "Frango desfiado, catupiry cremoso e milho.",
        preco: 48.0,
        imagem: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80",
    },
    {
        id: 6,
        nome: "Portuguesa",
        descricao: "Presunto, ovos, cebola, ervilha, azeitona e mussarela.",
        preco: 50.0,
        imagem: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80",
    },
    {
        id: 7,
        nome: "Refrigerante 2L",
        descricao: "Coca-Cola, Guaraná ou Fanta, geladinho.",
        preco: 12.0,
        imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80",
    },
    {
        id: 8,
        nome: "Suco de Laranja",
        descricao: "Suco natural de laranja, feito na hora.",
        preco: 9.0,
        imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80",
    },
]

let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;


const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.getElementById("itens-carrinho");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover = document.getElementById("btn-remover");

const modal = new bootstrap.Modal(document.getElementById("modalProduto"));

// =====================================================
// FORMATAR PREÇOS
// =====================================================
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}


function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-cafe h-100" onclick="abrirModal(${produto.id})">

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.nome}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}


function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// =====================================================
// FUNÇÕES DO CARRINHO
// =====================================================
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd,
        });
    }

    atualizarCarrinho();
}

function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
});

// =====================================================
// SALVAR E CARREGAR (API + SQLite)
// =====================================================
async function salvarCarrinho() {
    try {
        await fetch("/api/carrinho", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(carrinho),
        });
    } catch (erro) {
        console.error("Erro ao salvar o carrinho:", erro);
    }
}

async function carregarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho");

        if (!resposta.ok) {
            throw new Error("Resposta do servidor: " + resposta.status);
        }

        carrinho = await resposta.json();
        avisoStorage.textContent = "Salvando no SQLite (cafe.db)";
    } catch (erro) {
        console.error("Erro ao carregar o carrinho:", erro);
        carrinho = [];
        avisoStorage.textContent = "Servidor indisponível: o carrinho não será salvo";
    }
}

async function iniciar() {
    await carregarCarrinho();
    renderizarProdutos();
    renderizarCarrinho();
}

iniciar();
