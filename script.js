const $ = (q) => document.querySelector(q);
      const $$ = (q) => Array.from(document.querySelectorAll(q));

      // Ano no footer
      $("#year").textContent = new Date().getFullYear();

      // Menu mobile
      const menu = $("#menu");
      const burger = $("#hamburger");
      burger?.addEventListener("click", () => {
        menu.classList.toggle("open");
      });
      // Fecha menu ao clicar
      $$("#menu a").forEach((a) =>
        a.addEventListener("click", () => menu.classList.remove("open"))
      );

      // Active link (scroll spy simples)
      const sections = ["inicio", "servicos", "projetos", "processo", "sobre", "contato"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const navLinks = $$("#menu a");
      const setActive = () => {
        const y = window.scrollY + 110; // offset do header
        let current = "inicio";
        for (const s of sections) {
          if (s.offsetTop <= y) current = s.id;
        }
        navLinks.forEach((l) => {
          const href = l.getAttribute("href") || "";
          l.classList.toggle("active", href === `#${current}`);
        });
      };
      window.addEventListener("scroll", setActive);
      window.addEventListener("load", setActive);

      // Modal
      const backdrop = $("#modalBackdrop");
      const openBtns = [$("#btnOpenModal"), $("#btnOpenModal2")].filter(Boolean);
      const closeBtn = $("#btnCloseModal");

      function openModal() {
        backdrop.style.display = "flex";
        backdrop.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        setTimeout(() => $("#mNome")?.focus(), 30);
      }
      function closeModal() {
        backdrop.style.display = "none";
        backdrop.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        $("#modalMsg").textContent = "";
        $("#modalForm").reset();
      }

      openBtns.forEach((b) => b.addEventListener("click", openModal));
      closeBtn.addEventListener("click", closeModal);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && backdrop.getAttribute("aria-hidden") === "false") closeModal();
      });

      // Form da página (mock)
      const leadForm = $("#leadForm");
      const formMsg = $("#formMsg");

      // Form do modal (mock)
      const modalForm = $("#modalForm");
      const modalMsg = $("#modalMsg");

      modalForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const n = $("#mNome").value.trim();
        const c = $("#mContato").value.trim();
        const r = $("#mResumo").value.trim();

        if (!n || !c || !r) {
          modalMsg.textContent = "Preencha tudo para enviar.";
          return;
        }

        modalMsg.textContent =
          "Enviado! (Demo) Próximo passo: integrar com WhatsApp/Email/CRM.";
        modalForm.reset();
      });

      // Efeito de revelação ao scroll (Scroll Reveal)
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Aplica o efeito em todos os cards e seções
document.querySelectorAll('.card, section').forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "all 0.6s ease-out";
  observer.observe(el);
});

// Form da página -> WhatsApp (real)
const WHATS_NUMBER = "5579996391981"; // <-- troque pelo seu (DDI+DDD+numero, sem + e sem espaços)

leadForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = $("#nome")?.value?.trim();
  const email = $("#email")?.value?.trim();
  const tipo = $("#tipo")?.value?.trim();
  const mensagem = $("#mensagem")?.value?.trim();

  if (!nome || !email || !tipo) {
    formMsg.textContent = "Preencha nome, email e o tipo de projeto.";
    return;
  }

  const text =
`Olá! Quero um orçamento com a Btech.

Nome: ${nome}
Email: ${email}
Preciso de: ${tipo}
Resumo: ${mensagem || "—"}`;

  const url = `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank", "noopener,noreferrer");

  // opcional: limpa o form
  leadForm.reset();
});

// Chips rápidos no contato
const chips = document.querySelectorAll(".qchip");
const tipoInput = document.querySelector("#tipo");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    if (tipoInput) tipoInput.value = chip.dataset.value || chip.textContent.trim();
    tipoInput?.focus();
  });
});

// ===== Projects modal + optional carousel =====
const projectCards = Array.from(document.querySelectorAll(".project-card"));

const pBackdrop = document.getElementById("projectModalBackdrop");
const pCloseBtn = document.getElementById("btnCloseProjectModal");
const pCloseBtn2 = document.getElementById("projectClose2");

const pTitle = document.getElementById("projectTitle");
const pDesc = document.getElementById("projectDesc");
const pCta = document.getElementById("projectCta");

const pCarousel = document.getElementById("projectCarousel");
const pImg = document.getElementById("pcImage");
const pDots = document.getElementById("pcDots");
const pPrev = document.getElementById("pcPrev");
const pNext = document.getElementById("pcNext");

let gallery = [];
let idx = 0;

function openProjectModal({ title, desc, images, cta }) {
  gallery = (images || []).filter(Boolean);
  idx = 0;

  pTitle.textContent = title || "Projeto";
  pDesc.textContent = desc || "";

  if (cta) {
    pCta.style.display = "";
    pCta.setAttribute("href", cta);
  } else {
    pCta.style.display = "none";
  }

  // Setup carousel
  renderCarousel();

  pBackdrop.style.display = "flex";
  pBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  pBackdrop.style.display = "none";
  pBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderCarousel() {
  // Single image mode
  if (gallery.length <= 1) {
    pCarousel.classList.add("single");
  } else {
    pCarousel.classList.remove("single");
  }

  const current = gallery[idx] || "";
  pImg.src = current;
  pImg.alt = pTitle.textContent ? `Imagem do projeto: ${pTitle.textContent}` : "Imagem do projeto";

  // Dots
  pDots.innerHTML = "";
  if (gallery.length > 1) {
    gallery.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "pdot" + (i === idx ? " active" : "");
      dot.setAttribute("aria-label", `Ir para imagem ${i + 1}`);
      dot.addEventListener("click", () => {
        idx = i;
        renderCarousel();
      });
      pDots.appendChild(dot);
    });
  }
}

function nextImage() {
  if (gallery.length <= 1) return;
  idx = (idx + 1) % gallery.length;
  renderCarousel();
}

function prevImage() {
  if (gallery.length <= 1) return;
  idx = (idx - 1 + gallery.length) % gallery.length;
  renderCarousel();
}

// Click cards
projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.dataset.title;
    const desc = card.dataset.desc;
    const images = (card.dataset.images || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);

    const cta = card.dataset.cta || "";

    openProjectModal({ title, desc, images, cta });
  });
});

// Modal close handlers
pCloseBtn?.addEventListener("click", closeProjectModal);
pCloseBtn2?.addEventListener("click", closeProjectModal);

pBackdrop?.addEventListener("click", (e) => {
  if (e.target === pBackdrop) closeProjectModal();
});

// Carousel buttons
pNext?.addEventListener("click", nextImage);
pPrev?.addEventListener("click", prevImage);

// Keyboard support
window.addEventListener("keydown", (e) => {
  if (!pBackdrop || pBackdrop.getAttribute("aria-hidden") === "true") return;

  if (e.key === "Escape") closeProjectModal();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});

