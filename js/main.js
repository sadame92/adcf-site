(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const search = document.querySelector("[data-search]");
  const list = document.querySelector("[data-search-list]");
  const empty = document.querySelector("[data-empty]");
  if (search && list) {
    search.addEventListener("input", () => {
      const term = search.value.trim().toLocaleLowerCase("fr");
      let visible = 0;
      list.querySelectorAll(".news-card").forEach(card => {
        const match = card.textContent.toLocaleLowerCase("fr").includes(term);
        card.hidden = !match;
        if (match) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  }

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent(data.get("subject"));
      const body = encodeURIComponent(
        `Nom : ${data.get("name")}\nEmail : ${data.get("email")}\n\n${data.get("message")}`
      );
      const note = form.querySelector("[data-form-note]");
      if (note) note.textContent = "Votre application de messagerie va s’ouvrir avec le message prérempli. Vérifiez-le avant de l’envoyer.";
      window.location.href = `mailto:ngadcf@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();