// Smooth scroll for anything with data-scroll="sectionId"
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-scroll]");
  if (!link) return;

  e.preventDefault();

  const id = link.getAttribute("data-scroll");
  const section = document.getElementById(id);

  if (!section) return;

  section.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});