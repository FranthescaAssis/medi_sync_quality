// =========================
// ÍCONE DE NOTIFICAÇÕES
// =========================
document.querySelectorAll(".notificacao").forEach((icone) => {
  icone.addEventListener("click", function () {
    const jaAberto = document.getElementById("painel-notificacoes");
    if (jaAberto) {
      jaAberto.remove();
      return;
    }

    const painel = document.createElement("div");
    painel.id = "painel-notificacoes";
    painel.style.cssText = `
      position: fixed; top: 65px; right: 80px; width: 320px;
      background: white; border-radius: 12px; padding: 16px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15); z-index: 999;
      border: 1px solid #dfe9e7;
    `;
    painel.innerHTML = `
      <h3 style="color:#08826f; margin-bottom:12px;">Notificações</h3>
      <div style="background:#dfe9e7;border-radius:8px;padding:10px;margin-bottom:8px;">
        <strong style="color:#006f5d;">Consulta Confirmada</strong>
        <p style="font-size:13px;margin:4px 0;">Você tem uma consulta amanhã às <strong>10h</strong>.</p>
        <span style="font-size:12px;color:#6c757d;">Há 2 dias</span>
      </div>
      <div style="background:#ffe5e5;border-radius:8px;padding:10px;margin-bottom:8px;">
        <strong style="color:#d9534f;">Consulta Cancelada</strong>
        <p style="font-size:13px;margin:4px 0;">Sua consulta com Dr. Marcos foi cancelada.</p>
        <span style="font-size:12px;color:#6c757d;">Há 5 dias</span>
      </div>
      <div style="background:#dfe9e7;border-radius:8px;padding:10px;">
        <strong style="color:#006f5d;">Consulta Confirmada</strong>
        <p style="font-size:13px;margin:4px 0;">Consulta agendada para 18 de maio às <strong>14h</strong>.</p>
        <span style="font-size:12px;color:#6c757d;">Há 2 dias</span>
      </div>
    `;
    document.body.appendChild(painel);

    document.addEventListener("click", function fechar(e) {
      if (!painel.contains(e.target) && !icone.contains(e.target)) {
        painel.remove();
        document.removeEventListener("click", fechar);
      }
    });
  });
});

// =========================
// SETAS DAS CONSULTAS (HOME)
// =========================
document.querySelectorAll(".seta").forEach((seta) => {
  seta.addEventListener("click", function () {
    window.location.href = "Consultas.html";
  });
});

// =========================
// BOTÕES AGENDAR (CARDS MÉDICO)
// =========================
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-agendar")) {
    const card = e.target.closest(".card-profissional");
    const nomeMedico = card ? card.querySelector(".nome-medico, p")?.textContent : "médico";
    const confirmado = confirm(`Deseja agendar uma consulta com ${nomeMedico.trim()}?`);
    if (confirmado) {
      alert("Consulta agendada com sucesso! Você receberá uma confirmação em breve.");
    }
  }

  // =========================
  // BOTÃO CANCELAR CONSULTA
  // =========================
  if (e.target.classList.contains("btn-acao")) {
    const card = e.target.closest(".card-consulta");
    const nomeMedico = card ? card.querySelector(".nome")?.textContent : "médico";
    const confirmado = confirm(`Tem certeza que deseja cancelar a consulta com ${nomeMedico?.trim()}?`);
    if (confirmado) {
      card.style.opacity = "0.5";
      card.querySelector(".status").textContent = "Cancelada";
      card.querySelector(".status").className = "status cancelada";
      e.target.textContent = "Cancelada";
      e.target.disabled = true;
    }
  }

  // =========================
  // BOTÃO VER DETALHES
  // =========================
  if (e.target.classList.contains("btn-detalhe")) {
    const card = e.target.closest(".card-consulta");
    const nome = card?.querySelector(".nome")?.textContent || "";
    const especialidade = card?.querySelector(".especialidade")?.textContent || "";
    const dia = card?.querySelector(".dia")?.textContent || "";
    const mes = card?.querySelector(".mes-consulta")?.textContent || "";
    alert(`📋 Detalhes da Consulta\n\nMédico: ${nome.trim()}\nEspecialidade: ${especialidade.trim()}\nData: ${dia.trim()} ${mes.trim()}`);
  }
});

// =========================
// BOTÃO ALTERAR SENHA (PERFIL)
// =========================
const btnAlterarSenha = document.getElementById("btn-alterar-senha");
const formSenha = document.getElementById("form-senha");
const btnConfirmarSenha = document.getElementById("btn-confirmar-senha");
const erroSenha = document.getElementById("erro-senha");
const msgSenhaOk = document.getElementById("msg-senha-ok");

if (btnAlterarSenha) {
  btnAlterarSenha.addEventListener("click", function () {
    const visivel = formSenha.style.display === "flex";
    formSenha.style.display = visivel ? "none" : "flex";
    msgSenhaOk.style.display = "none";
    erroSenha.style.display = "none";
  });
}

if (btnConfirmarSenha) {
  btnConfirmarSenha.addEventListener("click", function () {
    const nova = document.getElementById("nova-senha").value;
    const confirmar = document.getElementById("confirmar-nova-senha").value;

    erroSenha.style.display = "none";

    if (nova.length < 6) {
      erroSenha.textContent = "A senha deve ter pelo menos 6 caracteres.";
      erroSenha.style.display = "block";
      return;
    }
    if (nova !== confirmar) {
      erroSenha.textContent = "As senhas não coincidem.";
      erroSenha.style.display = "block";
      return;
    }

    formSenha.style.display = "none";
    document.getElementById("nova-senha").value = "";
    document.getElementById("confirmar-nova-senha").value = "";
    msgSenhaOk.style.display = "block";
    setTimeout(() => { msgSenhaOk.style.display = "none"; }, 3000);
  });
}

// =========================
// BOTÃO SALVAR (PERFIL)
// =========================
const btnSalvarPerfil = document.getElementById("btn-salvar-perfil");
const msgSalvoOk = document.getElementById("msg-salvo-ok");

if (btnSalvarPerfil) {
  btnSalvarPerfil.addEventListener("click", function () {
    msgSalvoOk.style.display = "block";
    btnSalvarPerfil.textContent = "Salvo ✓";
    btnSalvarPerfil.style.backgroundColor = "#006f5d";
    setTimeout(() => {
      msgSalvoOk.style.display = "none";
      btnSalvarPerfil.textContent = "Salvar";
      btnSalvarPerfil.style.backgroundColor = "";
    }, 3000);
  });
}



// =========================
// VALIDAÇÃO LOGIN
// =========================
const formLogin = document.querySelector(".form_singin form");

if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email");
    const senha = document.getElementById("senha");
    const erroLogin = document.getElementById("erro-login");

    if (erroLogin) erroLogin.style.display = "none";

    const mostrarErro = (msg) => {
      if (erroLogin) {
        erroLogin.textContent = msg;
        erroLogin.style.display = "block";
      }
    };

    if (!email || email.value.trim() === "") {
      mostrarErro("Por favor, informe seu e-mail.");
      email && email.focus();
      return;
    }

    if (!senha || senha.value.trim() === "") {
      mostrarErro("Por favor, informe sua senha.");
      senha && senha.focus();
      return;
    }

    window.location.href = "Home.html";
  });
}

// =========================
// VALIDAÇÃO CADASTRO
// =========================
const formCadastro = document.querySelector("form[action='Home.html']");

if (formCadastro) {
  formCadastro.addEventListener("submit", function (e) {
    e.preventDefault();

    const senha = document.getElementById("senha");
    const confirmarSenha = document.getElementById("confirmar-senha");
    const aceitar = document.getElementById("aceitar");
    const erroCadastro = document.getElementById("erro-cadastro");

    const mostrarErro = (msg) => {
      if (erroCadastro) {
        erroCadastro.textContent = msg;
        erroCadastro.style.display = "block";
      }
    };

    if (erroCadastro) erroCadastro.style.display = "none";

    if (aceitar && !aceitar.checked) {
      mostrarErro("Você precisa aceitar os Termos de Uso e a Política de Privacidade.");
      aceitar.focus();
      return;
    }

    if (senha && senha.value.length < 6) {
      mostrarErro("A senha deve ter pelo menos 6 caracteres.");
      senha.focus();
      return;
    }

    if (senha && confirmarSenha && senha.value !== confirmarSenha.value) {
      mostrarErro("As senhas não coincidem. Por favor, verifique.");
      confirmarSenha.focus();
      return;
    }

    window.location.href = "Home.html";
  });
}

// =========================
// CPF
// =========================
const campoCpf = document.getElementById("cpf");

if (campoCpf) {
  campoCpf.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    if (valor.length > 11) valor = valor.slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    e.target.value = valor;
  });
}

// =========================
// TELEFONE
// =========================
const campoTelefone = document.getElementById("telefone");

if (campoTelefone) {
  campoTelefone.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    if (valor.length > 11) valor = valor.slice(0, 11);

    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    e.target.value = valor;
  });
}

// =========================
// BOTÃO IR PARA AGENDAR
// =========================
function irParaConsulta() {
  window.location.href = "Agendar.html";
}
// =========================
// BOTÃO IR PARA HISTORICO
// =========================
function irParaHistorico() {
  window.location.href = "Historico.html";
}

// =========================
// BOTÃO IR PARA PERFIL
// =========================
function irParaPerfil() {
  window.location.href = "Perfil.html";
}
// =========================
// DADOS MÉDICOS
// =========================
const medicos = [
  {
    nome: "Dr. João Silva",
    especialidade: "Cardiologista",
    plano: "Unimed",
    avaliacao: 4.8,
  },
  {
    nome: "Dra. Maria",
    especialidade: "Psicologia",
    plano: "Amil",
    avaliacao: 4.9,
  },
  {
    nome: "Carlos Rodrigues",
    especialidade: "Pediatra",
    plano: "Hapvida",
    avaliacao: 4.8,
  },
  {
    nome: "Geovanna Maria",
    especialidade: "Ginecologia",
    plano: "Bradesco Saúde",
    avaliacao: 4.2,
  },
];

// =========================
// NORMALIZAÇÃO
// =========================
function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function normalizarEspecialidade(texto) {
  const valor = normalizarTexto(texto);

  if (valor === "cardiologia") return "cardiologista";
  if (valor === "psicologia") return "psicologia";
  if (valor === "pediatria") return "pediatra";
  if (valor === "ginecologia") return "ginecologista";
  if (valor === "clinico-geral" || valor === "clinico geral") return "clinico geral";
  if (valor === "dermatologia") return "dermatologista";

  return valor;
}

// =========================
// FORM AGENDAMENTO
// =========================
const formAgendamento = document.querySelector(".form-agendamento");

if (formAgendamento) {
  formAgendamento.addEventListener("submit", function (e) {
    e.preventDefault();

    const campoNome = document.getElementById("nome");
    const campoEspecialidade = document.getElementById("especialidade");
    const campoPlano = document.getElementById("plano-saude");

    const nome = campoNome ? normalizarTexto(campoNome.value) : "";
    const especialidade = campoEspecialidade ? campoEspecialidade.value : "";
    const plano = campoPlano ? campoPlano.value : "";

    filtrarMedicos(nome, especialidade, plano);
  });
}

// =========================
// FILTRO MÉDICOS
// =========================
function filtrarMedicos(nome, especialidade, plano) {
  const filtrados = medicos.filter((medico) => {
    return (
      (nome === "" || normalizarTexto(medico.nome).includes(nome)) &&
      (especialidade === "" ||
        normalizarEspecialidade(medico.especialidade) ===
          normalizarEspecialidade(especialidade)) &&
      (plano === "" || normalizarTexto(medico.plano) === normalizarTexto(plano))
    );
  });

  mostrarMedicos(filtrados);
}

// =========================
// MOSTRAR MÉDICOS
// =========================
function mostrarMedicos(lista) {
  const container = document.querySelector(".grid-medicos");
  const estado = document.querySelector(".estado-vazio");

  if (!container || !estado) return;

  container.innerHTML = "";

  if (lista.length === 0) {
    estado.style.display = "flex";
    estado.innerHTML = `
      <span class="material-symbols-outlined pesquisa">search_off</span>
      <div class="texto-vazio">
        <p>Nenhum profissional encontrado</p>
        <span>Tente ajustar os filtros</span>
      </div>
    `;
    return;
  }

  estado.style.display = "none";

  lista.forEach((medico) => {
    container.innerHTML += `
      <div class="card-profissional">
        <span class="material-symbols-outlined foto">person</span>

        <div class="conteudo">
          <div class="info">
            <p class="nome-medico">${medico.nome}</p>
            <p>${medico.especialidade}</p>
            <p>⭐ ${medico.avaliacao}</p>
          </div>

          <button class="btn-agendar">Agendar</button>
        </div>
      </div>
    `;
  });
}

// =========================
// HISTÓRICO
// =========================
const eventos = [
  {
    tipo: "consulta",
    titulo: "Consulta com Dr. João Silva – Cardiologista",
    data: "2026-04-12",
    descricao: "Queixa: dor no peito ao caminhar",
    local: "Hospital Vida Centro",
  },
  {
    tipo: "exame",
    titulo: "Hemograma Completo",
    data: "2026-03-28",
    descricao: "Resultado disponível para download",
    local: "Laboratório Saúde+",
  },
  {
    tipo: "medicamento",
    titulo: "Losartana – 50mg",
    data: "2026-01-20",
    descricao: "Tomar 1x ao dia, às 18h",
    local: "-",
  },
];

// =========================
// FORM HISTÓRICO
// =========================
const formHistorico = document.querySelector(".form-historico");

if (formHistorico) {
  formHistorico.addEventListener("submit", function (e) {
    e.preventDefault();

    const campoTipo = document.getElementById("evento");
    const campoPeriodo = document.getElementById("periodo");
    const tipo = campoTipo ? campoTipo.value : "";
    const periodo = campoPeriodo ? campoPeriodo.value : "";

    aplicarFiltro(tipo, periodo);
  });
}

// =========================
// FILTRO HISTÓRICO
// =========================
function aplicarFiltro(tipo, periodo) {
  let filtrados = eventos;

  if (tipo !== "") {
    filtrados = filtrados.filter((e) => e.tipo === tipo);
  }

  if (periodo !== "") {
    const hoje = new Date();
    const limiteDias = Number(periodo);

    filtrados = filtrados.filter((e) => {
      const dataEvento = new Date(e.data);
      const diff = (hoje - dataEvento) / (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= limiteDias;
    });
  }

  mostrarEventos(filtrados);
}

// =========================
// MOSTRAR HISTÓRICO
// =========================
function mostrarEventos(lista) {
  const container = document.querySelector(".lista-eventos");

  if (!container) return;

  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum evento encontrado</p>";
    return;
  }

  lista.forEach((evento) => {
    container.innerHTML += `
      <div class="card-evento">
        <span class="material-symbols-outlined icone">
          ${iconePorTipo(evento.tipo)}
        </span>

        <div class="info">
          <p><strong>${evento.titulo}</strong></p>
          <p>${formatarDataCompleta(evento.data)}</p>
          <p>${evento.descricao}</p>
          <p>${evento.local}</p>
        </div>
      </div>
    `;
  });
}

// =========================
// UTILIDADES
// =========================
function iconePorTipo(tipo) {
  if (tipo === "consulta") return "stethoscope";
  if (tipo === "exame") return "biotech";
  if (tipo === "medicamento") return "medication";
}

function formatarData(data) {
  const d = new Date(data);

  const dia = String(d.getDate()).padStart(2, "0");

  const meses = [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ];

  const mes = meses[d.getMonth()];

  return `${dia} ${mes}`;
}

function formatarDataCompleta(data) {
  return new Date(data).toLocaleDateString("pt-BR");
}

// =========================
// AUTO LOAD HISTÓRICO
// =========================
if (document.querySelector(".lista-eventos")) {
  mostrarEventos(eventos);
}

// =========================
//  CONSULTAS
// =========================
const consultas = [
  {
    nome: "Dr. João Vitor",
    especialidade: "Cardiologista",
    status: "Agendada",
    data: "2026-04-22",
  },
  {
    nome: "Dra. Geovanna Maria",
    especialidade: "Ginecologista",
    status: "Cancelada",
    data: "2026-05-01",
  },
  {
    nome: "Dr. Carlos Rodrigues",
    especialidade: "Pediatra",
    status: "Realizada",
    data: "2026-06-15",
  },
];

// =========================
// FORM CONSULTAS
// =========================
const formConsultas = document.querySelector(".filtro-consultas");

if (formConsultas) {
  formConsultas.addEventListener("submit", function (e) {
    e.preventDefault();

    const campoStatus = document.getElementById("status");
    const campoPeriodo = document.getElementById("periodo-consulta");

    const status = campoStatus ? campoStatus.value : "";
    const periodo = campoPeriodo ? campoPeriodo.value : "";

    filtrarConsultas(status, periodo);
  });
}

// =========================
// FILTRO CONSULTAS
// =========================
function filtrarConsultas(status, periodo) {
  let filtradas = consultas;

  if (status !== "") {
    filtradas = filtradas.filter(
      (c) => c.status.toLowerCase() === status.toLowerCase(),
    );
  }

  if (periodo !== "") {
    const hoje = new Date();
    const limiteDias = Number(periodo);

    filtradas = filtradas.filter((c) => {
      const dataConsulta = new Date(c.data);
      const diff = (dataConsulta - hoje) / (1000 * 60 * 60 * 24);

      return diff >= 0 && diff <= limiteDias;
    });
  }

  mostrarConsultas(filtradas);
}

// =========================
// MOSTRAR CONSULTAS
// =========================
function mostrarConsultas(lista) {
  const container = document.querySelector(".lista-consultas");

  if (!container) return;

  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhuma consulta encontrada</p>";
    return;
  }

  lista.forEach((consulta) => {
    const dataFormatada = formatarData(consulta.data);
    const [dia, mes] = dataFormatada.split(" ");

    container.innerHTML += `
      <div class="card-consulta">
        <div class="data-consulta">
          <span class="dia">${dia}</span>
          <span class="mes-consulta">${mes}</span>
        </div>

        <div class="info-consulta">
          <p class="nome">${consulta.nome}</p>
          <p class="especialidade">${consulta.especialidade}</p>
        </div>
        <div class="acoes-consulta">
          <p class="status ${consulta.status.toLowerCase()}">
            ${consulta.status}
          </p>
          ${
            consulta.status === "Agendada"
              ? `<button class="btn-consulta btn-acao">Cancelar consulta</button>`
              : `<button class="btn-consulta btn-detalhe">Ver detalhes</button>`
          }
        </div>
      </div>
    `;
  });
}

// =========================
// FORMATAR DATA
// =========================
// (formatarData já definida acima em UTILIDADES)

// =========================
// AUTO LOAD
// =========================
if (document.querySelector(".lista-consultas")) {
  mostrarConsultas(consultas);
}
