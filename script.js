const nav = document.getElementById("nav");
const menuToggle = document.querySelector(".menu-toggle");
const themeBtn = document.getElementById("themeBtn");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeBtn.textContent = dark ? "☀" : "☾";
  localStorage.setItem("portfolioTheme", dark ? "dark" : "light");
});

if (localStorage.getItem("portfolioTheme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀";
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

document.querySelectorAll(".disabled-link").forEach(link => {
  link.addEventListener("click", e => e.preventDefault());
});
