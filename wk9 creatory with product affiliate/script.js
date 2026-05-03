// Switch sections (single-page behavior)
function showSection(id) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

// Read data attributes (product price)
document.querySelectorAll('.product').forEach(item => {
  console.log("Product price:", item.dataset.price);
});

// Scroll behavior (show/hide button)
window.onscroll = function () {
  const btn = document.getElementById("topBtn");

  if (window.scrollY > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}