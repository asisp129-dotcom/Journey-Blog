// Welcome message when the homepage loads
window.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to My Journey Blog!");
});
/ Back to Top Button
const backToTop = document.getElementById("backToTop");

function toggleBackToTop() {
    if (backToTop) {
        backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
    }
}

window.addEventListener("scroll", toggleBackToTop);
toggleBackToTop();