const data = {
    produtos : [
        {id: 1, nome: "Camisa do Galo", preco:120, categoria: "Camisa de time", imagem: "https://shoppingdamassa.vtexassets.com/arquivos/ids/163468/Camisa-1-Atletico-Nike-26_1.png?v=639035895333500000", descricao: "Camisa do galo da temporada 25/26", emEstoque: true},

        {id: 2, nome: "Computador de Escritório", preco: 2150, categoria: "Computadores", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqUril3hGkExvWjHHbuWH3dJ6VoruPUGDfSg&s", descricao: "Computador de escritório com 16GB RAM,SSD de 500GB Kingston e processador Ryzen 7 5700G", emEstoque: true},

        {id: 3, nome: "POCO F4", preco: 1500, categoria: "Celulares", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI8pzPpNU9F5oNd6K5lD9acnzPihj7diamKg&s", descricao: "POCO F4 8GB RAM e 128GB ROM, Snapdragon 870", emEstoque: false},

        {id: 4, nome: "Camisa do Corinthians", preco: 120, categoria: "Camisa de time", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIP-1l4jilyA3arDvUfRz4zaVitgjanWxJpQ&s", descricao: "Camisa do Corinthians da temporada 25/26", emEstoque: true},

        {id: 5, nome: "Red Dead Redemption 2", preco: 120, categoria: "Games", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZg4GyVcw6vjsMJBl0mNPBAzMKpPt8DnpYwA&s", descricao: "Red Dead Redemption - 2018 para XBOX", emEstoque: false},

        {id: 6, nome: "Shadow of The Tomb Raider", preco: 120, categoria: "Games", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbiTOIRJTEvzt5HOyFBZXPj5QLpt6VeQXC3g&s", descricao: "Shadow of The Tomb Raider - 2018 para PS4", emEstoque: true},

        {id: 7, nome: "Gof Of War", preco: 100, categoria: "Games", imagem: "https://cdn.awsli.com.br/2500x2500/2719/2719500/produto/258329097/god-of-war-ps4-digital-e13a9617-tpls9lp8k9.jpg", descricao: "God Of War - 2018", emEstoque: true},

        {id: 8, nome: "Computador Gamer", preco: 3000, categoria: "Computadores", imagem: "https://shopinfo.vteximg.com.br/arquivos/ids/1672798-1000-1000/1.png?v=638998536762600000", descricao: "Computador Gamer Ryzen 7 5700G, 16GB RAM, SSD 1TB RTX 4060", emEstoque: false}
        
    ]
};

const productList = document.getElementById('product-list');
const productDetails = document.getElementById('product-details');

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");

function formatPrice(preco){
    return "R$ "+ preco.toFixed(2);
}

function createProductCard(produto){
    const card = document.createElement("div");

    card.setAttribute("data-id", produto.id);
    card.classList.add("card");

    card.style.padding = "16px";
    card.style.marginBottom = "12px";
    card.style.borderRadius = "6px";

    const img = document.createElement("img");
    img.setAttribute("src", produto.imagem || "https://placehold.co/200x140?text=Sem+Imagem");
    img.setAttribute("alt", produto.nome);
    img.style.width = "100%";
    img.style.maxWidth = "200px";
    img.style.display = "block";
    img.style.marginBottom = "8px";

    const nome = document.createElement("h3");
    nome.classList.add("card-title");
    nome.textContent = produto.nome;
 
    const categoria = document.createElement("p");
    categoria.classList.add("card-categoria");
    categoria.textContent = "Categoria: " + produto.categoria;
 
    
    const preco = document.createElement("p");
    preco.classList.add("card-preco");
    preco.textContent = "Preço: " + formatPrice(produto.preco);
        const estoque = document.createElement("p");
    estoque.classList.add("card-estoque");
    estoque.textContent = produto.emEstoque ? " Em estoque" : " Fora de estoque";
 
    const btnDetalhes = document.createElement("button");
    btnDetalhes.classList.add("btn-detalhes");
    btnDetalhes.textContent = "Ver detalhes";
 
    btnDetalhes.addEventListener("click", function () {
        showProductDetails(produto);
    });
        const btnDestacar = document.createElement("button");
    btnDestacar.classList.add("btn-destacar");
    btnDestacar.textContent = "Destacar";
    btnDestacar.style.marginLeft = "8px";
 
    btnDestacar.addEventListener("click", function () {
  
        card.classList.add("card-destacado");
        card.style.border = "2px solid #e67e00"; 
        card.style.background = "#fff8f0";
    });
 
    card.appendChild(img);
    card.appendChild(nome);
    card.appendChild(categoria);
    card.appendChild(preco);
    card.appendChild(estoque);
    card.appendChild(btnDetalhes);
    card.appendChild(btnDestacar);
 
    return card;
}

function renderProducts(produtos) {
    productList.innerHTML = "";
    productDetails.innerHTML = "";
 
    if (produtos.length === 0) {
        productList.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }
 
    produtos.forEach(function (produto) {
        const card = createProductCard(produto);
        productList.appendChild(card);
    });
 
    const todosCards = document.querySelectorAll(".card");
    todosCards.forEach(function (card) {
        console.log("Card renderizado - data-id:", card.getAttribute("data-id"));
        card.style.transition = "box-shadow 0.2s ease";
    });
}
    
function renderCategories() {

    categorySelect.innerHTML = '<option value="">Todas</option>';
 
    const categorias = [...new Set(data.produtos.map(function (p) { return p.categoria; }))];
 
    categorias.forEach(function (cat) {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

function showProductDetails(produto) {
    productDetails.innerHTML = `
        <hr>
        <h2>Detalhes do Produto</h2>
        <p><strong>Nome:</strong> ${produto.nome}</p>
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Disponibilidade:</strong> ${produto.emEstoque ? "Em estoque" : "Fora de estoque"}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
        <hr>
    `;
}

function filterProducts() {
    const termo = searchInput.value.toLowerCase();
    const categoriaSelecionada = categorySelect.value;
 
    return data.produtos.filter(function (produto) {
        const nomeMatch = produto.nome.toLowerCase().includes(termo);
        const categoriaMatch = categoriaSelecionada === "" || produto.categoria === categoriaSelecionada;
        return nomeMatch && categoriaMatch;
    });
}

searchInput.addEventListener("input", function () {
    renderProducts(filterProducts());
});
 
categorySelect.addEventListener("change", function () {
    renderProducts(filterProducts());
});
 
btnRender.addEventListener("click", function () {
    renderProducts(filterProducts());
});
 
renderCategories();
renderProducts(data.produtos);