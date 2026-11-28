// 1. MENU MOBILE ACESSÍVEL
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = navMenu.querySelectorAll("a");

function fecharMenu() {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
}

menuToggle.addEventListener("click", () => {
  const aberto = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(aberto));
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu de navegação" : "Abrir menu de navegação"
  );
});

navLinks.forEach((link) => {
  link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("open")) {
    fecharMenu();
    menuToggle.focus();
  }
});

// 2. ANIMAÇÃO DE ENTRADA AO ROLAR (SCROLL REVEAL)
const elementosReveal = document.querySelectorAll(".reveal");
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduzMovimento || !("IntersectionObserver" in window)) {
  elementosReveal.forEach((el) => el.classList.add("visible"));
} else {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementosReveal.forEach((el) => observador.observe(el));
}

// 3. VALIDAÇÃO ACESSÍVEL E UX DO FORMULÁRIO
const leadForm = document.getElementById("leadForm");
const submitBtn = document.getElementById("submitBtn");
const feedback = document.getElementById("feedback");

const campos = {
  nome: document.getElementById("nome"),
  email: document.getElementById("email"),
  area: document.getElementById("area"),
};

const erros = {
  nome: document.getElementById("erro-nome"),
  email: document.getElementById("erro-email"),
  area: document.getElementById("erro-area"),
};

function definirErro(campo, elementoErro, mensagem) {
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
  elementoErro.textContent = mensagem;
}

function validarFormulario() {
  let primeiroInvalido = null;

  if (campos.nome.value.trim().length < 3) {
    definirErro(campos.nome, erros.nome, "Informe seu nome completo (mínimo 3 letras).");
    primeiroInvalido = primeiroInvalido || campos.nome;
  } else {
    definirErro(campos.nome, erros.nome, "");
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(campos.email.value.trim())) {
    definirErro(campos.email, erros.email, "Digite um e-mail válido (ex.: nome@empresa.com).");
    primeiroInvalido = primeiroInvalido || campos.email;
  } else {
    definirErro(campos.email, erros.email, "");
  }

  if (!campos.area.value) {
    definirErro(campos.area, erros.area, "Selecione o tipo de solução desejada.");
    primeiroInvalido = primeiroInvalido || campos.area;
  } else {
    definirErro(campos.area, erros.area, "");
  }

  if (primeiroInvalido) {
    primeiroInvalido.focus();
    return false;
  }

  return true;
}

Object.keys(campos).forEach((chave) => {
  campos[chave].addEventListener("input", () => {
    if (campos[chave].getAttribute("aria-invalid") === "true") {
      definirErro(campos[chave], erros[chave], "");
    }
  });
});

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.style.display = "none";

  if (!validarFormulario()) return;

  const nome = campos.nome.value.trim();
  const area = campos.area.value;

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando solicitação...";

  setTimeout(() => {
    feedback.textContent = `Obrigado, ${nome}! Recebemos sua solicitação de diagnóstico para "${area}". Nossa equipe técnica entrará em contato em até 1 dia útil.`;
    feedback.style.display = "block";
    feedback.focus();

    leadForm.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "Solicitar Diagnóstico Gratuito";
  }, 600);
});

// 4. BOTÃO VOLTAR AO TOPO
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});