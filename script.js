const links = document.querySelectorAll("nav a");
const currentPage = window.location.pathname;

links.forEach(link => {
  if (link.getAttribute("href") === currentPage.split("/").pop()) {
    link.classList.add("active");
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const response = document.getElementById("form-response");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simple thank you message (can be replaced with Formspree logic)
      response.textContent = "Thank you! Your message has been sent.";
      response.style.color = "green";
      form.reset();
    });
  }

  // Highlight active nav link
  const links = document.querySelectorAll("nav a");
  const current = window.location.pathname.split("/").pop();

  links.forEach((link) => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
});
