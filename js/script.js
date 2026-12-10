/* =========================================================
   Farol Digital - Interações e validações
   Projeto Final - Etapa III - Desenvolvimento de Sistemas Web I
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenu();
  iniciarCabecalho();
  iniciarLinkAtivo();
  iniciarModelos();
  iniciarPlanos();
  iniciarFormulario();
  document.getElementById("ano-atual").textContent = new Date().getFullYear();
});

/* ---------- Menu no celular (RF09, RNF10) ---------- */
function iniciarMenu() {
  const botao = document.getElementById("menu-botao");
  const menu = document.getElementById("menu-principal");

  function alternarMenu(abrir) {
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("menu--aberto", abrir);
  }

  botao.addEventListener("click", () => {
    alternarMenu(botao.getAttribute("aria-expanded") !== "true");
  });

  // Fecha o menu ao escolher uma seção
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => alternarMenu(false));
  });

  // Fecha com a tecla Esc e devolve o foco ao botão
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("menu--aberto")) {
      alternarMenu(false);
      botao.focus();
    }
  });
}

/* ---------- Sombra no cabeçalho ao rolar ---------- */
function iniciarCabecalho() {
  const cabecalho = document.getElementById("cabecalho");
  const atualizar = () => cabecalho.classList.toggle("cabecalho--rolado", window.scrollY > 10);
  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
}

/* ---------- Destaca no menu a seção visível ---------- */
function iniciarLinkAtivo() {
  if (!("IntersectionObserver" in window)) return;

  const links = document.querySelectorAll(".menu__link");
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      links.forEach((link) => {
        const ativo = link.getAttribute("href") === "#" + entrada.target.id;
        link.classList.toggle("menu__link--ativo", ativo);
        if (ativo) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main section[id]").forEach((secao) => observador.observe(secao));
}

/* ---------- Prévia dos modelos por segmento (RF03) ---------- */
const MODELOS = {
  salao: {
    segmento: "Salão de Beleza",
    negocio: "Studio Bella",
    frase: "Cabelo, unhas e maquiagem com hora marcada.",
    cor: "#B0477A",
    secoes: ["Serviços e tabela de preços", "Galeria de trabalhos", "Agendamento pelo WhatsApp", "Endereço e horário de funcionamento"],
    cta: "Agendar horário"
  },
  clinica: {
    segmento: "Clínica",
    negocio: "Clínica Vida Plena",
    frase: "Cuidado com a sua saúde perto de você.",
    cor: "#1F7A8C",
    secoes: ["Especialidades atendidas", "Equipe de profissionais", "Convênios aceitos", "Marcação de consulta"],
    cta: "Marcar consulta"
  },
  academia: {
    segmento: "Academia",
    negocio: "Academia Força Total",
    frase: "Treine com acompanhamento e resultados reais.",
    cor: "#C2410C",
    secoes: ["Modalidades e horários das aulas", "Planos mensais", "Estrutura e equipamentos", "Aula experimental gratuita"],
    cta: "Agendar aula experimental"
  },
  autoescola: {
    segmento: "Autoescola",
    negocio: "Autoescola Via Certa",
    frase: "Sua habilitação com segurança e tranquilidade.",
    cor: "#1B3358",
    secoes: ["Categorias A, B e AB", "Etapas do processo de habilitação", "Pacotes de aulas práticas", "Depoimentos de alunos"],
    cta: "Quero me matricular"
  },
  tatuagem: {
    segmento: "Estúdio de Tatuagem",
    negocio: "Tinta Norte Tattoo",
    frase: "Arte autoral na sua pele, com biossegurança.",
    cor: "#27272A",
    secoes: ["Portfólio dos tatuadores", "Estilos realizados", "Cuidados antes e depois", "Orçamento pelo WhatsApp"],
    cta: "Pedir orçamento"
  }
};

function iniciarModelos() {
  const modal = document.getElementById("modal-modelo");
  const titulo = document.getElementById("modal-titulo");
  const corpo = document.getElementById("modal-corpo");
  const fechar = document.getElementById("modal-fechar");
  let botaoOrigem = null;

  document.querySelectorAll("[data-modelo]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const modelo = MODELOS[botao.dataset.modelo];
      if (!modelo) return;
      botaoOrigem = botao;

      titulo.textContent = "Modelo: " + modelo.segmento;
      corpo.innerHTML = `
        <div class="previa" aria-label="Prévia ilustrativa da página">
          <div class="previa__topo" style="background:${modelo.cor}">
            <h3>${modelo.negocio}</h3>
            <p>${modelo.frase}</p>
          </div>
          <ul class="previa__lista">
            ${modelo.secoes.map((s) => `<li><svg aria-hidden="true"><use href="#icone-check"/></svg>${s}</li>`).join("")}
          </ul>
          <p class="previa__cta" style="background:${modelo.cor}">${modelo.cta}</p>
        </div>
        <p class="modal__texto">Exemplo ilustrativo. Cada página é personalizada com as cores, fotos e informações do seu negócio.</p>
        <a class="botao botao--amarelo botao--largo" href="#contato" data-segmento="${modelo.segmento}">Quero uma página assim</a>
      `;

      corpo.querySelector("[data-segmento]").addEventListener("click", (evento) => {
        selecionarNegocio(evento.currentTarget.dataset.segmento);
        modal.close();
      });

      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
      fechar.focus();
    });
  });

  fechar.addEventListener("click", () => modal.close());

  // Fecha ao clicar fora da janela
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) modal.close();
  });

  // Devolve o foco para o botão que abriu a janela
  modal.addEventListener("close", () => {
    if (botaoOrigem) botaoOrigem.focus({ preventScroll: true });
  });
}

/* Preenche o tipo de negócio no formulário a partir do modelo escolhido */
function selecionarNegocio(segmento) {
  const select = document.getElementById("negocio");
  const opcao = Array.from(select.options).find(
    (o) => o.text.toLowerCase() === segmento.toLowerCase()
  );
  if (opcao) select.value = opcao.value;
}

/* ---------- Botões "Solicitar plano" (RF04) ---------- */
function iniciarPlanos() {
  const aviso = document.getElementById("plano-escolhido");
  const campoPlano = document.getElementById("campo-plano");

  document.querySelectorAll("[data-plano]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const plano = botao.dataset.plano;
      campoPlano.value = plano;
      aviso.textContent = "Plano de interesse: " + plano;
      aviso.hidden = false;
      // Leva o foco ao primeiro campo depois da rolagem
      setTimeout(() => document.getElementById("nome").focus({ preventScroll: true }), 400);
    });
  });
}

/* ---------- Formulário de contato (RF05, RF06) ---------- */
const REGRAS = {
  nome: (valor) => {
    if (!valor) return "Informe seu nome.";
    if (valor.length < 3) return "Digite pelo menos 3 letras.";
    return "";
  },
  email: (valor) => {
    if (!valor) return "Informe seu e-mail.";
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formato.test(valor)) return "E-mail inválido. Ex.: nome@email.com";
    return "";
  },
  whatsapp: (valor) => {
    const numeros = valor.replace(/\D/g, "");
    if (!numeros) return "Informe seu WhatsApp.";
    if (numeros.length < 10 || numeros.length > 11) return "Digite o número com DDD.";
    return "";
  },
  negocio: (valor) => (valor ? "" : "Selecione o tipo de negócio.")
};

function iniciarFormulario() {
  const formulario = document.getElementById("formulario-contato");
  const sucesso = document.getElementById("formulario-sucesso");
  const whatsapp = document.getElementById("whatsapp");

  // Máscara simples para o telefone: (00) 00000-0000
  whatsapp.addEventListener("input", () => {
    whatsapp.value = formatarTelefone(whatsapp.value);
  });

  // Valida cada campo ao sair dele e corrige a mensagem enquanto digita
  Object.keys(REGRAS).forEach((nomeCampo) => {
    const campo = formulario.elements[nomeCampo];
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (campo.getAttribute("aria-invalid") === "true") validarCampo(campo);
    });
    campo.addEventListener("change", () => {
      if (campo.getAttribute("aria-invalid") === "true") validarCampo(campo);
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    sucesso.hidden = true;

    const campos = Object.keys(REGRAS).map((nome) => formulario.elements[nome]);
    const invalidos = campos.filter((campo) => !validarCampo(campo));

    if (invalidos.length > 0) {
      invalidos[0].focus();
      return;
    }

    // Sem back-end no escopo do projeto: o pedido segue para o WhatsApp da
    // Farol Digital com os dados preenchidos e os detalhes do plano escolhido.
    const dados = {
      nome: formulario.elements.nome.value.trim(),
      email: formulario.elements.email.value.trim(),
      whatsapp: formulario.elements.whatsapp.value.trim(),
      negocio: formulario.elements.negocio.value,
      plano: formulario.elements.plano.value
    };
    const linkWhatsApp = montarLinkWhatsApp(dados);

    // Abre o WhatsApp em nova aba (o clique em "Enviar" permite abrir a janela)
    const janela = window.open(linkWhatsApp, "_blank", "noopener");

    const primeiroNome = dados.nome.split(" ")[0];
    sucesso.textContent = `Obrigado, ${primeiroNome}! Abrimos o WhatsApp com o seu pedido de orçamento. É só tocar em enviar na conversa. `;
    const link = document.createElement("a");
    link.href = linkWhatsApp;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = janela ? "Não abriu? Clique aqui." : "Clique aqui para abrir o WhatsApp.";
    sucesso.appendChild(link);
    sucesso.hidden = false;
    sucesso.focus();

    formulario.reset();
    document.getElementById("plano-escolhido").hidden = true;
    campos.forEach(limparErro);
  });
}

/* ---------- Mensagem de orçamento para o WhatsApp (RF07) ---------- */
const WHATSAPP_FAROL = "5551993216670";

/* Lê nome, preço e itens do plano direto do cartão na seção de planos */
function detalharPlano(nomePlano) {
  const botao = Array.from(document.querySelectorAll("[data-plano]"))
    .find((b) => b.dataset.plano === nomePlano);
  const cartao = botao && botao.closest(".plano");
  if (!cartao) return null;

  const preco = cartao.querySelector(".plano__preco").textContent.replace(/\s+/g, " ").trim();
  const itens = Array.from(cartao.querySelectorAll(".plano__itens li"))
    .map((li) => li.textContent.trim());
  return { nome: nomePlano, preco, itens };
}

function montarLinkWhatsApp(dados) {
  const linhas = [
    "Olá, Farol Digital! Gostaria de um orçamento.",
    "",
    "*Nome:* " + dados.nome,
    "*E-mail:* " + dados.email,
    "*WhatsApp:* " + dados.whatsapp,
    "*Tipo de negócio:* " + dados.negocio
  ];

  const plano = detalharPlano(dados.plano);
  if (plano) {
    linhas.push("", "*Plano de interesse:* " + plano.nome + " (" + plano.preco + ")");
    plano.itens.forEach((item) => linhas.push("- " + item));
    linhas.push("", "Podem me apresentar todos os detalhes do plano?");
  } else {
    linhas.push("", "Ainda não escolhi um plano. Podem me apresentar as opções?");
  }

  return "https://wa.me/" + WHATSAPP_FAROL + "?text=" + encodeURIComponent(linhas.join("\n"));
}

function validarCampo(campo) {
  const mensagem = REGRAS[campo.name](campo.value.trim());
  const erro = document.getElementById("erro-" + campo.name);
  const grupo = campo.closest(".campo");

  erro.textContent = mensagem;
  grupo.classList.toggle("campo--erro", Boolean(mensagem));
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
  return !mensagem;
}

function limparErro(campo) {
  document.getElementById("erro-" + campo.name).textContent = "";
  campo.closest(".campo").classList.remove("campo--erro");
  campo.removeAttribute("aria-invalid");
}

function formatarTelefone(valor) {
  const n = valor.replace(/\D/g, "").slice(0, 11);
  if (n.length <= 2) return n.length ? `(${n}` : "";
  if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
}
