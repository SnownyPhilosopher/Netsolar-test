// Minimal JS: smooth scroll + year. Because we’re not trying to build a space program here.

document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for on-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const yOffset = -70; // account for sticky navbar
    const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  });
});
