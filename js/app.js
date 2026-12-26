document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        productCards.forEach((card) => {
          const shouldShow = category === "all" || card.dataset.category === category;
          card.classList.toggle("hidden", !shouldShow);
        });
      });
    });
  }

  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !email || !message) {
        formMessage.textContent = "يرجى تعبئة جميع الحقول المطلوبة.";
        formMessage.className = "form-message error";
        return;
      }

      if (!emailValid) {
        formMessage.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
        formMessage.className = "form-message error";
        return;
      }

      formMessage.textContent = `شكراً لكِ يا ${name}، تم استلام رسالتك لدى محمصة أصالة.`;
      formMessage.className = "form-message success";
      contactForm.reset();
    });
  }
});
