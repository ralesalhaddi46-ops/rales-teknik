const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (!topBtn) return;
    if (window.scrollY > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

if (topBtn) {
    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.08
});

document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("fade");
    observer.observe(sec);
});
