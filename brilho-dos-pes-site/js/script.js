// Dados dos produtos
const IMGS = {
  shoe1: "img/shoe1.jpg",
  shoe2: "img/shoe2.jpg",
  shoe3: "img/shoe3.jpg",
  shoe4: "img/shoe4.jpg",
};

const PRODUTOS = [
  { id: 1, nome: "Tênis Sleek Urbano - Branco", preco: 189.90, img: IMGS.shoe1, cat: "Tênis", avaliacao: 5, cores: ["#fff","#333"], tamanhos: [38,39,40,41], desc: "O Tênis Sleek Urbano é o seu novo clássico. Conforto e estilo para o dia a dia, com material premium e sola durável." },
  { id: 2, nome: "Bota Couro Outono - Marrom", preco: 249.90, img: IMGS.shoe2, cat: "Botas", avaliacao: 5, cores: ["#7B3F00","#1a1a1a"], tamanhos: [38,39,40,41,42], desc: "Bota de couro legítimo com solado antiderrapante. Elegância e robustez para a estação mais fria." },
  { id: 3, nome: "Sandália Plataforma Heel", preco: 159.90, img: IMGS.shoe3, cat: "Sandálias", avaliacao: 5, cores: ["#C4A882","#000"], tamanhos: [35,36,37,38,39], desc: "Plataforma com salto block heel, ideal para looks poderosos. Material de alta qualidade e conforto garantido." },
  { id: 4, nome: "Sapatênis Urban Casual", preco: 179.90, img: IMGS.shoe4, cat: "Tênis", avaliacao: 4, cores: ["#fff","#C4A882"], tamanhos: [38,39,40,41,42], desc: "Versatilidade e conforto em um único calçado. Perfeito para o dia a dia urbano." },
];

// Carrinho — guardado no localStorage pra sobreviver quando o navegador troca de página
let cart = JSON.parse(localStorage.getItem("carrinho_brilho") || "[]");

function saveCart() {
  localStorage.setItem("carrinho_brilho", JSON.stringify(cart));
}

function addToCart(prodId, tamanho, cor, qty = 1) {
  const prod = PRODUTOS.find(p => p.id === prodId);
  if (!prod) return;
  const existing = cart.find(i => i.id === prodId && i.tamanho === tamanho && i.cor === cor);
  if (existing) { existing.qty += qty; }
  else { cart.push({ ...prod, tamanho: tamanho || prod.tamanhos[0], cor: cor || prod.cores[0], qty }); }
  saveCart();
  updateCartBadge();
  showToast("✅ Produto adicionado ao carrinho!");
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  const total = cart.reduce((s, i) => s + i.qty, 0);
  badge.textContent = total;
}

function getSubtotal() { return cart.reduce((s, i) => s + i.preco * i.qty, 0); }
function getFrete() { return getSubtotal() >= 200 ? 0 : 18.90; }
function fmtBRL(v) { return "R$ " + v.toFixed(2).replace(".", ","); }

// Render cards
function cardHTML(prod) {
  const stars = "⭐".repeat(prod.avaliacao);
  return `<div class="prod-card">
    <a class="prod-card-img" href="produto.html?id=${prod.id}">
      <img src="${prod.img}" alt="${prod.nome}" loading="lazy">
    </a>
    <div class="prod-card-info">
      <h3><a href="produto.html?id=${prod.id}">${prod.nome}</a></h3>
      <div class="stars"><span>${stars}</span></div>
      <div class="prod-preco">${fmtBRL(prod.preco)}</div>
      <button class="btn-add" onclick="addToCart(${prod.id},${prod.tamanhos[0]},'${prod.cores[0]}')">Adicionar ao Carrinho</button>
    </div>
  </div>`;
}

function renderGrids() {
  const g1 = document.getElementById("grid-lancamentos");
  const g2 = document.getElementById("grid-mais-vendidos");
  const g3 = document.getElementById("grid-cart-sug");
  const g4 = document.getElementById("grid-relacionados");
  if (g1) g1.innerHTML = PRODUTOS.map(cardHTML).join("");
  if (g2) g2.innerHTML = [...PRODUTOS].reverse().map(cardHTML).join("");
  if (g3) g3.innerHTML = PRODUTOS.slice(0,3).map(cardHTML).join("");
  if (g4) g4.innerHTML = PRODUTOS.slice(0,3).map(cardHTML).join("");
}

// Produto detail (roda só na produto.html, lendo o ?id= da URL)
let selectedTam = {}, selectedCor = {};
function initProdutoPage() {
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id"), 10);
  const prod = PRODUTOS.find(p => p.id === id);
  if (!prod) { location.href = "index.html"; return; }
  selectedTam[id] = prod.tamanhos[0];
  selectedCor[id] = prod.cores[0];
  document.getElementById("bread-prod").textContent = prod.nome;
  document.getElementById("bread-cat").textContent = prod.cat;
  const stars = "⭐".repeat(prod.avaliacao);
  const coresHTML = prod.cores.map((c,i) =>
    `<div class="cor-btn ${i===0?'selected':''}" style="background:${c};border:2px solid #ddd;" onclick="selectCor(${id},'${c}',this)"></div>`
  ).join("");
  const tamsHTML = prod.tamanhos.map((t,i) =>
    `<button class="tam-btn ${i===0?'selected':''}" onclick="selectTam(${id},${t},this)">${t}</button>`
  ).join("");
  document.getElementById("prod-detail-content").innerHTML = `
    <div class="prod-detail-grid">
      <div class="prod-images">
        <div class="prod-main-img"><img src="${prod.img}" alt="${prod.nome}" id="main-img-${id}"></div>
        <div class="prod-thumbs">
          ${[0,1,2,3].map(i => `<div class="prod-thumb ${i===0?'active':''}"><img src="${prod.img}" alt=""></div>`).join("")}
        </div>
      </div>
      <div class="prod-info">
        <h1>${prod.nome}</h1>
        <div class="preco-detail">${fmtBRL(prod.preco)}</div>
        <div class="avaliacao"><span>${stars}</span><span>5.0 (28 avaliações)</span></div>
        <div class="opcoes-label">Cor: <strong id="cor-label-${id}">${prod.cores[0]}</strong></div>
        <div class="cores">${coresHTML}</div>
        <div class="opcoes-label">Tamanho: <strong id="tam-label-${id}">[${prod.tamanhos[0]}]</strong></div>
        <div class="tamanhos">${tamsHTML}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${id},-1)">−</button>
          <span class="qty-num" id="qty-${id}">1</span>
          <button class="qty-btn" onclick="changeQty(${id},1)">+</button>
        </div>
        <button class="btn-sacola" onclick="addFromDetail(${id})">ADICIONAR À SACOLA</button>
        <button class="btn-comprar" onclick="addFromDetail(${id}); location.href='carrinho.html'">COMPRAR AGORA</button>
        <div class="frete-tag">🚚 <strong>Aproveite Frete Grátis</strong> neste item! (Compre já!)</div>
        <p class="prod-desc">${prod.desc}</p>
        <div class="acordion">
          <div class="acordion-header">DESCRIÇÃO <span>∨</span></div>
        </div>
        <div class="acordion">
          <div class="acordion-header">ESPECIFICAÇÕES <span>∨</span></div>
        </div>
        <div class="acordion">
          <div class="acordion-header">GUIA DE TAMANHOS <span>∨</span></div>
        </div>
      </div>
    </div>`;
  renderGrids();
}

let qtys = {};
function changeQty(id, delta) {
  if (!qtys[id]) qtys[id] = 1;
  qtys[id] = Math.max(1, qtys[id] + delta);
  const el = document.getElementById("qty-" + id);
  if (el) el.textContent = qtys[id];
}
function addFromDetail(id) {
  const qty = qtys[id] || 1;
  addToCart(id, selectedTam[id], selectedCor[id], qty);
}
function selectTam(id, tam, el) {
  selectedTam[id] = tam;
  el.closest(".tamanhos").querySelectorAll(".tam-btn").forEach(b => b.classList.remove("selected"));
  el.classList.add("selected");
  const lbl = document.getElementById("tam-label-" + id);
  if (lbl) lbl.textContent = "[" + tam + "]";
}
function selectCor(id, cor, el) {
  selectedCor[id] = cor;
  el.closest(".cores").querySelectorAll(".cor-btn").forEach(b => b.classList.remove("selected"));
  el.classList.add("selected");
}

// Carrinho (roda na carrinho.html)
function renderCarrinho() {
  const empty = document.getElementById("carrinho-vazio");
  const content = document.getElementById("carrinho-content");
  if (cart.length === 0) { empty.style.display = "block"; content.style.display = "none"; return; }
  empty.style.display = "none"; content.style.display = "block";
  const sub = getSubtotal(); const frete = getFrete();
  document.getElementById("frete-banner-cart").style.display = sub >= 200 ? "flex" : "none";
  document.getElementById("resumo-subtotal").textContent = fmtBRL(sub);
  document.getElementById("resumo-frete").textContent = frete === 0 ? "Grátis 🚚" : fmtBRL(frete);
  document.getElementById("resumo-total").textContent = fmtBRL(sub + frete);
  const tbody = document.getElementById("carrinho-tbody");
  tbody.innerHTML = cart.map((item, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td>
        <div class="cart-item-info">
          <div class="cart-item-img"><img src="${item.img}" alt="${item.nome}"></div>
          <div>
            <div class="cart-item-name">${item.nome}</div>
            <div class="cart-item-sub">Cor: ${item.cor === "#fff" ? "Branco" : item.cor === "#333" || item.cor === "#1a1a1a" ? "Preto" : item.cor === "#7B3F00" ? "Marrom" : item.cor === "#C4A882" ? "Nude" : item.cor} | Tam: ${item.tamanho}</div>
          </div>
        </div>
      </td>
      <td>
        <div class="cart-qty-ctrl">
          <button onclick="cartQty(${idx},-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="cartQty(${idx},1)">+</button>
        </div>
      </td>
      <td>${fmtBRL(item.preco)}</td>
      <td>${fmtBRL(item.preco * item.qty)}</td>
      <td><button class="btn-remove" onclick="cartRemove(${idx})">✕</button></td>
    </tr>`).join("");
  renderGrids();
}

function cartQty(idx, delta) {
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart();
  updateCartBadge(); renderCarrinho();
}
function cartRemove(idx) {
  cart.splice(idx, 1);
  saveCart();
  updateCartBadge(); renderCarrinho();
}

// Checkout (roda na checkout.html)
function renderCheckout() {
  const sub = getSubtotal(); const frete = getFrete();
  document.getElementById("checkout-subtotal").textContent = fmtBRL(sub);
  document.getElementById("checkout-frete").textContent = frete === 0 ? "Grátis 🚚" : fmtBRL(frete);
  document.getElementById("checkout-total").textContent = fmtBRL(sub + frete);
  const itemsEl = document.getElementById("checkout-resumo-items");
  itemsEl.innerHTML = cart.map(item => `
    <div class="resumo-produto">
      <img src="${item.img}" class="resumo-produto-img" alt="${item.nome}">
      <div class="resumo-produto-info">
        <strong>${item.nome}</strong>
        Tam: ${item.tamanho} | Qtd: ${item.qty}
      </div>
      <strong>${fmtBRL(item.preco * item.qty)}</strong>
    </div>`).join("");
}

function selectPag(el, tipo) {
  document.querySelectorAll(".pag-btn").forEach(b => b.classList.remove("selected"));
  el.classList.add("selected");
  document.getElementById("form-credito").style.display = tipo === "credito" ? "block" : "none";
  document.getElementById("form-boleto").style.display = tipo === "boleto" ? "block" : "none";
  document.getElementById("form-pix").style.display = tipo === "pix" ? "block" : "none";
}

function confirmarPagamento() {
  showToast("✅ Pagamento processado com sucesso!", "success");
  cart = [];
  saveCart();
  updateCartBadge();
  setTimeout(() => { location.href = "sucesso.html"; }, 1200);
}

// Toast
function showToast(msg, type = "") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "toast show " + type;
  setTimeout(() => t.className = "toast", 3000);
}

function toggleSearch() {
  showToast("🔍 Busca em desenvolvimento...");
}

// Init — cada página roda só a parte que precisa, de acordo com data-page do <body>
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  const page = document.body.dataset.page;
  if (page === "home") renderGrids();
  if (page === "produto") initProdutoPage();
  if (page === "carrinho") renderCarrinho();
  if (page === "checkout") renderCheckout();
});
