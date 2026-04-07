/**
 * Btech Labs - Script Oficial v2.0
 * Organizado e Otimizado
 */

const $ = (q) => document.querySelector(q);
const $$ = (q) => Array.from(document.querySelectorAll(q));

// 1. Inicialização Geral
window.addEventListener('load', () => {
    $("#year").textContent = new Date().getFullYear();
    // Garante que tudo comece fechado e com scroll livre
    document.body.style.overflow = "auto";
    if ($("#modalBackdrop")) $("#modalBackdrop").style.display = "none";
    if ($("#projectModalBackdrop")) $("#projectModalBackdrop").style.display = "none";
});

// ==========================================================================
// 2. MENU MOBILE
// ==========================================================================
const menu = $("#menu");
const burger = $("#hamburger");

burger?.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("open");
});

// Fecha ao clicar em links ou fora do menu
document.addEventListener("click", (e) => {
    if (menu?.classList.contains("open") && !menu.contains(e.target)) {
        menu.classList.remove("open");
    }
});

$$("#menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// ==========================================================================
// 3. SCROLL SPY (Links Ativos)
// ==========================================================================
const sections = ["inicio", "servicos", "projetos", "processo", "sobre", "contato"]
    .map(id => document.getElementById(id)).filter(Boolean);

window.addEventListener("scroll", () => {
    const y = window.scrollY + 150;
    let current = "";
    sections.forEach(s => {
        if (s.offsetTop <= y) current = s.id;
    });
    $$("#menu a").forEach(l => {
        l.classList.toggle("active", l.getAttribute("href") === `#${current}`);
    });
});

// ==========================================================================
// 4. LÓGICA DE MODAIS (CONTATO E PROJETOS)
// ==========================================================================

// Função Universal para Abrir
function openModal(selector) {
    const el = document.querySelector(selector);
    if (el) {
        // Usa setProperty para vencer o !important do CSS
        el.style.setProperty('display', 'flex', 'important');
        el.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Trava o scroll
    }
}

// Função Única para Fechar TODOS os Modais
function closeAllModals() {
    const backdrops = document.querySelectorAll('.modal-backdrop, .pmodal-backdrop');
    backdrops.forEach(b => {
        b.style.setProperty('display', 'none', 'important');
        b.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "auto"; // Devolve o scroll
}

// Listeners de abertura
document.getElementById("btnOpenModal")?.addEventListener("click", () => openModal("#modalBackdrop"));
document.getElementById("btnOpenModal2")?.addEventListener("click", () => openModal("#modalBackdrop"));

// Listeners de fechamento (X e Botões Cancelar)
document.querySelectorAll('#btnCloseModal, #btnCloseProjectModal, #projectClose2').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
});

// Fechar ao clicar no fundo escuro
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('pmodal-backdrop')) {
        closeAllModals();
    }
});
// Listeners Projetos (Fechar)
["#btnCloseProjectModal", "#projectClose2"].forEach(sel => {
    $(sel)?.addEventListener("click", closeAllModals);
});

// Fechar no ESC ou clique fora
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });
$$(".modal-backdrop, .pmodal-backdrop").forEach(m => {
    m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); });
});

// ==========================================================================
// 5. CARROSSEL DE PROJETOS
// ==========================================================================
let gallery = [];
let idx = 0;

function updateCarousel() {
    const pImg = $("#pcImage");
    if (!gallery.length || !pImg) return;
    
    pImg.src = gallery[idx];
    $("#projectCarousel")?.classList.toggle("single", gallery.length <= 1);

    const pDots = $("#pcDots");
    pDots.innerHTML = "";
    if (gallery.length > 1) {
        gallery.forEach((_, i) => {
            const dot = document.createElement("button");
            dot.className = `pdot ${i === idx ? "active" : ""}`;
            dot.onclick = () => { idx = i; updateCarousel(); };
            pDots.appendChild(dot);
        });
    }
}

$$(".project-card").forEach(card => {
    card.onclick = (e) => {
        e.preventDefault();
        gallery = (card.dataset.images || "").split("|").map(s => s.trim()).filter(Boolean);
        idx = 0;

        $("#projectTitle").textContent = card.dataset.title || "Projeto";
        $("#projectDesc").textContent = card.dataset.desc || "";
        
        const ctaLink = card.dataset.cta || "#contato";
        $("#projectCta")?.setAttribute("href", ctaLink);

        updateCarousel();
        openModal("#projectModalBackdrop");
    };
});

$("#pcNext")?.addEventListener("click", () => { idx = (idx + 1) % gallery.length; updateCarousel(); });
$("#pcPrev")?.addEventListener("click", () => { idx = (idx - 1 + gallery.length) % gallery.length; updateCarousel(); });

// ==========================================================================
// 6. FORMULÁRIO E CHIPS
// ==========================================================================
$$(".qchip").forEach(chip => {
    chip.onclick = () => {
        $$(".qchip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        if ($("#tipo")) $("#tipo").value = chip.dataset.value || chip.textContent;
    };
});

$("#leadForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = `Olá Btech! Meu nome é ${$("#nome").value}. Quero um orçamento de ${$("#tipo").value}. Detalhes: ${$("#mensagem").value}`;
    window.open(`https://wa.me/5579996391981?text=${encodeURIComponent(text)}`, "_blank");
});

// ==========================================================================
// 7. ANIMAÇÃO REVEAL (Intersection Observer)
// ==========================================================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

$$(".card, section, .project-card, .step").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    revealObserver.observe(el);
});