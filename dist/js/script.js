// hamburger
const hamMenu = document.querySelector(".ri-menu-line");
const menu = document.querySelector(".menu");
hamMenu.addEventListener("click", () => menu.classList.toggle("active"));
document.querySelectorAll(".menu a").forEach((a) => {
  a.addEventListener("click", () => menu.classList.remove("active"));
});

// navbar scroll state
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  if (window.scrollY > 30) menu.classList.remove("active");
});

// scroll reveal
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("in-view"), i * 80);
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);
revealEls.forEach((el) => io.observe(el));

// product filter
const btnProduk = document.querySelectorAll(".produk-box ul li");
const cardList = document.querySelectorAll(".produk-card");

btnProduk.forEach((data) => {
  data.onclick = () => {
    btnProduk.forEach((d) => (d.className = ""));
    data.className = "tombol";

    const btnText = data.textContent.trim();
    cardList.forEach((card) => {
      const match =
        card.getAttribute("data-filter") === btnText.toLowerCase() ||
        btnText === "All Produk";
      if (match) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  };
});
