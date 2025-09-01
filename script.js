// ==== Carrossel de Banners ====
const bannerCarousel = document.getElementById("bannerCarousel");
const bannerSlides = document.querySelectorAll(".carousel-slide");
let bannerIndex = 0;

function showBanner(index) {
  bannerCarousel.style.transform = `translateX(${-index * 100}vw)`;
}

document.getElementById("nextBanner").addEventListener("click", () => {
  bannerIndex = (bannerIndex + 1) % bannerSlides.length;
  showBanner(bannerIndex);
});

document.getElementById("prevBanner").addEventListener("click", () => {
  bannerIndex = (bannerIndex - 1 + bannerSlides.length) % bannerSlides.length;
  showBanner(bannerIndex);
});

// autoplay banners
setInterval(() => {
  bannerIndex = (bannerIndex + 1) % bannerSlides.length;
  showBanner(bannerIndex);
}, 4000);

// ==== Carrossel de Produtos ====
const produtosCarousel = document.getElementById("produtosCarousel");
document.getElementById("nextProdutos").addEventListener("click", () => {
  produtosCarousel.scrollBy({ left: 220, behavior: "smooth" });
});
document.getElementById("prevProdutos").addEventListener("click", () => {
  produtosCarousel.scrollBy({ left: -220, behavior: "smooth" });
});

// ==== Carrossel de Marcas ====
const marcasCarousel = document.getElementById("marcasCarousel");
document.getElementById("nextMarcas").addEventListener("click", () => {
  marcasCarousel.scrollBy({ left: 200, behavior: "smooth" });
});
document.getElementById("prevMarcas").addEventListener("click", () => {
  marcasCarousel.scrollBy({ left: -200, behavior: "smooth" });
});
    // ==== Menu Hambúrguer ====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
