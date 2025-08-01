const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Contact form (just a demo)
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you for contacting me! I will reply soon.");
  this.reset();
});
