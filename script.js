const produtos = [
    {
        nome: "Brigadeiro Ferreiro Rocher",
        preco: "R$ 3,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Brigadeiro Ferreiro Rocchet.png",
        descricao: "Brigadeiro gourmet com creme de avelã, chocolate meio amargo e pedaços crocantes de amendoim"
    },
    {
        nome: "Beijinho",
        preco: "R$ 2,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Beijinho.jpg",
        descricao: "Clássico beijinho artesanal feito com leite condensado cremoso e coco ralado"
    },
    {
        nome: "Brigadeiro Churros",
        preco: "R$ 2,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/BRig. Churros.png",
        descricao: "Brigadeiro de doce de leite com toque suave de canela inspirado no sabor irresistível de churros"
    },
    {
        nome: "Casadinho",
        preco: "R$ 2,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Casadinho.png",
         descricao: "A combinação perfeita entre brigadeiro tradicional e brigadeiro branco em um só doce"
    },
    {
        nome: "Brigadeiro Tradicional",
        preco: "R$ 2,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Brigadeiro Tradicional.png",
        descricao: "O clássico brigadeiro artesanal feito com chocolate ao leite e muito sabor"
    },
    {
        nome: "Brigadeiro de Limão",
        preco: "R$ 2,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Brigadeiro Lim'ao.png",
        descricao: "Brigadeiro de chocolate branco com um toque cítrico e refrescante de limão"
    },
    {
        nome: "Brigadeiro Chokito",
        preco: "R$ 2,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Chokito.png",
        descricao: "Brigadeiro cremoso de chocolate e caramelo coberto com flocos crocantes de arroz"
    },
    {
        nome: "Brigadeiro Coco Quiemado",
        preco: "R$ 2,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Coco Queimado.png",
        descricao: "Brigadeiro de leite condensado e caramelo envolvido com coco queimado para um sabor intenso e marcante"
    },
    {
        nome: "Brigadeiro Morango com Nutella",
        preco: "R$ 3,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Morango com Nutella.png",
        descricao: "Brigadeiro de morango combinado com a cremosidade irresistível da Nutella"
    },
    {
        nome: "Brigadeiro Morango",
        preco: "R$ 2,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Morango.png",
        descricao: "Brigadeiro artesanal de morango com sabor delicado e cobertura crocante"
    },
    {
        nome: "Brigadeiro Oreo",
        preco: "R$ 3,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Oreo.png",
        descricao: "Brigadeiro cremoso com pedaços de Oreo triturado"
    },
    {
        nome: "Brigadeiro Paçoca",
        preco: "R$ 2,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Paçoca.png",
        descricao: "Brigadeiro de leite condensado e amendoim com sabor suave de paçoca e cobertura crocante de amendoim"
    },
     {
        nome: "Brigadeiro Stikadinho",
        preco: "R$ 2,50",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Stikadinho.png",
        descricao: "Mistura deliciosa de brigadeiro de morango com chocolate ao leite"
    },
    {
        nome: "Donut",
        preco: "R$ 6,00",
        categoria: "bolo",
        imagem: "images/Bolos/Donut.png",
        descricao: "Donut macio e fofinho com cobertura irresistível e recheio cremoso (consultar sabores no WhatsApp)"
    },
    {
        nome: "Brigadeiro Ninho & Nutella",
        preco: "R$ 3,00",
        categoria: "brigadeiro",
        imagem: "images/Brigadeiros/Ninho com Nutella.png",
         descricao: "A união perfeita entre leite Ninho e Nutella em um brigadeiro extremamente cremoso"
    },
    {
        nome: "Mini Donut",
        preco: "R$ 4,00",
        categoria: "bolo",
        imagem: "images/Bolos/Mini Donut.png",
         descricao: "Mini donuts fofinhos perfeitos para adoçar qualquer momento (consultar sabores no WhatsApp)"
    },
    {
        nome: "Donut no Palito (3 mini donuts)",
        preco: "R$ 12,00",
        categoria: "bolo",
        imagem: "images/Bolos/Donuts no Palito.png",
         descricao: "Três mini donuts decorados no palito, perfeitos para festas e presentes (consultar sabores no WhatsApp)"
    },
    {
        nome: "Brownie",
        preco: "R$ 6,00",
        categoria: "bolo",
        imagem: "images/Bolos/Brownie.png",
         descricao: "Brownie artesanal com massa intensa de chocolate e textura super macia."
    },
    {
        nome: "Brownie Recheado",
        preco: "R$ 12,00",
        categoria: "bolo",
        imagem: "images/Bolos/Brownie Recheado.png",
         descricao: "Brownie gourmet coberto com muito sabor e uma explosão de cremosidade (consultar coberturas no WhatsApp)"
    },
     {
        nome: "Brownie Mini",
        preco: "R$ 3,50",
        categoria: "bolo",
        imagem: "images/Bolos/Mini Brownie.png",
         descricao: "Versão mini do nosso brownie artesanal, perfeita para qualquer hora"
    },
    {
        nome: "Brigadeiro Personalizado",
        preco: "Consultar no WhatsApp",
        categoria: "personalizados",
        imagem: "images/Personalizados/Personalizado 1.png",
         descricao: "Brigadeiros personalizados feitos especialmente para deixar sua comemoração ainda mais especial (consultar personalizações e sabores no WhatsApp)"
    },
    {
        nome: "Brigadeiro Personalizado",
        preco: "Consultar no WhatsApp",
        categoria: "personalizados",
        imagem: "images/Personalizados/Personalizado 2.png",
         descricao: "Brigadeiros personalizados feitos especialmente para deixar sua comemoração ainda mais especial (consultar personalizações e sabores no WhatsApp)"
    },
    {
        nome: "Brigadeiro Personalizado",
        preco: "Consultar no WhatsApp",
        categoria: "personalizados",
        imagem: "images/Personalizados/Personalizado 3.png",
         descricao: "Brigadeiros personalizados feitos especialmente para deixar sua comemoração ainda mais especial (consultar personalizações e sabores no WhatsApp)"
    },
    {
        nome: "Brigadeiro Personalizado",
        preco: "Consultar no WhatsApp",
        categoria: "personalizados",
        imagem: "images/Personalizados/Personalizado 4.png",
         descricao: "Brigadeiros personalizados feitos especialmente para deixar sua comemoração ainda mais especial (consultar personalizações e sabores no WhatsApp)"
    },
];

const container = document.getElementById("produtos");

function mostrarProdutos(lista) {
    container.innerHTML = "";

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.onclick = () => abrirModal(produto);
        card.classList.add("card");

       card.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">

    <div class="card-content">

        <h3>${produto.nome}</h3>

        <p>${produto.preco}</p>

        <button onclick="
        window.open(
        'https://wa.me/55SEUNUMERO',
        '_blank'
        )">
            Fazer Pedido
        </button>

    </div>
`;

        container.appendChild(card);
    });
}

function filtrar(categoria) {
    if (categoria === "todos") {
        mostrarProdutos(produtos);
    } else {
        const filtrados = produtos.filter(p => p.categoria === categoria);
        mostrarProdutos(filtrados);
    }
}

const modal = document.getElementById("modal");

function abrirModal(produto){

    document.getElementById("modal-img")
    .src = produto.imagem;

    document.getElementById("modal-titulo")
    .innerText = produto.nome;

    document.getElementById("modal-descricao")
    .innerText = produto.descricao;

    document.getElementById("modal-preco")
    .innerText = produto.preco;

    document.getElementById("modal-whats")
    .href =
    `https://wa.me/55SEUNUMERO?text=Olá,%20tenho%20interesse%20em%20${produto.nome}`;

    modal.style.display = "flex";
}

/* FECHAR */

document.querySelector(".fechar")
.onclick = () => {
    modal.style.display = "none";
}

/* FECHAR CLICANDO FORA */

window.onclick = (e) => {

    if(e.target == modal){
        modal.style.display = "none";
    }

}

// Mostrar tudo ao carregar
mostrarProdutos(produtos);

window.addEventListener("load", () => {

    const loading =
    document.getElementById("loading");

    setTimeout(() => {

        loading.classList.add("hide");

    }, 1800);

});