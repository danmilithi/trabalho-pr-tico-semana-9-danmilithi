const data = {
  produtos: [
    {
      id: 1,
      nome: "iPhone 15",
      preco: 6500,
      categoria: "Celulares",
      imagem: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1000&auto=format&fit=crop",
      descricao: "Smartphone Apple de última geração.",
      emEstoque: true
    },

    {
      id: 2,
      nome: "Galaxy S24",
      preco: 5200,
      categoria: "Celulares",
      imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1000&auto=format&fit=crop",
      descricao: "Celular Samsung premium.",
      emEstoque: true
    },

    {
      id: 3,
      nome: "Notebook Dell",
      preco: 4300,
      categoria: "Notebooks",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop",
      descricao: "Notebook ideal para estudos e trabalho.",
      emEstoque: false
    },

    {
      id: 4,
      nome: "MacBook Air",
      preco: 8900,
      categoria: "Notebooks",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop",
      descricao: "Notebook leve e poderoso da Apple.",
      emEstoque: true
    },

    {
      id: 5,
      nome: "Headset Gamer",
      preco: 350,
      categoria: "Games",
      imagem: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop",
      descricao: "Headset com som surround.",
      emEstoque: true
    },

    {
      id: 6,
      nome: "PlayStation 5",
      preco: 4200,
      categoria: "Games",
      imagem: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=1000&auto=format&fit=crop",
      descricao: "Console de nova geração.",
      emEstoque: false
    },

    {
      id: 7,
      nome: "Mouse Sem Fio",
      preco: 120,
      categoria: "Acessórios",
      imagem: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1000&auto=format&fit=crop",
      descricao: "Mouse ergonômico sem fio.",
      emEstoque: true
    },

    {
      id: 8,
      nome: "Teclado Mecânico",
      preco: 450,
      categoria: "Acessórios",
      imagem: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1000&auto=format&fit=crop",
      descricao: "Teclado gamer RGB.",
      emEstoque: true
    }
  ]
}

const productList = document.getElementById("product-list")
const productDetails = document.getElementById("product-details")

const searchInput = document.querySelector("#search")
const categorySelect = document.querySelector("#category")

const btnRender = document.getElementById("btnRender")

function formatPrice(preco) {
  return `R$ ${preco.toFixed(2)}`
}

function createProductCard(produto) {

  const card = document.createElement("div")

  card.classList.add("card")

  card.setAttribute("data-id", produto.id)

  card.style.backgroundColor = "white"

  const image = document.createElement("img")
  image.src = produto.imagem

  const title = document.createElement("h3")
  title.classList.add("card-title")
  title.textContent = produto.nome

  const price = document.createElement("p")
  price.textContent = formatPrice(produto.preco)

  const category = document.createElement("p")
  category.textContent = produto.categoria

  const detailsButton = document.createElement("button")
  detailsButton.textContent = "Ver detalhes"

  detailsButton.addEventListener("click", () => {
    showProductDetails(produto)
  })

  const highlightButton = document.createElement("button")
  highlightButton.textContent = "Destacar"

  highlightButton.addEventListener("click", () => {
    card.classList.toggle("highlight")
  })

  card.appendChild(image)
  card.appendChild(title)
  card.appendChild(price)
  card.appendChild(category)
  card.appendChild(detailsButton)
  card.appendChild(highlightButton)

  return card
}

function renderProducts(produtos) {

  productList.innerHTML = ""

  produtos.forEach(produto => {

    const card = createProductCard(produto)

    productList.appendChild(card)
  })

  const cards = document.querySelectorAll(".card")

  cards.forEach(card => {

    console.log(`Card renderizado com data-id: ${card.dataset.id}`)

    card.style.transition = "0.3s"
  })
}

function renderCategories() {

  const categorias = data.produtos.map(produto => produto.categoria)

  const categoriasUnicas = [...new Set(categorias)]

  categorySelect.innerHTML = ""

  const optionAll = document.createElement("option")
  optionAll.value = "Todas"
  optionAll.textContent = "Todas"

  categorySelect.appendChild(optionAll)

  categoriasUnicas.forEach(categoria => {

    const option = document.createElement("option")

    option.value = categoria
    option.textContent = categoria

    categorySelect.appendChild(option)
  })
}

function showProductDetails(produto) {

  productDetails.innerHTML = `
  
    <h2>${produto.nome}</h2>

    <img src="${produto.imagem}" width="250">

    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

    <p><strong>Categoria:</strong> ${produto.categoria}</p>

    <p><strong>Estoque:</strong> ${
      produto.emEstoque ? "Disponível" : "Indisponível"
    }</p>

    <p><strong>Descrição:</strong> ${produto.descricao}</p>
  `
}

function filterProducts() {

  const searchText = searchInput.value.toLowerCase()

  const selectedCategory = categorySelect.value

  const filtered = data.produtos.filter(produto => {

    const matchesSearch =
      produto.nome.toLowerCase().includes(searchText)

    const matchesCategory =
      selectedCategory === "Todas" ||
      produto.categoria === selectedCategory

    return matchesSearch && matchesCategory
  })

  return filtered
}

searchInput.addEventListener("input", () => {

  const filteredProducts = filterProducts()

  renderProducts(filteredProducts)
})

categorySelect.addEventListener("change", () => {

  const filteredProducts = filterProducts()

  renderProducts(filteredProducts)
})

btnRender.addEventListener("click", () => {

  renderProducts(data.produtos)
})

renderCategories()

renderProducts(data.produtos)