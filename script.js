const topBtn = document.getElementById("topBtn");

function updateTopButtonVisibility() {
    if (!topBtn) return;
    const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;
    topBtn.style.display = currentScroll > 300 ? "block" : "none";
}

window.addEventListener("scroll", updateTopButtonVisibility, { passive: true });
window.addEventListener("load", updateTopButtonVisibility);

if (topBtn) {
    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const sections = Array.from(document.querySelectorAll("section"));

function revealVisibleSections() {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.92) {
            sec.classList.add("show");
        }
    });
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px -20px 0px"
        }
    );

    sections.forEach((sec) => {
        sec.classList.add("fade");
        observer.observe(sec);
    });

    revealVisibleSections();
    window.addEventListener("scroll", revealVisibleSections, { passive: true });
    window.addEventListener("resize", revealVisibleSections, { passive: true });
} else {
    sections.forEach((sec) => sec.classList.add("show"));
}
