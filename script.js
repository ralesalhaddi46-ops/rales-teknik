/* =====================================
   RALES TEKNIK - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // 1. TAHUN OTOMATIS DI FOOTER
  const tahun = document.getElementById("tahun");

  if (tahun) {
    tahun.textContent = new Date().getFullYear();
  }


  // 2. MENU NAVIGASI MOBILE
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });

    // Tutup menu setelah link diklik
    const navLinks = primaryNav.querySelectorAll("a");

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      });
    });

    // Tutup menu jika pengguna menekan Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        primaryNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
      }
    });
  }


  // 3. TOMBOL KEMBALI KE ATAS
  const topBtn = document.getElementById("topBtn");

  function updateTopButton() {
    if (!topBtn) return;

    if (window.scrollY > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  }

  window.addEventListener("scroll", updateTopButton, {
    passive: true
  });

  updateTopButton();

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // 4. ANIMASI SAAT BAGIAN HALAMAN MUNCUL
  const sections = document.querySelectorAll(".section");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      function (entries, observerInstance) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    sections.forEach(function (section) {
      section.classList.add("fade");
      observer.observe(section);
    });

  } else {

    sections.forEach(function (section) {
      section.classList.add("show");
    });

  }

});
