/**
 * HELPTEC OS - SISTEMA DE GESTÃO TÉCNICA & ORDENS DE SERVIÇO
 * Helptec Lagos - Saquarema / RJ
 * https://helpteclagos.com.br
 */

// =============================================================================
// 1. DADOS DE EXEMPLO (SAQUAREMA / RJ)
// =============================================================================
const SAMPLE_RECORDS = [
  {
    id: "os-001",
    numero: "OS-2026-0001",
    data: "2026-10-28",
    hora: "09:30",
    tecnico: "Carlos Eduardo - Eletricista",
    status: "concluido",
    cliente: {
      nome: "Juliana Mendes da Silva",
      telefone: "(22) 99845-1234",
      cpf: "123.456.789-00",
      email: "juliana.saquarema@gmail.com",
      tipoImovel: "Residencial"
    },
    endereco: {
      rua: "Av. Saquarema, 1420",
      bairro: "Bacaxá",
      cidade: "Saquarema - RJ",
      cep: "28990-000",
      referencia: "Próximo à Praça de Santo Antônio",
      lat: -22.923412,
      lng: -42.512398,
      precisao: 12
    },
    servicos: [
      {
        id: "s-1",
        nome: "Instalação / Reforma de Quadro de Distribuição",
        descricao: "Substituição do quadro antigo por caixa DIN, instalação de disjuntor geral e DR tetrapolar",
        qtd: 1,
        valorUnitario: 380.00,
        subtotal: 380.00
      },
      {
        id: "s-2",
        nome: "Troca de Disjuntor / Circuito Elétrico",
        descricao: "Separação de circuito exclusivo para chuveiro e ar condicionado com fiação 6mm²",
        qtd: 2,
        valorUnitario: 120.00,
        subtotal: 240.00
      }
    ],
    materiais: [
      {
        id: "m-1",
        nome: "Disjuntor Bipolar 32A Steck DIN",
        qtd: 2,
        valorUnitario: 35.00,
        subtotal: 70.00
      },
      {
        id: "m-2",
        nome: "Barramento tipo pente bipolar 12 polos",
        qtd: 1,
        valorUnitario: 45.00,
        subtotal: 45.00
      }
    ],
    fotos: [],
    parecerTecnico: "Serviço concluído conforme ABNT NBR 5410. Quadro testado com carga plena sem aquecimento nas conexões. Tensão aferida: 127V / 220V equilibrada.",
    garantia: "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra executada.",
    obsCliente: "Recomendado evitar sobrecarga com adaptadores nas tomadas da cozinha.",
    financeiro: {
      totalServicos: 620.00,
      totalMateriais: 115.00,
      desconto: 35.00,
      valorTotal: 700.00,
      formaPagamento: "Pix (Chave WhatsApp Helptec)",
      statusPagamento: "Pago"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Juliana Mendes"
    }
  },
  {
    id: "os-002",
    numero: "OS-2026-0002",
    data: "2026-10-29",
    hora: "14:00",
    tecnico: "Fernando Silva - Climatização",
    status: "concluido",
    cliente: {
      nome: "Pousada Brisa de Itaúna",
      telefone: "(22) 99712-8899",
      cpf: "34.567.890/0001-12",
      email: "contato@brisadeitauna.com.br",
      tipoImovel: "Pousada / Hotel"
    },
    endereco: {
      rua: "Rua das Pitangas, 85",
      bairro: "Itaúna",
      cidade: "Saquarema - RJ",
      cep: "28991-100",
      referencia: "Próximo à praia de Itaúna / Point do Surf",
      lat: -22.934501,
      lng: -42.489120,
      precisao: 8
    },
    servicos: [
      {
        id: "s-3",
        nome: "Higienização Completa de Ar Condicionado Split",
        descricao: "Higienização química com bactericida da evaporadora e condensadora, desobstrução de dreno",
        qtd: 3,
        valorUnitario: 180.00,
        subtotal: 540.00
      },
      {
        id: "s-4",
        nome: "Carga de Gás R410A/R32 + Teste de Vazamento",
        descricao: "Teste de estanqueidade sob pressão de nitrogênio e reposição de fluído refrigerante na suíte 02",
        qtd: 1,
        valorUnitario: 250.00,
        subtotal: 250.00
      }
    ],
    materiais: [],
    fotos: [],
    parecerTecnico: "Aparelhos dos quartos 01, 02 e 03 higienizados e testados. Temperatura de insuflamento atingiu 11°C estável. Drenos limpos e sem retorno de água.",
    garantia: "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra executada.",
    obsCliente: "Fazer limpeza regular dos filtros de poeira a cada 30 dias de uso contínuo.",
    financeiro: {
      totalServicos: 790.00,
      totalMateriais: 0.00,
      desconto: 40.00,
      valorTotal: 750.00,
      formaPagamento: "Cartão de Crédito",
      statusPagamento: "Pago"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Ricardo Gerente"
    }
  },
  {
    id: "os-003",
    numero: "OS-2026-0003",
    data: "2026-10-29",
    hora: "16:30",
    tecnico: "Rodrigo Santos - Padrão/ART",
    status: "em_andamento",
    cliente: {
      nome: "Marcos Vinicius Rezende",
      telefone: "(22) 99933-7711",
      cpf: "234.567.890-11",
      email: "marcos.rezende@outlook.com",
      tipoImovel: "Obra / Construção"
    },
    endereco: {
      rua: "Estrada dos Coqueiros, Lote 14 Quadra B",
      bairro: "Vilatur",
      cidade: "Saquarema - RJ",
      cep: "28997-000",
      referencia: "Entrada pelo condomínio próximo à praia",
      lat: -22.956700,
      lng: -42.445200,
      precisao: 15
    },
    servicos: [
      {
        id: "s-5",
        nome: "Instalação de Poste Padrão Enel Rio Monofásico",
        descricao: "Implantação de poste padrão homologado Enel Rio com caixa para disjuntor e haste de aterramento",
        qtd: 1,
        valorUnitario: 850.00,
        subtotal: 850.00
      },
      {
        id: "s-6",
        nome: "Emissão de ART e Laudo Técnico Crea-RJ",
        descricao: "ART de execução e memorial simplificado para ligação definitiva junto à concessionária",
        qtd: 1,
        valorUnitario: 600.00,
        subtotal: 600.00
      }
    ],
    materiais: [
      {
        id: "m-3",
        nome: "Haste de aterramento cobreada 2,40m + conector",
        qtd: 1,
        valorUnitario: 85.00,
        subtotal: 85.00
      }
    ],
    fotos: [],
    parecerTecnico: "Poste fixado e nivelado. Aterramento executado com resistência medida em 9 ohms. Aguardando vistoria da concessionária Enel Rio para ligação do relógio.",
    garantia: "Garantia de 1 ano para projeto e montagem de padrão/quadro.",
    obsCliente: "Aguardar protocolo da concessionária no prazo de até 5 dias úteis.",
    financeiro: {
      totalServicos: 1450.00,
      totalMateriais: 85.00,
      desconto: 0.00,
      valorTotal: 1535.00,
      formaPagamento: "Entrada 50% + Saldo na Conclusão",
      statusPagamento: "50% Adiantado"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Marcos Vinicius"
    }
  },
  {
    id: "os-004",
    numero: "OS-2026-0004",
    data: "2026-11-10",
    hora: "10:00",
    tecnico: "Carlos Eduardo - Eletricista",
    status: "concluido",
    cliente: {
      nome: "Condomínio Lagoa Azul",
      telefone: "(22) 99845-1234",
      cpf: "12.987.654/0001-33",
      email: "adm.lagoaazul@gmail.com",
      tipoImovel: "Comercial / Condomínio"
    },
    endereco: {
      rua: "Av. Saquarema, 2800",
      bairro: "Bacaxá",
      cidade: "Saquarema - RJ",
      cep: "28990-000",
      referencia: "Próximo ao trevo de Bacaxá",
      lat: -22.915000,
      lng: -42.502000,
      precisao: 10
    },
    servicos: [
      {
        id: "s-7",
        nome: "Instalação / Reforma de Quadro de Distribuição",
        descricao: "Revisão e readequação de barramentos elétricos das bombas de recalque",
        qtd: 1,
        valorUnitario: 450.00,
        subtotal: 450.00
      },
      {
        id: "s-8",
        nome: "Troca de Disjuntor / Circuito Elétrico",
        descricao: "Substituição de 3 disjuntores tripolares de proteção das bombas",
        qtd: 3,
        valorUnitario: 110.00,
        subtotal: 330.00
      }
    ],
    materiais: [
      {
        id: "m-4",
        nome: "Disjuntor Tripolar 40A Steck DIN",
        qtd: 3,
        valorUnitario: 55.00,
        subtotal: 165.00
      }
    ],
    fotos: [],
    parecerTecnico: "Quadro de comando de bombas revitalizado conforme ABNT NBR 5410. Disjuntores testados com amperímetro alicate.",
    garantia: "Garantia de 90 dias sobre a mão de obra prestada.",
    obsCliente: "Reaperto preventivo recomendado a cada 6 meses.",
    financeiro: {
      totalServicos: 780.00,
      totalMateriais: 165.00,
      desconto: 45.00,
      valorTotal: 900.00,
      formaPagamento: "Pix (Chave WhatsApp / CNPJ)",
      statusPagamento: "Pago"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Síndico Roberto"
    }
  },
  {
    id: "os-005",
    numero: "OS-2026-0005",
    data: "2026-11-12",
    hora: "14:30",
    tecnico: "Fernando Silva - Climatização",
    status: "concluido",
    cliente: {
      nome: "Restaurante Sabor de Saquarema",
      telefone: "(22) 99712-8899",
      cpf: "23.456.789/0001-44",
      email: "contato@saborsaquarema.com.br",
      tipoImovel: "Comercial"
    },
    endereco: {
      rua: "Av. Ministro Salgado Filho, 450",
      bairro: "Itaúna",
      cidade: "Saquarema - RJ",
      cep: "28991-100",
      referencia: "Orla da Praia de Itaúna",
      lat: -22.932000,
      lng: -42.491000,
      precisao: 8
    },
    servicos: [
      {
        id: "s-9",
        nome: "Higienização Completa de Ar Condicionado Split",
        descricao: "Higienização profunda bactericida de 4 aparelhos split no salão de atendimento",
        qtd: 4,
        valorUnitario: 180.00,
        subtotal: 720.00
      },
      {
        id: "s-10",
        nome: "Carga de Gás R410A/R32 + Teste de Vazamento",
        descricao: "Recarga por balança digital no aparelho de 24.000 BTUs",
        qtd: 1,
        valorUnitario: 280.00,
        subtotal: 280.00
      }
    ],
    materiais: [],
    fotos: [],
    parecerTecnico: "Aparelhos testados e operando com temperatura de insuflamento a 10°C. Filtros bactericidas higienizados.",
    garantia: "Garantia de 90 dias conforme Art. 26 do CDC.",
    obsCliente: "Manter manutenção preventiva mensal em ambiente litorâneo.",
    financeiro: {
      totalServicos: 1000.00,
      totalMateriais: 0.00,
      desconto: 50.00,
      valorTotal: 950.00,
      formaPagamento: "Cartão de Crédito",
      statusPagamento: "Pago"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Gerente Marcos"
    }
  },
  {
    id: "os-006",
    numero: "OS-2026-0006",
    data: "2026-11-13",
    hora: "09:00",
    tecnico: "Rodrigo Santos - Padrão/ART",
    status: "concluido",
    cliente: {
      nome: "Dra. Patricia Lima - Consultório",
      telefone: "(22) 99820-2012",
      cpf: "345.678.901-22",
      email: "dra.patricia@gmail.com",
      tipoImovel: "Comercial"
    },
    endereco: {
      rua: "Rua Beatriz Amaral, 88",
      bairro: "Porto da Roça",
      cidade: "Saquarema - RJ",
      cep: "28990-000",
      referencia: "Próximo à Academia",
      lat: -22.928000,
      lng: -42.505000,
      precisao: 12
    },
    servicos: [
      {
        id: "s-11",
        nome: "Reforma de Padrão e Entrada de Energia",
        descricao: "Adequação de cabeamento e proteção para novo equipamento de raio-X",
        qtd: 1,
        valorUnitario: 650.00,
        subtotal: 650.00
      },
      {
        id: "s-12",
        nome: "Emissão de ART e Laudo Técnico Crea-RJ",
        descricao: "Laudo técnico de conformidade das instalações elétricas para vigilância sanitária",
        qtd: 1,
        valorUnitario: 600.00,
        subtotal: 600.00
      }
    ],
    materiais: [
      {
        id: "m-5",
        nome: "Cabo de cobre flexível 10mm² antichama (20 metros)",
        qtd: 1,
        valorUnitario: 140.00,
        subtotal: 140.00
      }
    ],
    fotos: [],
    parecerTecnico: "Instalação aprovada com ART emitida e assinada por engenheiro responsável Crea-RJ.",
    garantia: "Garantia de 1 ano para dimensionamento e projeto.",
    obsCliente: "Laudo protocolado na vigilância sanitária.",
    financeiro: {
      totalServicos: 1250.00,
      totalMateriais: 140.00,
      desconto: 50.00,
      valorTotal: 1340.00,
      formaPagamento: "Pix (Chave WhatsApp / CNPJ)",
      statusPagamento: "Pago"
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: "Dra. Patricia Lima"
    }
  }
];

const SAMPLE_QUOTES = [
  {
    id: "orc-001",
    numero: "ORC-2026-0001",
    data: "2026-11-10",
    validadeDias: 10,
    validadeData: "2026-11-20",
    status: "pendente",
    tecnico: "Fernando Silva - Climatização",
    prazoExecucao: "1 a 2 dias úteis",
    cliente: {
      nome: "Carlos Alberto Rocha",
      telefone: "(22) 99876-5432",
      cpf: "",
      email: "carlos.saquarema@outlook.com",
      tipoImovel: "Residencial"
    },
    endereco: {
      rua: "Rua Coronel Madureira, 320",
      bairro: "Centro",
      cidade: "Saquarema - RJ",
      cep: "28990-000",
      referencia: "Próximo à Igreja Matriz"
    },
    servicos: [
      {
        id: "qs-1",
        nome: "Instalação Split 9k-12k BTUs",
        descricao: "Fixação da evaporadora e condensadora, furação, vácuo e teste de rendimento",
        qtd: 2,
        valorUnitario: 450.00,
        subtotal: 900.00
      },
      {
        id: "qs-2",
        nome: "Circuito Elétrico Dedicado para Ar Condicionado",
        descricao: "Fiação 4mm² antichama do quadro até o condensador com disjuntor bipolar 20A",
        qtd: 2,
        valorUnitario: 160.00,
        subtotal: 320.00
      }
    ],
    materiais: [
      {
        id: "qm-1",
        nome: "Tubulação de cobre 1/4 e 3/8 com isolamento térmico (por metro)",
        qtd: 6,
        valorUnitario: 35.00,
        subtotal: 210.00
      },
      {
        id: "qm-2",
        nome: "Suporte reforçado em fibra anticorrosão para condensadora",
        qtd: 2,
        valorUnitario: 75.00,
        subtotal: 150.00
      }
    ],
    obsComercial: "Instalação padrão com até 3 metros de tubulação por máquina. Garantia de 90 dias sobre a mão de obra.",
    garantia: "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra prestada.",
    financeiro: {
      totalServicos: 1220.00,
      totalMateriais: 360.00,
      desconto: 80.00,
      valorTotal: 1500.00,
      formaPagamento: "Pix com 5% de desconto ou até 12x no Cartão"
    }
  },
  {
    id: "orc-002",
    numero: "ORC-2026-0002",
    data: "2026-11-12",
    validadeDias: 10,
    validadeData: "2026-11-22",
    status: "aprovado",
    tecnico: "Carlos Eduardo - Eletricista",
    prazoExecucao: "Imediato (mesmo dia)",
    cliente: {
      nome: "Supermercado Lagos Verde",
      telefone: "(22) 99233-1122",
      cpf: "12.345.678/0001-99",
      email: "financeiro@lagosverde.com.br",
      tipoImovel: "Comercial"
    },
    endereco: {
      rua: "Rodovia Amaral Peixoto, km 71",
      bairro: "Bacaxá",
      cidade: "Saquarema - RJ",
      cep: "28990-000",
      referencia: "Em frente ao posto de combustível"
    },
    servicos: [
      {
        id: "qs-3",
        nome: "Reforma / Montagem de Quadro QDC",
        descricao: "Adequação dos barramentos e instalação de DPS e DR para proteção de câmaras frias",
        qtd: 1,
        valorUnitario: 580.00,
        subtotal: 580.00
      },
      {
        id: "qs-4",
        nome: "Troca de Disjuntor DIN / Circuito",
        descricao: "Substituição de disjuntores trifásicos com fiação reforçada",
        qtd: 3,
        valorUnitario: 140.00,
        subtotal: 420.00
      }
    ],
    materiais: [
      {
        id: "qm-3",
        nome: "Disjuntor Trifásico 63A DIN Steck",
        qtd: 2,
        valorUnitario: 110.00,
        subtotal: 220.00
      }
    ],
    obsComercial: "Atendimento noturno agendado para não interromper o expediente comercial.",
    garantia: "Garantia de 90 dias conforme ABNT NBR 5410 e Art. 26 do CDC.",
    financeiro: {
      totalServicos: 1000.00,
      totalMateriais: 220.00,
      desconto: 50.00,
      valorTotal: 1170.00,
      formaPagamento: "Pix (Chave WhatsApp / CNPJ)"
    }
  }
];

// =============================================================================
// 2. ESTADO GLOBAL DA APLICAÇÃO & SEGURANÇA
// =============================================================================
const STORAGE_KEY = "helptec_os_records_v1";
const STORAGE_KEY_QUOTES = "helptec_quotes_records_v1";
const STORAGE_KEY_ADMIN_CONFIG = "helptec_admin_config_v1";
const STORAGE_KEY_USERS = "helptec_users_v2";
const STORAGE_KEY_AUTH = "helptec_auth_session_v1";

const DEFAULT_USERS = [
  {
    id: "usr-admin",
    username: "admin",
    senha: "admin123",
    nome: "Administrador Helptec",
    role: "admin",
    cargo: "Diretoria / Gestão Helptec",
    tel: "22998202012",
    chavePix: "financeiro@helpteclagos.com.br",
    avatar: "👑",
    ativo: true,
    dataCriacao: "2026-10-01"
  },
  {
    id: "usr-fernando",
    username: "fernando",
    senha: "123456",
    nome: "Fernando Silva - Climatização",
    role: "tecnico",
    cargo: "Técnico em Climatização / HVAC",
    tel: "22998202012",
    chavePix: "(22) 99820-2012",
    comissao: 40,
    avatar: "❄️",
    ativo: true,
    dataCriacao: "2026-10-15"
  },
  {
    id: "usr-carlos",
    username: "carlos",
    senha: "123456",
    nome: "Carlos Eduardo - Eletricista",
    role: "tecnico",
    cargo: "Eletricista Instalador",
    tel: "22998451234",
    chavePix: "carlos.eletrica@email.com",
    comissao: 40,
    avatar: "⚡",
    ativo: true,
    dataCriacao: "2026-10-15"
  },
  {
    id: "usr-rodrigo",
    username: "rodrigo",
    senha: "123456",
    nome: "Rodrigo Santos - Padrão/ART",
    role: "tecnico",
    cargo: "Eletrotécnico / Padrão Enel",
    tel: "22999337711",
    chavePix: "rodrigo.padrao@email.com",
    comissao: 35,
    avatar: "📐",
    ativo: true,
    dataCriacao: "2026-10-20"
  }
];

const DEFAULT_ADMIN_CONFIG = {
  metaMensalFaturamento: 20000,
  metaMensalAtendimentos: 30,
  metaSemanalFaturamento: 5000,
  tecnicos: [
    { nome: "Fernando Silva - Climatização", comissao: 40, chavePix: "(22) 99820-2012", tel: "22998202012" },
    { nome: "Carlos Eduardo - Eletricista", comissao: 40, chavePix: "carlos.eletrica@email.com", tel: "22998451234" },
    { nome: "Rodrigo Santos - Padrão/ART", comissao: 35, chavePix: "rodrigo.padrao@email.com", tel: "22999337711" },
    { nome: "Equipe Técnica Helptec", comissao: 30, chavePix: "financeiro@helpteclagos.com.br", tel: "22998202012" }
  ]
};

let workOrders = [];
let quotes = [];
let systemUsers = [];
let currentUser = null;
let filterOnlyMyOrders = false;
let adminConfig = { ...DEFAULT_ADMIN_CONFIG };
let currentAdminPeriod = "mes_atual"; // "semana_atual", "mes_atual", "mes_anterior", "todos"
let currentStatementTech = null;

let activeOrder = null; // Quando estiver editando ou criando O.S.
let activeQuote = null; // Quando estiver editando orçamento
let currentTab = "tab-list";

// Estado temporário do formulário de O.S.
let formServices = [];
let formMaterials = [];
let formPhotos = [];

// Estado temporário do formulário de Orçamento Rápido
let quoteServices = [];
let quoteMaterials = [];
let currentQuoteReport = null;

// Canvas de assinatura
let sigCanvas, sigCtx;
let isDrawing = false;
let hasSignature = false;

// =============================================================================
// 3. INICIALIZAÇÃO
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  loadUsers();
  setupAuthModule();
  setupTechUserModalEvents();
  setupNavigation();
  setupFilterAndSearch();
  setupFormEvents();
  setupSignaturePad();
  setupGeolocation();
  setupSettingsAndBackup();
  setupReportModal();
  setupQuotesModule();
  setupAdminModule();
  updateNetworkStatus();

  // Escuta status de rede online/offline
  window.addEventListener("online", updateNetworkStatus);
  window.addEventListener("offline", updateNetworkStatus);

  // Botão "Minhas O.S." para técnicos
  const btnMyOs = document.getElementById("btn-filter-my-os");
  btnMyOs?.addEventListener("click", () => {
    filterOnlyMyOrders = !filterOnlyMyOrders;
    applyUserSession();
  });

  // Render inicial
  renderWorkOrdersList();
  renderQuotesList();
  renderDashboard();

  // Validação de sessão salva ou exibição de tela de login
  checkAuthSession();
});

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      workOrders = JSON.parse(saved);
      // Garante que se houver registros antigos e nuvem ainda não inicializada, mescle exemplos se estiver quase vazio
      if (workOrders.length <= 3 && !localStorage.getItem("helptec_cloud_initialized")) {
        SAMPLE_RECORDS.forEach(sample => {
          if (!workOrders.some(w => w.id === sample.id)) {
            workOrders.push(sample);
          }
        });
        saveData(false);
      }
    } else {
      workOrders = [...SAMPLE_RECORDS];
      saveData(false);
    }
  } catch (e) {
    console.error("Erro ao carregar dados:", e);
    workOrders = [...SAMPLE_RECORDS];
  }

  try {
    const savedQuotes = localStorage.getItem(STORAGE_KEY_QUOTES);
    if (savedQuotes) {
      quotes = JSON.parse(savedQuotes);
    } else {
      quotes = [...SAMPLE_QUOTES];
      saveQuotesData(false);
    }
  } catch (e) {
    console.error("Erro ao carregar orçamentos:", e);
    quotes = [...SAMPLE_QUOTES];
  }

  try {
    const savedAdmin = localStorage.getItem(STORAGE_KEY_ADMIN_CONFIG);
    if (savedAdmin) {
      adminConfig = JSON.parse(savedAdmin);
    } else {
      adminConfig = { ...DEFAULT_ADMIN_CONFIG };
      saveAdminConfig(false);
    }
  } catch (e) {
    console.error("Erro ao carregar admin config:", e);
    adminConfig = { ...DEFAULT_ADMIN_CONFIG };
  }

  updateCounters();
  populateClientsDatalist();
}

function saveAdminConfig(shouldPushToCloud = true) {
  try {
    localStorage.setItem(STORAGE_KEY_ADMIN_CONFIG, JSON.stringify(adminConfig));
    if (shouldPushToCloud && typeof pushMetaToCloud === "function") {
      pushMetaToCloud();
    }
  } catch (e) {
    console.error("Erro ao salvar admin config:", e);
  }
}

function loadUsers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_USERS);
    if (saved) {
      systemUsers = JSON.parse(saved);
      // Garante que o administrador existe
      if (!systemUsers.some(u => u.username === "admin")) {
        systemUsers.unshift(DEFAULT_USERS[0]);
      }
    } else {
      systemUsers = [...DEFAULT_USERS];
      saveUsers(false);
    }
  } catch (e) {
    console.error("Erro ao carregar usuários:", e);
    systemUsers = [...DEFAULT_USERS];
  }

  syncTechsWithAdminConfig(false);
}

function saveUsers(shouldPushToCloud = true) {
  try {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(systemUsers));
    if (shouldPushToCloud && typeof pushMetaToCloud === "function") {
      pushMetaToCloud();
    }
  } catch (e) {
    console.error("Erro ao salvar usuários:", e);
  }
}

function syncTechsWithAdminConfig(shouldPushToCloud = true) {
  const activeTechUsers = systemUsers.filter(u => u.role === "tecnico" && u.ativo !== false);
  
  if (activeTechUsers.length > 0) {
    adminConfig.tecnicos = activeTechUsers.map(u => ({
      nome: u.nome,
      comissao: Number(u.comissao) || 40,
      chavePix: u.chavePix || "",
      tel: u.tel || ""
    }));
    saveAdminConfig(shouldPushToCloud);
  }
}

function saveData(shouldPushToCloud = true, changedOrder = null) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workOrders));
    updateCounters();
    populateClientsDatalist();
    if (shouldPushToCloud) {
      if (changedOrder && typeof pushOrderToCloud === "function") {
        pushOrderToCloud(changedOrder);
      } else if (typeof pushAllOrdersToCloud === "function") {
        pushAllOrdersToCloud();
      }
    }
  } catch (e) {
    console.error("Erro ao salvar no localStorage:", e);
    showToast("Aviso: Limite de armazenamento atingido. Remova fotos pesadas.");
  }
}

function saveQuotesData(shouldPushToCloud = true, changedQuote = null) {
  try {
    localStorage.setItem(STORAGE_KEY_QUOTES, JSON.stringify(quotes));
    updateCounters();
    populateClientsDatalist();
    if (shouldPushToCloud) {
      if (changedQuote && typeof pushQuoteToCloud === "function") {
        pushQuoteToCloud(changedQuote);
      } else if (typeof pushAllQuotesToCloud === "function") {
        pushAllQuotesToCloud();
      }
    }
  } catch (e) {
    console.error("Erro ao salvar orçamentos no localStorage:", e);
    showToast("Erro ao salvar orçamento localmente.");
  }
}

function updateCounters() {
  const badgeTotal = document.getElementById("badge-total-os");
  if (badgeTotal) badgeTotal.textContent = workOrders.length;

  const badgeQuotes = document.getElementById("badge-total-quotes");
  if (badgeQuotes) badgeQuotes.textContent = quotes.length;
}

function updateNetworkStatus() {
  const statusEl = document.getElementById("connection-status");
  if (!statusEl) return;
  const isOnline = navigator.onLine;
  const indicator = statusEl.querySelector(".status-indicator");
  const label = statusEl.querySelector(".status-label");

  if (isOnline) {
    indicator.className = "status-indicator online";
    label.textContent = firebaseDbInstance ? "Nuvem Ativa" : "Online";
    statusEl.title = firebaseDbInstance ? "Sincronizado em nuvem (Firebase)" : "Conectado à internet";
  } else {
    indicator.className = "status-indicator offline";
    label.textContent = "Modo Offline";
    statusEl.title = "Sem internet. Dados salvos localmente no dispositivo.";
  }
}

// =============================================================================
// 3.1 AUTENTICAÇÃO, CONTROLE DE ACESSO & SESSÃO
// =============================================================================
function setupAuthModule() {
  const loginOverlay = document.getElementById("login-screen");
  const loginForm = document.getElementById("form-login");
  const userInput = document.getElementById("login-username");
  const passInput = document.getElementById("login-password");
  const errorAlert = document.getElementById("login-error-alert");
  const errorText = document.getElementById("login-error-text");
  const btnTogglePass = document.getElementById("btn-toggle-login-pass");
  const btnLogout = document.getElementById("btn-logout");

  // Alternar visualização da senha
  btnTogglePass?.addEventListener("click", () => {
    if (passInput.type === "password") {
      passInput.type = "text";
      btnTogglePass.textContent = "Ocultar";
    } else {
      passInput.type = "password";
      btnTogglePass.textContent = "Mostrar";
    }
  });

  // Atalhos de credenciais rápidas / demonstração
  document.querySelectorAll(".login-demo-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const u = chip.dataset.user;
      const p = chip.dataset.pass;
      if (userInput) userInput.value = u;
      if (passInput) passInput.value = p;
      if (errorAlert) errorAlert.style.display = "none";
      loginForm?.requestSubmit();
    });
  });

  // Envio do formulário de login
  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = (userInput?.value || "").trim().toLowerCase();
    const password = (passInput?.value || "").trim();

    if (!username || !password) {
      if (errorAlert) {
        errorText.textContent = "Preencha o usuário e a senha de acesso.";
        errorAlert.style.display = "flex";
      }
      return;
    }

    const foundUser = systemUsers.find(u => (u.username || "").toLowerCase() === username);

    if (!foundUser || foundUser.senha !== password) {
      if (errorAlert) {
        errorText.textContent = "Credenciais inválidas. Verifique o usuário e senha.";
        errorAlert.style.display = "flex";
      }
      return;
    }

    if (foundUser.ativo === false) {
      if (errorAlert) {
        errorText.textContent = "Esta conta de técnico está desativada. Consulte o Administrador.";
        errorAlert.style.display = "flex";
      }
      return;
    }

    // Sucesso na autenticação
    if (errorAlert) errorAlert.style.display = "none";
    currentUser = foundUser;

    try {
      localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify({
        userId: foundUser.id,
        loginAt: new Date().toISOString()
      }));
    } catch (err) {
      console.warn("Não foi possível salvar sessão no localStorage:", err);
    }

    if (loginOverlay) loginOverlay.style.display = "none";
    if (userInput) userInput.value = "";
    if (passInput) passInput.value = "";

    applyUserSession();
    showToast(`👋 Olá, ${currentUser.nome}! Acesso concedido como ${currentUser.role === "admin" ? "Administrador" : "Técnico"}.`);
  });

  // Logout
  btnLogout?.addEventListener("click", () => {
    if (confirm("Deseja realmente sair do sistema?")) {
      handleLogout();
    }
  });
}

function handleLogout() {
  try {
    localStorage.removeItem(STORAGE_KEY_AUTH);
  } catch (e) {}

  currentUser = null;
  const loginOverlay = document.getElementById("login-screen");
  if (loginOverlay) {
    loginOverlay.style.display = "flex";
    const u = document.getElementById("login-username");
    const p = document.getElementById("login-password");
    const err = document.getElementById("login-error-alert");
    if (u) u.value = "";
    if (p) p.value = "";
    if (err) err.style.display = "none";
  }

  // Oculta badge do usuário no header
  const sessionBadge = document.getElementById("user-session-badge");
  if (sessionBadge) sessionBadge.style.display = "none";

  showToast("Sessão finalizada com sucesso.");
}

function checkAuthSession() {
  const loginOverlay = document.getElementById("login-screen");
  try {
    const raw = localStorage.getItem(STORAGE_KEY_AUTH);
    if (raw) {
      const sess = JSON.parse(raw);
      const user = systemUsers.find(u => u.id === sess.userId && u.ativo !== false);
      if (user) {
        currentUser = user;
        if (loginOverlay) loginOverlay.style.display = "none";
        applyUserSession();
        return;
      }
    }
  } catch (e) {
    console.error("Erro ao verificar sessão salva:", e);
  }

  // Sem sessão válida
  currentUser = null;
  if (loginOverlay) loginOverlay.style.display = "flex";
}

function applyUserSession() {
  if (!currentUser) return;

  // 1. Atualiza badge do usuário no Header
  const sessionBadge = document.getElementById("user-session-badge");
  const avatarEl = document.getElementById("header-user-avatar");
  const nameEl = document.getElementById("header-user-name");
  const roleEl = document.getElementById("header-user-role");

  if (sessionBadge) sessionBadge.style.display = "flex";
  if (avatarEl) avatarEl.textContent = currentUser.avatar || (currentUser.role === "admin" ? "👑" : "👨‍🔧");
  if (nameEl) nameEl.textContent = currentUser.nome ? currentUser.nome.split(" - ")[0] : "Usuário";
  if (roleEl) roleEl.textContent = currentUser.role === "admin" ? "ADMIN" : "TÉCNICO";

  // 2. Proteção de Acesso à Aba Admin & Metas
  const navDashboard = document.getElementById("nav-tab-dashboard");
  if (navDashboard) {
    if (currentUser.role === "admin") {
      navDashboard.style.display = "inline-flex";
    } else {
      navDashboard.style.display = "none";
      if (currentTab === "tab-dashboard") {
        switchTab("tab-list");
      }
    }
  }

  // 3. Botão "Minhas O.S." para técnicos
  const btnMyOs = document.getElementById("btn-filter-my-os");
  const lblMyOs = document.getElementById("label-filter-my-os");
  if (btnMyOs) {
    if (currentUser.role === "tecnico") {
      btnMyOs.style.display = "inline-flex";
      const shortName = currentUser.nome.split(" ")[0];
      if (lblMyOs) lblMyOs.textContent = filterOnlyMyOrders ? `✓ Minhas O.S. (${shortName})` : `👤 Minhas O.S. (${shortName})`;
      btnMyOs.classList.toggle("active", filterOnlyMyOrders);
    } else {
      btnMyOs.style.display = "none";
      filterOnlyMyOrders = false;
    }
  }

  // 4. Popula selects de técnicos em todo o sistema
  populateTechnicianDropdowns();

  // 5. Atualiza telas
  renderWorkOrdersList();
  renderQuotesList();
  if (currentUser.role === "admin") {
    renderDashboard();
  }
}

function populateTechnicianDropdowns() {
  const selectTec = document.getElementById("field-tecnico");
  if (!selectTec) return;

  const activeTechs = systemUsers.filter(u => u.role === "tecnico" && u.ativo !== false);
  const currentVal = selectTec.value;

  selectTec.innerHTML = activeTechs.map(t => `
    <option value="${escapeHTML(t.nome)}">${escapeHTML(t.nome)}</option>
  `).join("") + `<option value="Equipe Técnica Helptec">Equipe Técnica Helptec</option>`;

  if (currentUser && currentUser.role === "tecnico") {
    selectTec.value = currentUser.nome;
  } else if (currentVal && activeTechs.some(t => t.nome === currentVal)) {
    selectTec.value = currentVal;
  }
}

// =============================================================================
// 4. NAVEGAÇÃO DE ABAS
// =============================================================================
function setupNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.tab;
      switchTab(targetId);
    });
  });

  // Botão rápido "+ Nova O.S." no header
  const btnQuickNew = document.getElementById("btn-quick-new");
  if (btnQuickNew) {
    btnQuickNew.addEventListener("click", () => {
      openNewForm();
    });
  }

  // Botão rápido "+ Orçamento" no header
  const btnQuickNewQuote = document.getElementById("btn-quick-new-quote");
  if (btnQuickNewQuote) {
    btnQuickNewQuote.addEventListener("click", () => {
      openQuoteEditor();
    });
  }

  // Botões na aba de orçamentos
  const btnOpenQuoteTab = document.getElementById("btn-open-new-quote-tab");
  if (btnOpenQuoteTab) {
    btnOpenQuoteTab.addEventListener("click", () => {
      openQuoteEditor();
    });
  }

  const btnEmptyQuote = document.getElementById("btn-empty-new-quote");
  if (btnEmptyQuote) {
    btnEmptyQuote.addEventListener("click", () => {
      openQuoteEditor();
    });
  }

  // Botão no empty state de O.S.
  const btnEmptyNew = document.getElementById("btn-empty-new");
  if (btnEmptyNew) {
    btnEmptyNew.addEventListener("click", () => {
      openNewForm();
    });
  }
}

function switchTab(tabId) {
  if (tabId === "tab-dashboard" && currentUser?.role !== "admin") {
    showToast("⛔ Acesso restrito: Apenas o Administrador pode visualizar o Painel Financeiro e Metas.");
    return;
  }

  currentTab = tabId;

  // Atualiza botões
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === tabId);
  });

  // Atualiza painéis
  document.querySelectorAll(".tab-content").forEach(panel => {
    panel.classList.toggle("active", panel.id === tabId);
  });

  if (tabId === "tab-list") {
    renderWorkOrdersList();
  } else if (tabId === "tab-quotes") {
    renderQuotesList();
  } else if (tabId === "tab-dashboard") {
    renderDashboard();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openNewForm(orderToEdit = null) {
  resetForm();

  const labelEl = document.getElementById("tab-form-label");
  const numDisplay = document.getElementById("display-os-number");
  const idInput = document.getElementById("field-os-id");

  if (orderToEdit) {
    activeOrder = orderToEdit;
    labelEl.textContent = `Editar ${orderToEdit.numero}`;
    numDisplay.textContent = orderToEdit.numero;
    idInput.value = orderToEdit.id;
    populateFormWithOrder(orderToEdit);
  } else {
    activeOrder = null;
    const nextNumber = generateNextOSNumber();
    labelEl.textContent = "Cadastrar O.S.";
    numDisplay.textContent = nextNumber;
    idInput.value = "";

    // Data de hoje padrão
    document.getElementById("field-data").value = getTodayISODate();
    document.getElementById("field-hora").value = getCurrentTimeString();

    // Se usuário for técnico de campo, pré-seleciona ele como responsável
    if (currentUser && currentUser.role === "tecnico") {
      const selectTec = document.getElementById("field-tecnico");
      if (selectTec) selectTec.value = currentUser.nome;
    }
  }

  switchTab("tab-form");
  resizeCanvas();
}

function generateNextOSNumber() {
  const currentYear = new Date().getFullYear();
  let maxSeq = 0;
  workOrders.forEach(os => {
    const match = os.numero && os.numero.match(/OS-(\d{4})-(\d+)/);
    if (match) {
      const year = match[1];
      const seq = parseInt(match[2], 10);
      if (year === String(currentYear) && seq > maxSeq) {
        maxSeq = seq;
      }
    }
  });
  const nextSeq = String(maxSeq + 1).padStart(4, "0");
  return `OS-${currentYear}-${nextSeq}`;
}

// =============================================================================
// 5. LISTA E FILTROS DE ORDENS DE SERVIÇO
// =============================================================================
function setupFilterAndSearch() {
  const searchInput = document.getElementById("search-os");
  const btnClear = document.getElementById("btn-clear-search");
  const filterStatus = document.getElementById("filter-status");
  const filterBairro = document.getElementById("filter-bairro");

  const runFilter = () => {
    renderWorkOrdersList();
  };

  searchInput.addEventListener("input", () => {
    btnClear.style.display = searchInput.value ? "block" : "none";
    runFilter();
  });

  btnClear.addEventListener("click", () => {
    searchInput.value = "";
    btnClear.style.display = "none";
    runFilter();
  });

  filterStatus.addEventListener("change", runFilter);
  filterBairro.addEventListener("change", runFilter);
}

function renderWorkOrdersList() {
  const container = document.getElementById("os-cards-container");
  const emptyState = document.getElementById("empty-state");
  const searchVal = (document.getElementById("search-os")?.value || "").toLowerCase().trim();
  const statusFilter = document.getElementById("filter-status")?.value || "all";
  const bairroFilter = document.getElementById("filter-bairro")?.value || "all";

  // Filtra dados
  const filtered = workOrders.filter(os => {
    // Filtro "Minhas O.S." para técnicos de campo
    if (filterOnlyMyOrders && currentUser && currentUser.role === "tecnico") {
      const shortName = (currentUser.nome || "").toLowerCase().split(" ")[0];
      if (!os.tecnico || !os.tecnico.toLowerCase().includes(shortName)) {
        return false;
      }
    }

    // Filtro status
    if (statusFilter !== "all" && os.status !== statusFilter) return false;

    // Filtro bairro
    if (bairroFilter !== "all" && (!os.endereco || !os.endereco.bairro.toLowerCase().includes(bairroFilter.toLowerCase()))) {
      return false;
    }

    // Filtro busca texto
    if (searchVal) {
      const matchNum = (os.numero || "").toLowerCase().includes(searchVal);
      const matchClient = (os.cliente?.nome || "").toLowerCase().includes(searchVal);
      const matchPhone = (os.cliente?.telefone || "").toLowerCase().includes(searchVal);
      const matchBairro = (os.endereco?.bairro || "").toLowerCase().includes(searchVal);
      const matchRua = (os.endereco?.rua || "").toLowerCase().includes(searchVal);
      const matchTec = (os.tecnico || "").toLowerCase().includes(searchVal);
      return matchNum || matchClient || matchPhone || matchBairro || matchRua || matchTec;
    }

    return true;
  });

  // Atualiza métricas rápidas no topo da lista
  updateQuickStats();

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  // Ordena por data decrescente (mais recentes primeiro)
  const sorted = [...filtered].sort((a, b) => new Date(b.data || 0) - new Date(a.data || 0));

  container.innerHTML = sorted.map(os => createOSCardHTML(os)).join("");

  // Eventos dos cards (ver relatório, editar, whatsapp, excluir)
  container.querySelectorAll(".btn-card-view").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const os = workOrders.find(item => item.id === id);
      if (os) openReportModal(os);
    });
  });

  container.querySelectorAll(".btn-card-edit").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const os = workOrders.find(item => item.id === id);
      if (os) openNewForm(os);
    });
  });

  container.querySelectorAll(".btn-card-whatsapp").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const os = workOrders.find(item => item.id === id);
      if (os) sendOrderViaWhatsApp(os);
    });
  });

  container.querySelectorAll(".btn-card-delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (confirm(`Tem certeza que deseja excluir a Ordem de Serviço ${id}?`)) {
        deleteWorkOrder(id);
      }
    });
  });
}

function updateQuickStats() {
  const totalEl = document.getElementById("stat-total-count");
  const compEl = document.getElementById("stat-completed-count");
  const pendEl = document.getElementById("stat-pending-count");
  const revEl = document.getElementById("stat-revenue-value");

  const total = workOrders.length;
  const completed = workOrders.filter(os => os.status === "concluido").length;
  const pending = workOrders.filter(os => os.status === "em_andamento" || os.status === "orcamento" || os.status === "aguardando_peca").length;
  const totalRevenue = workOrders.reduce((sum, os) => sum + (os.financeiro?.valorTotal || 0), 0);

  if (totalEl) totalEl.textContent = total;
  if (compEl) compEl.textContent = completed;
  if (pendEl) pendEl.textContent = pending;
  if (revEl) revEl.textContent = formatCurrency(totalRevenue);
}

function createOSCardHTML(os) {
  const statusLabels = {
    concluido: "Concluído",
    em_andamento: "Em Andamento",
    orcamento: "Orçamento",
    aguardando_peca: "Aguardando Peça"
  };

  const statusLabel = statusLabels[os.status] || os.status;
  const formattedDate = formatDateBR(os.data);
  const totalVal = formatCurrency(os.financeiro?.valorTotal || 0);

  // Lista resumida de até 2 serviços
  const servicosHTML = (os.servicos || []).slice(0, 2).map(s => `
    <div class="os-service-mini-item">
      <span>${escapeHTML(s.nome)}</span>
      <span>${formatCurrency(s.subtotal)}</span>
    </div>
  `).join("");

  const extraCount = (os.servicos || []).length - 2;
  const extraHTML = extraCount > 0 ? `<div style="font-size:11px;color:var(--color-muted);text-align:right;">+ ${extraCount} outro(s) serviço(s)</div>` : "";

  return `
    <article class="os-card">
      <div class="os-card-header">
        <div class="os-card-number-group">
          <span class="os-card-num">${escapeHTML(os.numero)}</span>
          <span class="os-card-date">${formattedDate} · ${escapeHTML(os.tecnico ? os.tecnico.split(" - ")[0] : "Helptec")}</span>
        </div>
        <span class="badge-status ${os.status}">${statusLabel}</span>
      </div>

      <div class="os-card-client-box">
        <strong class="os-card-client-name">${escapeHTML(os.cliente?.nome || "Cliente")}</strong>
        <span class="os-card-address">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${escapeHTML(os.endereco?.bairro || "Saquarema")} · ${escapeHTML(os.endereco?.rua || "")}
        </span>
      </div>

      <div class="os-card-services-list">
        ${servicosHTML || '<span style="color:var(--color-muted);">Nenhum serviço discriminado</span>'}
        ${extraHTML}
      </div>

      <div class="os-card-footer">
        <div class="os-card-total-box">
          <span class="os-card-total-label">Total O.S.</span>
          <strong class="os-card-total-val">${totalVal}</strong>
        </div>

        <div class="os-card-actions">
          <button class="btn btn-outline btn-sm btn-card-view" data-id="${os.id}" title="Visualizar Relatório Oficial">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            <span>Relatório</span>
          </button>

          <button class="btn btn-whatsapp btn-sm btn-card-whatsapp" data-id="${os.id}" title="Enviar Resumo no WhatsApp">
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
          </button>

          <button class="btn btn-outline btn-sm btn-card-edit" data-id="${os.id}" title="Editar Dados">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>

          <button class="btn-remove-row btn-card-delete" data-id="${os.id}" title="Excluir O.S.">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function deleteWorkOrder(id) {
  workOrders = workOrders.filter(item => item.id !== id);
  saveData(false);
  if (typeof deleteCloudDocument === "function") {
    deleteCloudDocument(`helptec_lagos_os__${id}`);
  }
  renderWorkOrdersList();
  renderDashboard();
  showToast("Ordem de Serviço excluída com sucesso.");
}

// =============================================================================
// 6. FORMULÁRIO DE O.S. & EVENTOS
// =============================================================================
function setupFormEvents() {
  const form = document.getElementById("form-os");

  // Botão "Hoje" para preencher a data atual
  document.getElementById("btn-set-today")?.addEventListener("click", () => {
    document.getElementById("field-data").value = getTodayISODate();
    document.getElementById("field-hora").value = getCurrentTimeString();
  });

  // Botões de serviço rápido do catálogo
  document.querySelectorAll(".btn-quick-service").forEach(btn => {
    btn.addEventListener("click", () => {
      const nome = btn.dataset.name;
      const preco = parseFloat(btn.dataset.price) || 0;
      addServiceToForm(nome, "", 1, preco);
    });
  });

  // Botão adicionar serviço personalizado
  document.getElementById("btn-add-custom-service")?.addEventListener("click", () => {
    const nomeInput = document.getElementById("input-new-servico-nome");
    const qtdInput = document.getElementById("input-new-servico-qtd");
    const valorInput = document.getElementById("input-new-servico-valor");

    const nome = (nomeInput.value || "").trim();
    const qtd = parseInt(qtdInput.value, 10) || 1;
    const valor = parseFloat(valorInput.value) || 0;

    if (!nome) {
      alert("Por favor, informe a descrição do serviço.");
      nomeInput.focus();
      return;
    }

    addServiceToForm(nome, "", qtd, valor);
    nomeInput.value = "";
    valorInput.value = "";
    qtdInput.value = "1";
  });

  // Botão adicionar material
  document.getElementById("btn-add-material")?.addEventListener("click", () => {
    const nomeInput = document.getElementById("input-new-material-nome");
    const qtdInput = document.getElementById("input-new-material-qtd");
    const valorInput = document.getElementById("input-new-material-valor");

    const nome = (nomeInput.value || "").trim();
    const qtd = parseInt(qtdInput.value, 10) || 1;
    const valor = parseFloat(valorInput.value) || 0;

    if (!nome) {
      alert("Por favor, descreva o material ou componente utilizado.");
      nomeInput.focus();
      return;
    }

    addMaterialToForm(nome, qtd, valor);
    nomeInput.value = "";
    valorInput.value = "";
    qtdInput.value = "1";
  });

  // Recalculo ao alterar desconto
  document.getElementById("field-desconto")?.addEventListener("input", () => {
    recalculateFinancials();
  });

  // Fotos / Câmera
  setupPhotoUploads();

  // Submissão do formulário
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSaveOrder(false);
  });

  // Salvar e gerar relatório imediatamente
  document.getElementById("btn-save-and-report")?.addEventListener("click", () => {
    handleSaveOrder(true);
  });

  // Botão Cancelar
  document.getElementById("btn-cancel-form")?.addEventListener("click", () => {
    if (confirm("Deseja cancelar as alterações e voltar para a listagem?")) {
      switchTab("tab-list");
    }
  });

  // Máscara de telefone
  const phoneInput = document.getElementById("field-cliente-telefone");
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "");
      if (v.startsWith("55") && (v.length === 12 || v.length === 13)) {
        v = v.slice(2);
      }
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 6) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      } else if (v.length > 2) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        e.target.value = `(${v}`;
      }
    });
  }

  // Eventos de Parcelamento com Juros da O.S.
  const osPaySelect = document.getElementById("field-forma-pagamento");
  osPaySelect?.addEventListener("change", () => recalculateFinancials());
  document.getElementById("field-os-parcelas")?.addEventListener("change", () => recalculateFinancials());
  document.getElementById("field-os-taxa-juros")?.addEventListener("input", () => recalculateFinancials());
}

function resetForm() {
  document.getElementById("form-os").reset();
  formServices = [];
  formMaterials = [];
  formPhotos = [];
  renderServicesTable();
  renderMaterialsTable();
  renderPhotosGrid();
  clearSignature();

  // Reset feedback GPS
  const gpsFeedback = document.getElementById("gps-feedback");
  if (gpsFeedback) gpsFeedback.style.display = "none";
  document.getElementById("field-geo-lat").value = "";
  document.getElementById("field-geo-lng").value = "";
  document.getElementById("field-geo-accuracy").value = "";

  recalculateFinancials();
  const osBox = document.getElementById("box-os-parcelamento");
  if (osBox) osBox.style.display = "none";
}

function populateFormWithOrder(os) {
  document.getElementById("field-status").value = os.status || "concluido";
  document.getElementById("field-data").value = os.data || getTodayISODate();
  document.getElementById("field-hora").value = os.hora || "";
  document.getElementById("field-tecnico").value = os.tecnico || "Carlos Eduardo - Eletricista";

  // Cliente
  document.getElementById("field-cliente-nome").value = os.cliente?.nome || "";
  document.getElementById("field-cliente-telefone").value = os.cliente?.telefone || "";
  document.getElementById("field-cliente-cpf").value = os.cliente?.cpf || "";
  document.getElementById("field-cliente-email").value = os.cliente?.email || "";
  document.getElementById("field-tipo-imovel").value = os.cliente?.tipoImovel || "Residencial";

  // Endereço
  document.getElementById("field-endereco-rua").value = os.endereco?.rua || "";
  document.getElementById("field-endereco-bairro").value = os.endereco?.bairro || "Bacaxá";
  document.getElementById("field-endereco-cidade").value = os.endereco?.cidade || "Saquarema - RJ";
  document.getElementById("field-endereco-cep").value = os.endereco?.cep || "";
  document.getElementById("field-endereco-ref").value = os.endereco?.referencia || "";

  // GPS
  if (os.endereco?.lat && os.endereco?.lng) {
    document.getElementById("field-geo-lat").value = os.endereco.lat;
    document.getElementById("field-geo-lng").value = os.endereco.lng;
    document.getElementById("field-geo-accuracy").value = os.endereco.precisao || "";
    showGPSFeedback(os.endereco.lat, os.endereco.lng);
  }

  // Serviços e Materiais
  formServices = JSON.parse(JSON.stringify(os.servicos || []));
  formMaterials = JSON.parse(JSON.stringify(os.materiais || []));
  formPhotos = JSON.parse(JSON.stringify(os.fotos || []));

  renderServicesTable();
  renderMaterialsTable();
  renderPhotosGrid();

  // Parecer e Garantia
  document.getElementById("field-parecer-tecnico").value = os.parecerTecnico || "";
  document.getElementById("field-termo-garantia").value = os.garantia || "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra executada.";
  document.getElementById("field-obs-cliente").value = os.obsCliente || "";

  // Financeiro
  document.getElementById("field-forma-pagamento").value = os.financeiro?.formaPagamento || "Pix (Chave WhatsApp Helptec)";
  document.getElementById("field-status-pagamento").value = os.financeiro?.statusPagamento || "Pago";
  document.getElementById("field-desconto").value = os.financeiro?.desconto || "0";

  // Parcelamento
  if (os.financeiro?.parcelamento) {
    const pCountInput = document.getElementById("field-os-parcelas");
    const pTaxaInput = document.getElementById("field-os-taxa-juros");
    if (pCountInput) pCountInput.value = os.financeiro.parcelamento.installments || 12;
    if (pTaxaInput) pTaxaInput.value = os.financeiro.parcelamento.ratePercent || 2.99;
  }

  // Assinatura
  if (os.assinatura?.dataUrl) {
    loadSignatureFromDataUrl(os.assinatura.dataUrl);
  }
  document.getElementById("field-nome-assinante").value = os.assinatura?.nomeSignee || os.cliente?.nome || "";

  recalculateFinancials();
}

// Manipulação de serviços no formulário
function addServiceToForm(nome, descricao, qtd, valorUnitario) {
  const item = {
    id: "s_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    nome,
    descricao,
    qtd: Number(qtd) || 1,
    valorUnitario: Number(valorUnitario) || 0,
    subtotal: (Number(qtd) || 1) * (Number(valorUnitario) || 0)
  };
  formServices.push(item);
  renderServicesTable();
  recalculateFinancials();
}

function removeServiceFromForm(id) {
  formServices = formServices.filter(s => s.id !== id);
  renderServicesTable();
  recalculateFinancials();
}

function renderServicesTable() {
  const tbody = document.getElementById("tbody-services");
  if (!tbody) return;

  if (formServices.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="5" style="text-align: center; color: var(--color-muted); font-size: 13px;">Nenhum serviço incluído. Adicione acima.</td></tr>`;
    return;
  }

  tbody.innerHTML = formServices.map(s => `
    <tr>
      <td>
        <input type="text" class="form-control form-control-sm input-service-name" data-id="${s.id}" value="${escapeHTML(s.nome)}" placeholder="Nome do serviço">
        <input type="text" class="form-control form-control-sm input-service-desc" data-id="${s.id}" value="${escapeHTML(s.descricao || '')}" placeholder="Descrição detalhada (opcional)" style="margin-top: 4px; font-size: 12px; color: var(--color-muted);">
      </td>
      <td style="text-align: center;">
        <input type="number" class="form-control form-control-sm input-service-qtd" data-id="${s.id}" value="${s.qtd}" min="1" step="1" style="width: 70px; margin: 0 auto; text-align: center;">
      </td>
      <td style="text-align: right;">
        <input type="number" class="form-control form-control-sm input-service-price" data-id="${s.id}" value="${s.valorUnitario}" min="0" step="0.50" style="width: 100px; margin-left: auto; text-align: right;">
      </td>
      <td style="text-align: right; font-weight: 700; color: var(--color-ink);">
        ${formatCurrency(s.subtotal)}
      </td>
      <td style="text-align: center;">
        <button type="button" class="btn-remove-row btn-del-serv" data-id="${s.id}" title="Remover este serviço">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </td>
    </tr>
  `).join("");

  // Eventos de alteração em tempo real
  tbody.querySelectorAll(".input-service-name").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const s = formServices.find(item => item.id === e.target.dataset.id);
      if (s) s.nome = e.target.value;
    });
  });

  tbody.querySelectorAll(".input-service-desc").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const s = formServices.find(item => item.id === e.target.dataset.id);
      if (s) s.descricao = e.target.value;
    });
  });

  tbody.querySelectorAll(".input-service-qtd").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const s = formServices.find(item => item.id === e.target.dataset.id);
      if (s) {
        s.qtd = Math.max(1, parseInt(e.target.value, 10) || 1);
        s.subtotal = s.qtd * s.valorUnitario;
        renderServicesTable();
        recalculateFinancials();
      }
    });
  });

  tbody.querySelectorAll(".input-service-price").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const s = formServices.find(item => item.id === e.target.dataset.id);
      if (s) {
        s.valorUnitario = Math.max(0, parseFloat(e.target.value) || 0);
        s.subtotal = s.qtd * s.valorUnitario;
        renderServicesTable();
        recalculateFinancials();
      }
    });
  });

  tbody.querySelectorAll(".btn-del-serv").forEach(btn => {
    btn.addEventListener("click", () => {
      removeServiceFromForm(btn.dataset.id);
    });
  });
}

// Manipulação de materiais no formulário
function addMaterialToForm(nome, qtd, valorUnitario) {
  const item = {
    id: "m_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    nome,
    qtd: Number(qtd) || 1,
    valorUnitario: Number(valorUnitario) || 0,
    subtotal: (Number(qtd) || 1) * (Number(valorUnitario) || 0)
  };
  formMaterials.push(item);
  renderMaterialsTable();
  recalculateFinancials();
}

function removeMaterialFromForm(id) {
  formMaterials = formMaterials.filter(m => m.id !== id);
  renderMaterialsTable();
  recalculateFinancials();
}

function renderMaterialsTable() {
  const tbody = document.getElementById("tbody-materials");
  if (!tbody) return;

  if (formMaterials.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="5" style="text-align: center; color: var(--color-muted); font-size: 13px;">Nenhum material cadastrado (se os materiais foram fornecidos pelo cliente, deixe em branco).</td></tr>`;
    return;
  }

  tbody.innerHTML = formMaterials.map(m => `
    <tr>
      <td>
        <input type="text" class="form-control form-control-sm input-mat-name" data-id="${m.id}" value="${escapeHTML(m.nome)}" placeholder="Nome do material">
      </td>
      <td style="text-align: center;">
        <input type="number" class="form-control form-control-sm input-mat-qtd" data-id="${m.id}" value="${m.qtd}" min="1" step="1" style="width: 70px; margin: 0 auto; text-align: center;">
      </td>
      <td style="text-align: right;">
        <input type="number" class="form-control form-control-sm input-mat-price" data-id="${m.id}" value="${m.valorUnitario}" min="0" step="0.50" style="width: 100px; margin-left: auto; text-align: right;">
      </td>
      <td style="text-align: right; font-weight: 700; color: var(--color-ink);">
        ${formatCurrency(m.subtotal)}
      </td>
      <td style="text-align: center;">
        <button type="button" class="btn-remove-row btn-del-mat" data-id="${m.id}" title="Remover este material">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll(".input-mat-name").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const m = formMaterials.find(item => item.id === e.target.dataset.id);
      if (m) m.nome = e.target.value;
    });
  });

  tbody.querySelectorAll(".input-mat-qtd").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const m = formMaterials.find(item => item.id === e.target.dataset.id);
      if (m) {
        m.qtd = Math.max(1, parseInt(e.target.value, 10) || 1);
        m.subtotal = m.qtd * m.valorUnitario;
        renderMaterialsTable();
        recalculateFinancials();
      }
    });
  });

  tbody.querySelectorAll(".input-mat-price").forEach(inp => {
    inp.addEventListener("input", (e) => {
      const m = formMaterials.find(item => item.id === e.target.dataset.id);
      if (m) {
        m.valorUnitario = Math.max(0, parseFloat(e.target.value) || 0);
        m.subtotal = m.qtd * m.valorUnitario;
        renderMaterialsTable();
        recalculateFinancials();
      }
    });
  });

  tbody.querySelectorAll(".btn-del-mat").forEach(btn => {
    btn.addEventListener("click", () => {
      removeMaterialFromForm(btn.dataset.id);
    });
  });
}

function recalculateFinancials() {
  const totalServ = formServices.reduce((acc, s) => acc + (s.subtotal || 0), 0);
  const totalMat = formMaterials.reduce((acc, m) => acc + (m.subtotal || 0), 0);
  const descInput = document.getElementById("field-desconto");
  const desconto = Math.max(0, parseFloat(descInput?.value) || 0);
  const totalGeral = Math.max(0, totalServ + totalMat - desconto);

  // Na tabela
  const cellSubServ = document.getElementById("cell-subtotal-services");
  if (cellSubServ) cellSubServ.textContent = formatCurrency(totalServ);

  const cellSubMat = document.getElementById("cell-subtotal-materials");
  if (cellSubMat) cellSubMat.textContent = formatCurrency(totalMat);

  // No box resumo
  const dServ = document.getElementById("display-total-services");
  const dMat = document.getElementById("display-total-materials");
  const dDesc = document.getElementById("display-total-discount");
  const dGrand = document.getElementById("display-grand-total");

  if (dServ) dServ.textContent = formatCurrency(totalServ);
  if (dMat) dMat.textContent = formatCurrency(totalMat);
  if (dDesc) dDesc.textContent = `- ${formatCurrency(desconto)}`;
  if (dGrand) dGrand.textContent = formatCurrency(totalGeral);

  updateOSInstallmentPreview(totalGeral);
}

function updateOSInstallmentPreview(total) {
  const paySelect = document.getElementById("field-forma-pagamento");
  const box = document.getElementById("box-os-parcelamento");
  if (!paySelect || !box) return;

  const isInstallment = paySelect.value.includes("com juros") || paySelect.value.includes("Parcelado");
  box.style.display = isInstallment ? "block" : "none";

  if (!isInstallment) return;

  const parcelas = document.getElementById("field-os-parcelas")?.value || 12;
  const taxa = document.getElementById("field-os-taxa-juros")?.value || 2.99;
  const sim = calculateInstallments(total, parcelas, taxa);

  const resumoEl = document.getElementById("display-os-parcelamento-resumo");
  if (resumoEl) {
    resumoEl.innerHTML = `<span>💡 Parcela estimada: <strong>${sim.installments}x de ${formatCurrency(sim.perInstallment)}</strong> (Total c/ juros: ${formatCurrency(sim.totalWithInterest)})</span>`;
  }
}

// Fotos
function setupPhotoUploads() {
  const cameraInput = document.getElementById("input-camera-photo");
  const galleryInput = document.getElementById("input-gallery-photo");

  const processFiles = (files) => {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        compressImage(e.target.result, 900, 0.75, (compressedDataUrl) => {
          formPhotos.push({
            id: "p_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            dataUrl: compressedDataUrl,
            tipo: formPhotos.length % 2 === 0 ? "antes" : "depois"
          });
          renderPhotosGrid();
        });
      };
      reader.readAsDataURL(file);
    });
  };

  cameraInput?.addEventListener("change", (e) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = "";
  });

  galleryInput?.addEventListener("change", (e) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = "";
  });
}

function compressImage(dataUrl, maxDim, quality, callback) {
  const img = new Image();
  img.onload = () => {
    let width = img.width;
    let height = img.height;

    if (width > height) {
      if (width > maxDim) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      }
    } else {
      if (height > maxDim) {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, width, height);
    callback(canvas.toDataURL("image/jpeg", quality));
  };
  img.src = dataUrl;
}

function renderPhotosGrid() {
  const grid = document.getElementById("photos-grid");
  if (!grid) return;

  grid.innerHTML = formPhotos.map((p, index) => `
    <div class="photo-preview-card">
      <img src="${p.dataUrl}" alt="Foto ${index + 1}">
      <span class="photo-badge-type ${p.tipo}">${p.tipo}</span>
      <button type="button" class="btn-delete-photo btn-del-photo" data-id="${p.id}" title="Excluir foto">&times;</button>
    </div>
  `).join("");

  grid.querySelectorAll(".btn-del-photo").forEach(btn => {
    btn.addEventListener("click", () => {
      formPhotos = formPhotos.filter(p => p.id !== btn.dataset.id);
      renderPhotosGrid();
    });
  });
}

// Salvar O.S.
function handleSaveOrder(openReportImmediately = false) {
  const clienteNome = (document.getElementById("field-cliente-nome")?.value || "").trim();
  const clienteTel = (document.getElementById("field-cliente-telefone")?.value || "").trim();
  const data = document.getElementById("field-data")?.value;
  const rua = (document.getElementById("field-endereco-rua")?.value || "").trim();
  const bairro = (document.getElementById("field-endereco-bairro")?.value || "").trim();

  if (!clienteNome) {
    alert("Por favor, preencha o Nome do Cliente.");
    document.getElementById("field-cliente-nome").focus();
    return;
  }

  if (!clienteTel) {
    alert("Por favor, informe o WhatsApp / Telefone do Cliente.");
    document.getElementById("field-cliente-telefone").focus();
    return;
  }

  if (!data) {
    alert("Por favor, selecione a Data do Atendimento.");
    document.getElementById("field-data").focus();
    return;
  }

  if (formServices.length === 0) {
    if (!confirm("Aviso: Nenhum serviço foi adicionado à lista. Deseja salvar mesmo assim?")) {
      return;
    }
  }

  const existingId = document.getElementById("field-os-id")?.value;
  const isEditing = Boolean(existingId);
  const osId = isEditing ? existingId : "os_" + Date.now();
  const osNumber = isEditing && activeOrder ? activeOrder.numero : generateNextOSNumber();

  const totalServ = formServices.reduce((acc, s) => acc + (s.subtotal || 0), 0);
  const totalMat = formMaterials.reduce((acc, m) => acc + (m.subtotal || 0), 0);
  const desconto = Math.max(0, parseFloat(document.getElementById("field-desconto")?.value) || 0);
  const totalGeral = Math.max(0, totalServ + totalMat - desconto);

  const osPayVal = document.getElementById("field-forma-pagamento")?.value || "Pix";
  let osParcelamento = null;
  if (osPayVal.includes("com juros") || osPayVal.includes("Parcelado")) {
    const pCount = document.getElementById("field-os-parcelas")?.value || 12;
    const pTaxa = document.getElementById("field-os-taxa-juros")?.value || 2.99;
    osParcelamento = calculateInstallments(totalGeral, pCount, pTaxa);
  }

  const newOrder = {
    id: osId,
    numero: osNumber,
    data: data,
    hora: document.getElementById("field-hora")?.value || "",
    tecnico: document.getElementById("field-tecnico")?.value || "Carlos Eduardo - Eletricista",
    status: document.getElementById("field-status")?.value || "concluido",
    cliente: {
      nome: clienteNome,
      telefone: clienteTel,
      cpf: (document.getElementById("field-cliente-cpf")?.value || "").trim(),
      email: (document.getElementById("field-cliente-email")?.value || "").trim(),
      tipoImovel: document.getElementById("field-tipo-imovel")?.value || "Residencial"
    },
    endereco: {
      rua: rua || "Não informada",
      bairro: bairro || "Saquarema",
      cidade: document.getElementById("field-endereco-cidade")?.value || "Saquarema - RJ",
      cep: document.getElementById("field-endereco-cep")?.value || "",
      referencia: document.getElementById("field-endereco-ref")?.value || "",
      lat: parseFloat(document.getElementById("field-geo-lat")?.value) || null,
      lng: parseFloat(document.getElementById("field-geo-lng")?.value) || null,
      precisao: parseFloat(document.getElementById("field-geo-accuracy")?.value) || null
    },
    servicos: formServices,
    materiais: formMaterials,
    fotos: formPhotos,
    parecerTecnico: document.getElementById("field-parecer-tecnico")?.value || "",
    garantia: document.getElementById("field-termo-garantia")?.value || "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra executada.",
    obsCliente: document.getElementById("field-obs-cliente")?.value || "",
    financeiro: {
      totalServicos: totalServ,
      totalMateriais: totalMat,
      desconto: desconto,
      valorTotal: totalGeral,
      formaPagamento: osPayVal,
      statusPagamento: document.getElementById("field-status-pagamento")?.value || "Pago",
      parcelamento: osParcelamento
    },
    assinatura: {
      dataUrl: hasSignature ? getSignatureDataUrl() : (activeOrder?.assinatura?.dataUrl || ""),
      nomeSignee: document.getElementById("field-nome-assinante")?.value || clienteNome
    }
  };

  if (isEditing) {
    const idx = workOrders.findIndex(item => item.id === osId);
    if (idx !== -1) {
      workOrders[idx] = newOrder;
    } else {
      workOrders.unshift(newOrder);
    }
    showToast(`Ordem de Serviço ${osNumber} atualizada.`);
  } else {
    workOrders.unshift(newOrder);
    showToast(`Ordem de Serviço ${osNumber} salva com sucesso!`);
  }

  saveData(true, newOrder);

  if (openReportImmediately) {
    openReportModal(newOrder);
  } else {
    switchTab("tab-list");
  }
}

// =============================================================================
// 7. GEOLOCALIZAÇÃO GPS E REVERSE GEOCODING
// =============================================================================
function setupGeolocation() {
  const btnCapture = document.getElementById("btn-capture-gps");
  if (!btnCapture) return;

  btnCapture.addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Seu navegador ou dispositivo não suporta Geolocalização GPS.");
      return;
    }

    const btnText = document.getElementById("gps-btn-text");
    btnCapture.classList.add("loading");
    if (btnText) btnText.textContent = "Obtendo GPS...";

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        btnCapture.classList.remove("loading");
        if (btnText) btnText.textContent = "Atualizar Localização (GPS)";

        document.getElementById("field-geo-lat").value = latitude;
        document.getElementById("field-geo-lng").value = longitude;
        document.getElementById("field-geo-accuracy").value = Math.round(accuracy);

        showGPSFeedback(latitude, longitude, accuracy);
        showToast("📍 Localização GPS capturada com sucesso!");

        // Reverse Geocoding via Nominatim (OpenStreetMap)
        await reverseGeocode(latitude, longitude);
      },
      (err) => {
        btnCapture.classList.remove("loading");
        if (btnText) btnText.textContent = "Obter Localização Atual (GPS)";
        console.warn("Erro ao obter GPS:", err.message);
        let msg = "Não foi possível capturar a localização.";
        if (err.code === 1) msg = "Permissão de localização negada pelo usuário.";
        else if (err.code === 2) msg = "Sinal de GPS indisponível.";
        else if (err.code === 3) msg = "Tempo esgotado ao buscar GPS.";
        alert(msg);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

function showGPSFeedback(lat, lng, accuracy = null) {
  const feedback = document.getElementById("gps-feedback");
  const coordsText = document.getElementById("gps-coords-text");
  const linkGoogle = document.getElementById("link-google-maps");
  const linkWaze = document.getElementById("link-waze");

  if (!feedback) return;

  const latFmt = lat.toFixed(5);
  const lngFmt = lng.toFixed(5);
  const accFmt = accuracy ? ` (precisão de ~${Math.round(accuracy)}m)` : "";

  coordsText.textContent = `📍 Coordenadas: ${latFmt}, ${lngFmt}${accFmt}`;
  linkGoogle.href = `https://www.google.com/maps?q=${lat},${lng}`;
  linkWaze.href = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;

  feedback.style.display = "flex";
}

async function reverseGeocode(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;
    const res = await fetch(url, { headers: { "Accept-Language": "pt-BR" } });
    if (!res.ok) return;

    const data = await res.json();
    if (!data || !data.address) return;

    const addr = data.address;
    const road = addr.road || addr.street || addr.pedestrian || "";
    const houseNumber = addr.house_number ? `, ${addr.house_number}` : "";
    const suburb = addr.suburb || addr.neighbourhood || addr.quarter || addr.city_district || "";
    const postcode = addr.postcode || "";
    const city = addr.city || addr.town || addr.municipality || "Saquarema";

    const ruaInput = document.getElementById("field-endereco-rua");
    const bairroInput = document.getElementById("field-endereco-bairro");
    const cepInput = document.getElementById("field-endereco-cep");
    const cidadeInput = document.getElementById("field-endereco-cidade");

    if (road && !ruaInput.value) {
      ruaInput.value = road + houseNumber;
    }

    if (suburb && !bairroInput.value) {
      bairroInput.value = suburb;
    }

    if (postcode && !cepInput.value) {
      cepInput.value = postcode;
    }

    if (cidadeInput) {
      cidadeInput.value = `${city} - RJ`;
    }
  } catch (e) {
    console.log("Geocoding reverso não pôde ser concluído:", e);
  }
}

// =============================================================================
// 8. CANVAS DE ASSINATURA DIGITAL
// =============================================================================
function setupSignaturePad() {
  sigCanvas = document.getElementById("signature-pad");
  if (!sigCanvas) return;
  sigCtx = sigCanvas.getContext("2d");

  // Ajusta resolução do canvas
  resizeCanvas();
  window.addEventListener("resize", () => {
    // Redimensiona mantendo traço se já existir
  });

  // Eventos Mouse
  sigCanvas.addEventListener("mousedown", startDrawing);
  sigCanvas.addEventListener("mousemove", draw);
  window.addEventListener("mouseup", stopDrawing);

  // Eventos Touch (Mobile)
  sigCanvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("mousedown", {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    sigCanvas.dispatchEvent(mouseEvent);
  }, { passive: false });

  sigCanvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("mousemove", {
      clientX: touch.clientX,
      clientY: touch.clientY
    });
    sigCanvas.dispatchEvent(mouseEvent);
  }, { passive: false });

  sigCanvas.addEventListener("touchend", (e) => {
    e.preventDefault();
    const mouseEvent = new MouseEvent("mouseup", {});
    sigCanvas.dispatchEvent(mouseEvent);
  }, { passive: false });

  // Botão Limpar
  document.getElementById("btn-clear-signature")?.addEventListener("click", clearSignature);
}

function resizeCanvas() {
  if (!sigCanvas || !sigCtx) return;
  const rect = sigCanvas.getBoundingClientRect();
  if (rect.width > 0) {
    sigCanvas.width = rect.width;
    sigCanvas.height = 180;
    sigCtx.lineWidth = 2.5;
    sigCtx.lineCap = "round";
    sigCtx.lineJoin = "round";
    sigCtx.strokeStyle = "#1b1e1d";
  }
}

function startDrawing(e) {
  isDrawing = true;
  hasSignature = true;
  const rect = sigCanvas.getBoundingClientRect();
  sigCtx.beginPath();
  sigCtx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function draw(e) {
  if (!isDrawing) return;
  const rect = sigCanvas.getBoundingClientRect();
  sigCtx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
  sigCtx.stroke();
}

function stopDrawing() {
  if (isDrawing) {
    isDrawing = false;
    sigCtx.closePath();
  }
}

function clearSignature() {
  if (!sigCtx || !sigCanvas) return;
  sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  hasSignature = false;
}

function getSignatureDataUrl() {
  if (!sigCanvas || !hasSignature) return "";
  return sigCanvas.toDataURL("image/png");
}

function loadSignatureFromDataUrl(dataUrl) {
  if (!dataUrl || !sigCtx) return;
  const img = new Image();
  img.onload = () => {
    clearSignature();
    sigCtx.drawImage(img, 0, 0, sigCanvas.width, sigCanvas.height);
    hasSignature = true;
  };
  img.src = dataUrl;
}

// =============================================================================
// 9. RELATÓRIO OFICIAL / IMPRESSÃO & WHATSAPP
// =============================================================================
let currentReportOrder = null;

function setupReportModal() {
  const modal = document.getElementById("modal-report");
  const btnClose = document.getElementById("btn-close-report");
  const btnPrint = document.getElementById("btn-report-print");
  const btnWhatsApp = document.getElementById("btn-report-whatsapp");
  const btnEdit = document.getElementById("btn-report-edit");

  btnClose?.addEventListener("click", () => {
    modal.style.display = "none";
  });

  btnPrint?.addEventListener("click", () => {
    window.print();
  });

  btnWhatsApp?.addEventListener("click", () => {
    if (currentReportOrder) {
      sendOrderViaWhatsApp(currentReportOrder);
    }
  });

  btnEdit?.addEventListener("click", () => {
    if (currentReportOrder) {
      modal.style.display = "none";
      openNewForm(currentReportOrder);
    }
  });

  // Fechar ao clicar fora do documento
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

function openReportModal(os) {
  currentReportOrder = os;
  const modal = document.getElementById("modal-report");

  // Meta
  document.getElementById("toolbar-os-num").textContent = os.numero;
  document.getElementById("doc-os-number").textContent = os.numero;
  document.getElementById("doc-date").textContent = formatDateBR(os.data);

  const statusBadge = document.getElementById("doc-status-badge");
  const statusLabels = {
    concluido: "CONCLUÍDO",
    em_andamento: "EM ANDAMENTO",
    orcamento: "ORÇAMENTO",
    aguardando_peca: "AGUARDANDO PEÇA"
  };
  statusBadge.textContent = statusLabels[os.status] || (os.status || "").toUpperCase();

  // Cliente
  document.getElementById("doc-client-name").textContent = os.cliente?.nome || "Não informado";
  document.getElementById("doc-client-phone").textContent = os.cliente?.telefone || "Não informado";
  document.getElementById("doc-client-cpf").textContent = os.cliente?.cpf || "Não informado";
  document.getElementById("doc-client-tipo").textContent = os.cliente?.tipoImovel || "Residencial";

  // Localização
  document.getElementById("doc-location-address").textContent = os.endereco?.rua || "Endereço não informado";
  document.getElementById("doc-location-bairro").textContent = `${os.endereco?.bairro || "Saquarema"} · ${os.endereco?.cidade || "Saquarema - RJ"}`;
  document.getElementById("doc-location-ref").textContent = os.endereco?.referencia || "Sem ponto de referência";

  const coordsRow = document.querySelector(".doc-coords-row");
  const coordsEl = document.getElementById("doc-location-coords");
  if (os.endereco?.lat && os.endereco?.lng) {
    coordsEl.textContent = `${os.endereco.lat.toFixed(5)}, ${os.endereco.lng.toFixed(5)} (GPS)`;
    coordsRow.style.display = "flex";
  } else {
    coordsRow.style.display = "none";
  }

  // Técnico e Horário
  document.getElementById("doc-technician").textContent = os.tecnico || "Equipe Helptec";
  document.getElementById("doc-time").textContent = os.hora ? `${os.hora}h` : "Não registrado";

  // Serviços Tabela
  const tbodyServ = document.getElementById("doc-tbody-services");
  tbodyServ.innerHTML = (os.servicos || []).map(s => `
    <tr>
      <td>
        <strong>${escapeHTML(s.nome)}</strong>
        ${s.descricao ? `<div style="font-size:11px;color:#555;margin-top:2px;">${escapeHTML(s.descricao)}</div>` : ""}
      </td>
      <td style="text-align: center;">${s.qtd}</td>
      <td style="text-align: right;">${formatCurrency(s.valorUnitario)}</td>
      <td style="text-align: right; font-weight: 700;">${formatCurrency(s.subtotal)}</td>
    </tr>
  `).join("") || '<tr><td colspan="4" style="text-align:center;color:#666;">Nenhum serviço discriminado</td></tr>';

  // Materiais Tabela
  const secMat = document.getElementById("doc-section-materials");
  const tbodyMat = document.getElementById("doc-tbody-materials");
  if (os.materiais && os.materiais.length > 0) {
    tbodyMat.innerHTML = os.materiais.map(m => `
      <tr>
        <td>${escapeHTML(m.nome)}</td>
        <td style="text-align: center;">${m.qtd}</td>
        <td style="text-align: right;">${formatCurrency(m.valorUnitario)}</td>
        <td style="text-align: right; font-weight: 700;">${formatCurrency(m.subtotal)}</td>
      </tr>
    `).join("");
    secMat.style.display = "block";
  } else {
    secMat.style.display = "none";
  }

  // Parecer Técnico & Garantia
  document.getElementById("doc-technical-notes").textContent = os.parecerTecnico || "Serviço executado de acordo com as normas técnicas vigentes e boas práticas da engenharia.";
  document.getElementById("doc-warranty-text").textContent = os.garantia || "Garantia legal de 90 dias conforme Art. 26 do Código de Defesa do Consumidor.";

  const recText = document.getElementById("doc-recommendations-text");
  if (os.obsCliente) {
    recText.textContent = `Observação ao cliente: ${os.obsCliente}`;
    recText.style.display = "block";
  } else {
    recText.style.display = "none";
  }

  // Fotos
  const secPhotos = document.getElementById("doc-section-photos");
  const photosContainer = document.getElementById("doc-photos-container");
  if (os.fotos && os.fotos.length > 0) {
    photosContainer.innerHTML = os.fotos.map((p, idx) => `
      <div class="doc-photo-box">
        <img src="${p.dataUrl}" alt="Registro ${idx + 1}">
        <span class="doc-photo-caption">${p.tipo.toUpperCase()}</span>
      </div>
    `).join("");
    secPhotos.style.display = "block";
  } else {
    secPhotos.style.display = "none";
  }

  // Totais e Financeiro
  const fin = os.financeiro || {};
  document.getElementById("doc-total-services").textContent = formatCurrency(fin.totalServicos || 0);

  const lineMat = document.getElementById("doc-line-materials");
  if (fin.totalMateriais > 0) {
    document.getElementById("doc-total-materials").textContent = formatCurrency(fin.totalMateriais);
    lineMat.style.display = "flex";
  } else {
    lineMat.style.display = "none";
  }

  const lineDesc = document.getElementById("doc-line-discount");
  if (fin.desconto > 0) {
    document.getElementById("doc-total-discount").textContent = `- ${formatCurrency(fin.desconto)}`;
    lineDesc.style.display = "flex";
  } else {
    lineDesc.style.display = "none";
  }

  document.getElementById("doc-grand-total").textContent = formatCurrency(fin.valorTotal || 0);
  const docParcelaOS = fin.parcelamento ? ` (${fin.parcelamento.installments}x de ${formatCurrency(fin.parcelamento.perInstallment)})` : "";
  document.getElementById("doc-payment-info").textContent = `Forma de Pagamento: ${fin.formaPagamento || "Pix"}${docParcelaOS} (${fin.statusPagamento || "Pago"})`;

  // Assinaturas
  document.getElementById("doc-sig-technician").textContent = os.tecnico || "Carlos Eduardo (Helptec Lagos)";

  const sigImg = document.getElementById("doc-client-signature-img");
  const sigName = document.getElementById("doc-sig-client");
  if (os.assinatura?.dataUrl) {
    sigImg.src = os.assinatura.dataUrl;
    sigImg.style.display = "block";
  } else {
    sigImg.style.display = "none";
  }
  sigName.textContent = os.assinatura?.nomeSignee || os.cliente?.nome || "Assinatura do Cliente";

  modal.style.display = "flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function sendOrderViaWhatsApp(os) {
  const targetPhone = formatWhatsAppPhone(os.cliente?.telefone);
  const servicosTexto = (os.servicos || []).map(s => `  • ${s.nome} (Qtd: ${s.qtd}) - ${formatCurrency(s.subtotal)}`).join("\n");
  const materiaisTexto = (os.materiais && os.materiais.length > 0)
    ? "\n📦 *Materiais aplicados:*\n" + os.materiais.map(m => `  • ${m.nome} (Qtd: ${m.qtd}) - ${formatCurrency(m.subtotal)}`).join("\n")
    : "";

  const coordsLink = (os.endereco?.lat && os.endereco?.lng)
    ? `\n📍 *Localização GPS:* https://www.google.com/maps?q=${os.endereco.lat},${os.endereco.lng}`
    : "";

  const parcelamentoOSTexto = os.financeiro?.parcelamento
    ? `\n   💳 *Opção Parcelada:* ${os.financeiro.parcelamento.installments}x de ${formatCurrency(os.financeiro.parcelamento.perInstallment)} (Total c/ taxa: ${formatCurrency(os.financeiro.parcelamento.totalWithInterest)})`
    : "";

  const mensagem = `*HELPTEC LAGOS - RELATÓRIO DE ATENDIMENTO TÉCNICO*
=========================================
📄 *O.S. Nº:* ${os.numero}
🗓️ *Data:* ${formatDateBR(os.data)}
👤 *Cliente:* ${os.cliente?.nome || "Cliente"}
🏡 *Endereço:* ${os.endereco?.rua || ""}, ${os.endereco?.bairro || "Saquarema"} - ${os.endereco?.cidade || "Saquarema/RJ"}${coordsLink}
👨‍🔧 *Técnico:* ${os.tecnico || "Helptec Lagos"}

🔧 *SERVIÇOS REALIZADOS:*
${servicosTexto || "  • Conforme parecer técnico"}${materiaisTexto}

💰 *RESUMO FINANCEIRO:*
• Total dos Serviços: ${formatCurrency(os.financeiro?.totalServicos || 0)}${os.financeiro?.totalMateriais > 0 ? `\n• Total de Peças: ${formatCurrency(os.financeiro.totalMateriais)}` : ""}${os.financeiro?.desconto > 0 ? `\n• Desconto: - ${formatCurrency(os.financeiro.desconto)}` : ""}
⭐ *VALOR TOTAL: ${formatCurrency(os.financeiro?.valorTotal || 0)}*
💳 *Pagamento:* ${os.financeiro?.formaPagamento || "Pix"} (${os.financeiro?.statusPagamento || "Pago"})${parcelamentoOSTexto}

🛡️ *GARANTIA:* ${os.garantia || "Garantia de 90 dias sobre a mão de obra."}

Agradecemos a confiança! Em caso de dúvidas, estamos à disposição:
📞 WhatsApp Helptec Lagos: (22) 99820-2012
🌐 Site: https://helpteclagos.com.br
Instagram: @helpteclagos`;

  const encoded = encodeURIComponent(mensagem);
  const waUrl = targetPhone
    ? `https://wa.me/${targetPhone}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  window.open(waUrl, "_blank");
}

// =============================================================================
// 10. PAINEL DO ADMINISTRADOR, FATURAMENTO POR PERÍODO, METAS & COMISSÕES
// =============================================================================

function setupAdminModule() {
  // 1. Chips de seleção de período (Esta Semana, Este Mês, Mês Anterior, Todo o Histórico)
  const periodChips = document.querySelectorAll(".period-chip");
  periodChips.forEach(chip => {
    chip.addEventListener("click", () => {
      periodChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentAdminPeriod = chip.dataset.period || "mes_atual";
      renderDashboard();
    });
  });

  // 2. Modais de Configuração de Metas & Comissões
  const modalSettings = document.getElementById("modal-admin-settings");
  const btnOpenGoals = document.getElementById("btn-open-admin-goals");
  const btnQuickEdit = document.getElementById("btn-quick-edit-goals");
  const btnCloseSettings = document.getElementById("btn-close-admin-settings");
  const btnCancelSettings = document.getElementById("btn-cancel-admin-settings");
  const btnSaveSettings = document.getElementById("btn-save-admin-settings");
  const btnAddTech = document.getElementById("btn-add-tech-row");

  const openAdminModal = () => {
    document.getElementById("admin-meta-mes").value = adminConfig.metaMensalFaturamento || 20000;
    document.getElementById("admin-meta-os").value = adminConfig.metaMensalAtendimentos || 30;
    document.getElementById("admin-meta-semana").value = adminConfig.metaSemanalFaturamento || 5000;
    renderAdminTechsConfigRows();
    if (modalSettings) modalSettings.style.display = "flex";
  };

  const closeAdminModal = () => {
    if (modalSettings) modalSettings.style.display = "none";
  };

  btnOpenGoals?.addEventListener("click", openAdminModal);
  btnQuickEdit?.addEventListener("click", openAdminModal);
  btnCloseSettings?.addEventListener("click", closeAdminModal);
  btnCancelSettings?.addEventListener("click", closeAdminModal);

  modalSettings?.addEventListener("click", (e) => {
    if (e.target === modalSettings) closeAdminModal();
  });

  // Salvar Metas e Comissões
  btnSaveSettings?.addEventListener("click", () => {
    const metaMes = Number(document.getElementById("admin-meta-mes").value) || 20000;
    const metaOS = Number(document.getElementById("admin-meta-os").value) || 30;
    const metaSemana = Number(document.getElementById("admin-meta-semana").value) || 5000;

    // Coleta técnicos da lista
    const updatedTechs = [];
    document.querySelectorAll(".admin-tech-config-row").forEach(row => {
      const name = row.querySelector(".tech-name-input")?.value.trim();
      const comm = Number(row.querySelector(".tech-comm-input")?.value) || 40;
      const pix = row.querySelector(".tech-pix-input")?.value.trim() || "";

      if (name) {
        updatedTechs.push({
          nome: name,
          comissao: comm,
          chavePix: pix,
          tel: pix.replace(/\D/g, "").length >= 10 ? pix.replace(/\D/g, "") : ""
        });
      }
    });

    adminConfig.metaMensalFaturamento = metaMes;
    adminConfig.metaMensalAtendimentos = metaOS;
    adminConfig.metaSemanalFaturamento = metaSemana;
    if (updatedTechs.length > 0) {
      adminConfig.tecnicos = updatedTechs;
    }

    saveAdminConfig();
    closeAdminModal();
    renderDashboard();
    showToast("🎯 Metas e comissões da Helptec atualizadas com sucesso!");
  });

  // Adicionar novo técnico
  btnAddTech?.addEventListener("click", () => {
    const list = document.getElementById("admin-techs-list");
    if (!list) return;

    const row = document.createElement("div");
    row.className = "admin-tech-config-row";
    row.innerHTML = `
      <input type="text" class="form-control tech-name-input" placeholder="Nome do Técnico (ex: Lucas Silva)">
      <div style="display:flex;align-items:center;gap:4px;">
        <input type="number" class="form-control tech-comm-input" value="40" min="0" max="100" style="text-align:center;">
        <span style="font-weight:700;">%</span>
      </div>
      <input type="text" class="form-control tech-pix-input" placeholder="Chave Pix (Telefone/CPF/E-mail)">
      <button type="button" class="btn-remove-row" onclick="this.closest('.admin-tech-config-row').remove()">&times;</button>
    `;
    list.appendChild(row);
  });

  // 3. Modal de Extrato do Técnico
  const modalStatement = document.getElementById("modal-tech-statement");
  const btnCloseStatement = document.getElementById("btn-close-tech-statement");
  const btnCloseStatementFoot = document.getElementById("btn-close-statement-footer");
  const btnStatementWA = document.getElementById("btn-tech-statement-wa");

  const closeStatementModal = () => {
    if (modalStatement) modalStatement.style.display = "none";
  };

  btnCloseStatement?.addEventListener("click", closeStatementModal);
  btnCloseStatementFoot?.addEventListener("click", closeStatementModal);
  modalStatement?.addEventListener("click", (e) => {
    if (e.target === modalStatement) closeStatementModal();
  });

  btnStatementWA?.addEventListener("click", () => {
    if (currentStatementTech) {
      sendTechStatementViaWhatsApp(currentStatementTech);
    }
  });
}

function renderAdminTechsConfigRows() {
  const container = document.getElementById("admin-techs-list");
  if (!container) return;

  const techs = adminConfig.tecnicos || [];
  container.innerHTML = techs.map((t, idx) => `
    <div class="admin-tech-config-row" data-idx="${idx}">
      <input type="text" class="form-control tech-name-input" value="${escapeHTML(t.nome)}" placeholder="Nome do Técnico">
      <div style="display:flex;align-items:center;gap:4px;">
        <input type="number" class="form-control tech-comm-input" value="${t.comissao || 40}" min="0" max="100" style="text-align:center;">
        <span style="font-weight:700;">%</span>
      </div>
      <input type="text" class="form-control tech-pix-input" value="${escapeHTML(t.chavePix || "")}" placeholder="Chave Pix">
      <button type="button" class="btn-remove-row" onclick="this.closest('.admin-tech-config-row').remove()" title="Remover técnico">&times;</button>
    </div>
  `).join("");
}

function getPeriodDateBounds(periodKey) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  if (periodKey === "semana_atual") {
    const dayOfWeek = now.getDay();
    const diffToMonday = (dayOfWeek + 6) % 7;
    const monday = new Date(now);
    monday.setDate(now.getDate() - diffToMonday);
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    const mondayStr = monday.toISOString().split("T")[0];
    const sundayStr = sunday.toISOString().split("T")[0];
    const label = `${formatDateBR(mondayStr)} a ${formatDateBR(sundayStr)} (Semana Atual)`;
    return { start: monday, end: sunday, label, isWeek: true, isMonth: false };
  } else if (periodKey === "mes_atual") {
    const start = new Date(year, month, 1, 0, 0, 0, 0);
    const end = new Date(year, month + 1, 0, 23, 59, 59, 999);
    const monthName = now.toLocaleString("pt-BR", { month: "long" });
    const capitalized = monthName.charAt(0).toUpperCase() + monthName.slice(1);
    const label = `${capitalized} de ${year} (Mês Atual)`;
    return { start, end, label, isWeek: false, isMonth: true };
  } else if (periodKey === "mes_anterior") {
    const start = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const end = new Date(year, month, 0, 23, 59, 59, 999);
    const prevDate = new Date(year, month - 1, 1);
    const monthName = prevDate.toLocaleString("pt-BR", { month: "long" });
    const capitalized = monthName.charAt(0).toUpperCase() + monthName.slice(1);
    const label = `${capitalized} de ${prevDate.getFullYear()} (Mês Anterior)`;
    return { start, end, label, isWeek: false, isMonth: true };
  } else {
    return { start: new Date(2000, 0, 1), end: new Date(2100, 0, 1), label: "Todo o Histórico Cadastrado", isWeek: false, isMonth: false };
  }
}

function renderDashboard() {
  const bounds = getPeriodDateBounds(currentAdminPeriod);

  // 1. Atualiza rótulo e dicas de período
  const periodLabelEl = document.getElementById("admin-period-label");
  if (periodLabelEl) periodLabelEl.textContent = bounds.label;

  const hintEl = document.getElementById("goals-period-hint");
  if (hintEl) {
    hintEl.textContent = bounds.isWeek
      ? "Meta proporcional calculada para a semana selecionada"
      : (bounds.isMonth ? "Meta da Helptec calculada para o mês selecionado" : "Metas calculadas sobre o histórico geral");
  }

  // 2. Filtra Ordens de Serviço dentro do período selecionado
  const periodOrders = workOrders.filter(os => {
    if (!os.data) return false;
    const osDate = new Date(os.data + "T12:00:00");
    return osDate >= bounds.start && osDate <= bounds.end;
  });

  // Ordens concluídas representam faturamento realizado e base de comissão
  const concluidasPeriodo = periodOrders.filter(os => os.status === "concluido");

  const faturamentoTotal = concluidasPeriodo.reduce((sum, os) => sum + (os.financeiro?.valorTotal || 0), 0);
  const totalMaoDeObra = concluidasPeriodo.reduce((sum, os) => sum + (os.financeiro?.totalServicos || 0), 0);

  // 3. Calcula comissões individuais por técnico
  const techStats = {};

  // Inicializa mapa com os técnicos cadastrados
  (adminConfig.tecnicos || []).forEach(t => {
    techStats[t.nome] = {
      nome: t.nome,
      comissaoPct: Number(t.comissao) || 40,
      chavePix: t.chavePix || "",
      tel: t.tel || "",
      concluidas: 0,
      totalMaoDeObra: 0,
      totalRepasse: 0,
      orders: []
    };
  });

  concluidasPeriodo.forEach(os => {
    const tecNome = os.tecnico || "Fernando Silva - Climatização";
    if (!techStats[tecNome]) {
      techStats[tecNome] = {
        nome: tecNome,
        comissaoPct: 40,
        chavePix: "",
        tel: "",
        concluidas: 0,
        totalMaoDeObra: 0,
        totalRepasse: 0,
        orders: []
      };
    }

    const maoDeObra = Number(os.financeiro?.totalServicos) || 0;
    const repasse = (maoDeObra * techStats[tecNome].comissaoPct) / 100;

    techStats[tecNome].concluidas += 1;
    techStats[tecNome].totalMaoDeObra += maoDeObra;
    techStats[tecNome].totalRepasse += repasse;
    techStats[tecNome].orders.push({
      ...os,
      repasseItem: repasse
    });
  });

  const totalComissoes = Object.values(techStats).reduce((sum, t) => sum + t.totalRepasse, 0);
  const lucroEmpresa = Math.max(0, faturamentoTotal - totalComissoes);

  // 4. Atualiza KPIs do Administrador
  const kpiFat = document.getElementById("kpi-faturamento");
  const kpiServ = document.getElementById("kpi-servicos-total");
  const kpiCom = document.getElementById("kpi-comissoes-total");
  const kpiLucro = document.getElementById("kpi-lucro-empresa");
  const subFat = document.getElementById("kpi-faturamento-sub");

  if (kpiFat) kpiFat.textContent = formatCurrency(faturamentoTotal);
  if (kpiServ) kpiServ.textContent = formatCurrency(totalMaoDeObra);
  if (kpiCom) kpiCom.textContent = formatCurrency(totalComissoes);
  if (kpiLucro) kpiLucro.textContent = formatCurrency(lucroEmpresa);
  if (subFat) subFat.textContent = `${concluidasPeriodo.length} O.S. concluída(s) no período`;

  // 5. Atualiza Metas
  renderAdminGoals(faturamentoTotal, concluidasPeriodo.length, bounds);

  // 6. Atualiza Tabela de Comissões por Técnico
  renderTechCommissionsTable(techStats);

  // 6.1 Atualiza Gestão de Técnicos e Credenciais (Acesso do Administrador)
  renderAdminTechUsersGrid();

  // 7. Gráficos de Especialidades e Bairros no período selecionado
  renderCategoryBars(periodOrders.length > 0 ? periodOrders : workOrders);
  renderBairrosBars(periodOrders.length > 0 ? periodOrders : workOrders);

  // 8. Tabela de Atendimentos do Período
  renderRecentPeriodOrdersTable(periodOrders.length > 0 ? periodOrders : workOrders);
}

function renderAdminGoals(currentRev, currentOrdersCount, bounds) {
  let targetRev = Number(adminConfig.metaMensalFaturamento) || 20000;
  let targetOrders = Number(adminConfig.metaMensalAtendimentos) || 30;

  if (bounds.isWeek) {
    targetRev = Number(adminConfig.metaSemanalFaturamento) || 5000;
    targetOrders = Math.max(1, Math.round(targetOrders / 4));
  }

  const pctRev = targetRev > 0 ? Math.min(100, Math.round((currentRev / targetRev) * 100)) : 0;
  const pctOrders = targetOrders > 0 ? Math.min(100, Math.round((currentOrdersCount / targetOrders) * 100)) : 0;

  // Meta 1: Faturamento
  const currRevEl = document.getElementById("goal-curr-revenue");
  const targetRevEl = document.getElementById("goal-target-revenue");
  const fillRevEl = document.getElementById("goal-revenue-progress");
  const pctRevEl = document.getElementById("goal-revenue-pct");
  const remRevEl = document.getElementById("goal-revenue-remaining");

  if (currRevEl) currRevEl.textContent = formatCurrency(currentRev);
  if (targetRevEl) targetRevEl.textContent = formatCurrency(targetRev);
  if (fillRevEl) fillRevEl.style.width = `${pctRev}%`;
  if (pctRevEl) pctRevEl.textContent = `${pctRev}% atingido`;

  if (remRevEl) {
    if (currentRev >= targetRev) {
      remRevEl.innerHTML = `<strong style="color:#2e7d32;">🎉 Parabéns! Meta batida!</strong>`;
    } else {
      remRevEl.textContent = `Faltam ${formatCurrency(targetRev - currentRev)} para a meta`;
    }
  }

  // Meta 2: Atendimentos
  const currOrdEl = document.getElementById("goal-curr-orders");
  const targetOrdEl = document.getElementById("goal-target-orders");
  const fillOrdEl = document.getElementById("goal-orders-progress");
  const pctOrdEl = document.getElementById("goal-orders-pct");
  const remOrdEl = document.getElementById("goal-orders-remaining");

  if (currOrdEl) currOrdEl.textContent = `${currentOrdersCount} O.S.`;
  if (targetOrdEl) targetOrdEl.textContent = `${targetOrders} O.S.`;
  if (fillOrdEl) fillOrdEl.style.width = `${pctOrders}%`;
  if (pctOrdEl) pctOrdEl.textContent = `${pctOrders}% concluído`;

  if (remOrdEl) {
    if (currentOrdersCount >= targetOrders) {
      remOrdEl.innerHTML = `<strong style="color:#0277bd;">🎉 Meta de atendimentos superada!</strong>`;
    } else {
      remOrdEl.textContent = `Faltam ${targetOrders - currentOrdersCount} atendimento(s)`;
    }
  }
}

function renderTechCommissionsTable(techStats) {
  const tbody = document.getElementById("tbody-tech-commissions");
  if (!tbody) return;

  const techsArray = Object.values(techStats);
  if (techsArray.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:16px;color:var(--color-muted);">Nenhum técnico cadastrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = techsArray.map(tech => {
    const parts = tech.nome.split(" - ");
    const nameOnly = parts[0] || tech.nome;
    const specOnly = parts[1] || "Técnico Geral";
    const initial = nameOnly.charAt(0).toUpperCase();

    return `
      <tr>
        <td>
          <div class="tech-name-cell">
            <div class="tech-avatar">${initial}</div>
            <div class="tech-info-text">
              <strong>${escapeHTML(nameOnly)}</strong>
              <span>${escapeHTML(specOnly)}</span>
            </div>
          </div>
        </td>
        <td style="text-align:center;">
          <span class="badge" style="background:#eaf1ed;color:var(--color-green);font-size:12px;padding:3px 8px;">${tech.concluidas} O.S.</span>
        </td>
        <td style="text-align:right;font-weight:600;">
          ${formatCurrency(tech.totalMaoDeObra)}
        </td>
        <td style="text-align:center;">
          <div style="display:inline-flex;align-items:center;gap:3px;">
            <input type="number" class="input-pct-comm" value="${tech.comissaoPct}" min="0" max="100" data-tech="${escapeHTML(tech.nome)}" onchange="updateTechCommissionPct('${escapeHTML(tech.nome)}', this.value)">
            <span style="font-size:12px;font-weight:700;">%</span>
          </div>
        </td>
        <td style="text-align:right;">
          <strong style="color:var(--color-green);font-size:15px;">${formatCurrency(tech.totalRepasse)}</strong>
        </td>
        <td style="text-align:right;font-size:12px;color:var(--color-muted);">
          ${escapeHTML(tech.chavePix || "Não informada")}
        </td>
        <td style="text-align:center;">
          <div style="display:flex;align-items:center;justify-content:center;gap:6px;">
            <button type="button" class="btn btn-whatsapp btn-sm btn-tech-wa" data-tech="${escapeHTML(tech.nome)}" title="Enviar Extrato no WhatsApp do Técnico">
              <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
              <span>WhatsApp</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm btn-tech-statement" data-tech="${escapeHTML(tech.nome)}" title="Ver Demonstrativo das O.S.">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  // Eventos de clique nos botões da tabela
  tbody.querySelectorAll(".btn-tech-wa").forEach(btn => {
    btn.addEventListener("click", () => {
      const techName = btn.dataset.tech;
      const tech = techStats[techName];
      if (tech) sendTechStatementViaWhatsApp(tech);
    });
  });

  tbody.querySelectorAll(".btn-tech-statement").forEach(btn => {
    btn.addEventListener("click", () => {
      const techName = btn.dataset.tech;
      const tech = techStats[techName];
      if (tech) openTechStatementModal(tech);
    });
  });
}

window.updateTechCommissionPct = function(techName, newPct) {
  const pct = Number(newPct) || 0;
  const existing = (adminConfig.tecnicos || []).find(t => t.nome === techName);
  if (existing) {
    existing.comissao = pct;
  } else {
    adminConfig.tecnicos = adminConfig.tecnicos || [];
    adminConfig.tecnicos.push({ nome: techName, comissao: pct, chavePix: "", tel: "" });
  }

  saveAdminConfig();
  renderDashboard();
  showToast(`Comissão de ${techName} atualizada para ${pct}%`);
};

function sendTechStatementViaWhatsApp(tech) {
  const targetPhone = formatWhatsAppPhone(tech.tel || tech.chavePix);
  const bounds = getPeriodDateBounds(currentAdminPeriod);

  const ordersList = (tech.orders || []).map(o => {
    const servicosNomes = (o.servicos || []).map(s => s.nome).join(", ");
    return `  • *${o.numero}* (${formatDateBR(o.data)}): Mão de Obra ${formatCurrency(o.financeiro?.totalServicos || 0)} ➔ Comissão ${tech.comissaoPct}%: *${formatCurrency(o.repasseItem)}*\n    _Cliente: ${o.cliente?.nome || "Cliente"} (${o.endereco?.bairro || "Saquarema"}) - ${servicosNomes}_`;
  }).join("\n\n");

  const mensagem = `👷 *HELPTEC LAGOS - FECHAMENTO DE COMISSÃO* 👷
=========================================
👨‍🔧 *Técnico:* ${tech.nome}
🗓️ *Período:* ${bounds.label}
📋 *Atendimentos Concluídos:* ${tech.concluidas} O.S.
💰 *Mão de Obra Total Gerada:* ${formatCurrency(tech.totalMaoDeObra)}
🏷️ *Porcentagem de Repasse:* ${tech.comissaoPct}%

🛠️ *DISCRIMINAÇÃO DOS ATENDIMENTOS:*
${ordersList || "  • Nenhum atendimento com mão de obra discriminada no período."}

-----------------------------------------
💵 *VALOR LÍQUIDO A RECEBER:* *${formatCurrency(tech.totalRepasse)}*
${tech.chavePix ? `💳 *Chave Pix para Depósito:* ${tech.chavePix}\n` : ""}
Muito obrigado pelo compromisso e qualidade técnica na Helptec Lagos!
Em caso de dúvidas na conferência, estamos à disposição.`;

  const encoded = encodeURIComponent(mensagem);
  const waUrl = targetPhone
    ? `https://wa.me/${targetPhone}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  window.open(waUrl, "_blank");
}

function openTechStatementModal(tech) {
  currentStatementTech = tech;
  const modal = document.getElementById("modal-tech-statement");
  if (!modal) return;

  const bounds = getPeriodDateBounds(currentAdminPeriod);

  document.getElementById("tech-statement-name").textContent = `Extrato: ${tech.nome}`;
  document.getElementById("tech-statement-period").textContent = `Período: ${bounds.label} · Comissão: ${tech.comissaoPct}%`;

  const tbody = document.getElementById("tech-statement-tbody");
  if (!tbody) return;

  if (!tech.orders || tech.orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:16px;color:var(--color-muted);">Nenhum atendimento concluído por este técnico no período selecionado.</td></tr>`;
  } else {
    tbody.innerHTML = tech.orders.map(o => `
      <tr>
        <td><strong>${escapeHTML(o.numero)}</strong></td>
        <td>${formatDateBR(o.data)}</td>
        <td>${escapeHTML(o.cliente?.nome || "Cliente")}</td>
        <td style="font-size:12px;">${escapeHTML((o.servicos || []).map(s => s.nome).join("; "))}</td>
        <td style="text-align:right;">${formatCurrency(o.financeiro?.totalServicos || 0)}</td>
        <td style="text-align:center;">${tech.comissaoPct}%</td>
        <td style="text-align:right;font-weight:700;color:var(--color-green);">${formatCurrency(o.repasseItem)}</td>
      </tr>
    `).join("");
  }

  document.getElementById("tech-statement-total-serv").textContent = formatCurrency(tech.totalMaoDeObra);
  document.getElementById("tech-statement-total-repasse").textContent = formatCurrency(tech.totalRepasse);

  modal.style.display = "flex";
}

function renderRecentPeriodOrdersTable(ordersList) {
  const tbody = document.getElementById("tbody-recent-os");
  if (!tbody) return;

  const sorted = [...ordersList].sort((a, b) => new Date(b.data || 0) - new Date(a.data || 0)).slice(0, 10);

  const statusLabels = {
    concluido: "Concluído",
    em_andamento: "Em Andamento",
    orcamento: "Orçamento",
    aguardando_peca: "Aguardando"
  };

  tbody.innerHTML = sorted.map(os => `
    <tr>
      <td><strong>${escapeHTML(os.numero)}</strong></td>
      <td>${formatDateBR(os.data)}</td>
      <td>${escapeHTML(os.cliente?.nome || "")}</td>
      <td>${escapeHTML(os.endereco?.bairro || "Saquarema")}</td>
      <td>${escapeHTML(os.tecnico ? os.tecnico.split(" - ")[0] : "")}</td>
      <td><strong>${formatCurrency(os.financeiro?.valorTotal || 0)}</strong></td>
      <td><span class="badge-status ${os.status}" style="font-size:10px;padding:2px 8px;">${statusLabels[os.status] || os.status}</span></td>
    </tr>
  `).join("") || '<tr><td colspan="7" style="text-align:center;padding:12px;">Nenhum atendimento registrado no período selecionado.</td></tr>';
}

// =============================================================================
// GESTÃO DE TÉCNICOS & CONTROLE DE ACESSO (PAINEL DO ADMINISTRADOR)
// =============================================================================
function renderAdminTechUsersGrid() {
  const container = document.getElementById("admin-tech-users-grid");
  if (!container) return;

  const techs = systemUsers.filter(u => u.role === "tecnico");

  if (techs.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 30px; color: var(--color-muted);">
        Nenhum técnico cadastrado ainda. Clique em "+ Cadastrar Técnico" para adicionar.
      </div>
    `;
    return;
  }

  container.innerHTML = techs.map(tech => {
    const isAtivo = tech.ativo !== false;
    const parts = (tech.nome || "").split(" - ");
    const nomePrincipal = parts[0] || tech.nome;
    const especialidade = parts[1] || tech.cargo || "Técnico Especialista";

    return `
      <div class="tech-user-card" data-id="${tech.id}">
        <div class="tech-user-header">
          <div class="tech-user-info-grp">
            <div class="tech-user-avatar">${tech.avatar || "👨‍🔧"}</div>
            <div class="tech-user-titles">
              <strong>${escapeHTML(nomePrincipal)}</strong>
              <span>${escapeHTML(especialidade)}</span>
            </div>
          </div>
          <span class="tech-status-badge ${isAtivo ? "active" : "inactive"}">
            ${isAtivo ? "Ativo" : "Inativo"}
          </span>
        </div>

        <div class="tech-user-details">
          <div class="tech-detail-row">
            <span class="tech-detail-label">Usuário Login:</span>
            <span class="tech-detail-val">@${escapeHTML(tech.username)}</span>
          </div>
          <div class="tech-detail-row">
            <span class="tech-detail-label">Comissão Padrão:</span>
            <span class="tech-detail-val" style="color:var(--color-green);">${tech.comissao || 40}% sobre M.O.</span>
          </div>
          <div class="tech-detail-row">
            <span class="tech-detail-label">WhatsApp:</span>
            <span class="tech-detail-val">${escapeHTML(tech.tel || "Não cadastrado")}</span>
          </div>
          <div class="tech-detail-row">
            <span class="tech-detail-label">Chave Pix:</span>
            <span class="tech-detail-val" style="font-size:11px;">${escapeHTML(tech.chavePix || "Não informada")}</span>
          </div>
        </div>

        <div class="tech-user-actions">
          <button type="button" class="btn btn-outline btn-sm btn-edit-tech-user" data-id="${tech.id}" style="flex:1;">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            <span>Editar / Senha</span>
          </button>
          <button type="button" class="btn btn-whatsapp btn-sm btn-tech-user-wa" data-name="${escapeHTML(tech.nome)}" title="Enviar Fechamento no WhatsApp">
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  // Eventos de clique
  container.querySelectorAll(".btn-edit-tech-user").forEach(btn => {
    btn.addEventListener("click", () => {
      openTechUserModal(btn.dataset.id);
    });
  });

  container.querySelectorAll(".btn-tech-user-wa").forEach(btn => {
    btn.addEventListener("click", () => {
      const techName = btn.dataset.name;
      const techObj = adminConfig.tecnicos?.find(t => t.nome === techName);
      if (techObj) {
        sendTechStatementViaWhatsApp(techObj);
      } else {
        showToast("Técnico não possui dados de faturamento no período.");
      }
    });
  });
}

function openTechUserModal(userId = null) {
  const modal = document.getElementById("modal-tech-user-editor");
  if (!modal) return;

  const idInput = document.getElementById("tech-user-id");
  const nomeInput = document.getElementById("tech-user-nome");
  const cargoInput = document.getElementById("tech-user-cargo");
  const usernameInput = document.getElementById("tech-user-username");
  const senhaInput = document.getElementById("tech-user-senha");
  const comissaoInput = document.getElementById("tech-user-comissao");
  const telInput = document.getElementById("tech-user-tel");
  const pixInput = document.getElementById("tech-user-pix");
  const avatarInput = document.getElementById("tech-user-avatar");
  const statusInput = document.getElementById("tech-user-status");
  const titleEl = document.getElementById("modal-tech-title");

  if (userId) {
    const user = systemUsers.find(u => u.id === userId);
    if (!user) return;

    if (idInput) idInput.value = user.id;
    if (titleEl) titleEl.textContent = `Editar Técnico: ${user.nome.split(" - ")[0]}`;
    if (nomeInput) nomeInput.value = user.nome.split(" - ")[0];
    if (cargoInput) cargoInput.value = user.cargo || (user.nome.split(" - ")[1] || "Técnico em Climatização");
    if (usernameInput) {
      usernameInput.value = user.username;
      usernameInput.disabled = false;
    }
    if (senhaInput) senhaInput.value = user.senha;
    if (comissaoInput) comissaoInput.value = user.comissao || 40;
    if (telInput) telInput.value = user.tel || "";
    if (pixInput) pixInput.value = user.chavePix || "";
    if (avatarInput) avatarInput.value = user.avatar || "👨‍🔧";
    if (statusInput) statusInput.value = user.ativo === false ? "false" : "true";
  } else {
    if (idInput) idInput.value = "";
    if (titleEl) titleEl.textContent = "Cadastrar Novo Técnico & Acesso";
    if (nomeInput) nomeInput.value = "";
    if (cargoInput) cargoInput.value = "Técnico em Climatização";
    if (usernameInput) {
      usernameInput.value = "";
      usernameInput.disabled = false;
    }
    if (senhaInput) senhaInput.value = "123456";
    if (comissaoInput) comissaoInput.value = 40;
    if (telInput) telInput.value = "(22) ";
    if (pixInput) pixInput.value = "";
    if (avatarInput) avatarInput.value = "❄️";
    if (statusInput) statusInput.value = "true";
  }

  modal.style.display = "flex";
}

function setupTechUserModalEvents() {
  const modal = document.getElementById("modal-tech-user-editor");
  const btnClose = document.getElementById("btn-close-tech-editor");
  const btnCancel = document.getElementById("btn-cancel-tech-editor");
  const btnSave = document.getElementById("btn-save-tech-user");
  const btnAdd = document.getElementById("btn-admin-add-tech-user");
  const btnGenPass = document.getElementById("btn-gen-tech-pass");

  const closeModal = () => {
    if (modal) modal.style.display = "none";
  };

  btnClose?.addEventListener("click", closeModal);
  btnCancel?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  btnAdd?.addEventListener("click", () => {
    openTechUserModal(null);
  });

  btnGenPass?.addEventListener("click", () => {
    const senhaInput = document.getElementById("tech-user-senha");
    if (senhaInput) {
      const chars = "abcdefghjkmnpqrstuvwxyz23456789";
      let rand = "";
      for (let i = 0; i < 6; i++) {
        rand += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      senhaInput.value = `tec_${rand}`;
    }
  });

  const techTelInput = document.getElementById("tech-user-tel");
  if (techTelInput) {
    techTelInput.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "");
      if (v.startsWith("55") && (v.length === 12 || v.length === 13)) {
        v = v.slice(2);
      }
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 6) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      } else if (v.length > 2) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        e.target.value = `(${v}`;
      }
    });
  }

  btnSave?.addEventListener("click", () => {
    const idInput = document.getElementById("tech-user-id");
    const nomeInput = document.getElementById("tech-user-nome");
    const cargoInput = document.getElementById("tech-user-cargo");
    const usernameInput = document.getElementById("tech-user-username");
    const senhaInput = document.getElementById("tech-user-senha");
    const comissaoInput = document.getElementById("tech-user-comissao");
    const telInput = document.getElementById("tech-user-tel");
    const pixInput = document.getElementById("tech-user-pix");
    const avatarInput = document.getElementById("tech-user-avatar");
    const statusInput = document.getElementById("tech-user-status");

    const nome = nomeInput?.value.trim();
    const cargo = cargoInput?.value.trim() || "Técnico Especialista";
    const username = (usernameInput?.value || "").trim().toLowerCase().replace(/\s+/g, "");
    const senha = senhaInput?.value.trim();
    const comissao = Number(comissaoInput?.value) || 40;
    const tel = telInput?.value.trim();
    const pix = pixInput?.value.trim();
    const avatar = avatarInput?.value || "👨‍🔧";
    const ativo = statusInput?.value === "true";

    if (!nome || !username || !senha) {
      showToast("Preencha Nome, Usuário e Senha de acesso.");
      return;
    }

    const editId = idInput?.value;

    // Checa duplicação de username
    const duplicate = systemUsers.find(u => (u.username || "").toLowerCase() === username && u.id !== editId);
    if (duplicate) {
      showToast("⚠️ Já existe outro usuário com este login. Escolha outro.");
      return;
    }

    const nomeCompleto = `${nome} - ${cargo}`;

    if (editId) {
      // Editando
      const user = systemUsers.find(u => u.id === editId);
      if (user) {
        const oldName = user.nome;
        user.nome = nomeCompleto;
        user.cargo = cargo;
        user.username = username;
        user.senha = senha;
        user.comissao = comissao;
        user.tel = tel;
        user.chavePix = pix;
        user.avatar = avatar;
        user.ativo = ativo;

        // Atualiza ordens de serviço caso o nome tenha mudado
        if (oldName !== nomeCompleto) {
          workOrders.forEach(o => {
            if (o.tecnico === oldName) o.tecnico = nomeCompleto;
          });
          saveData();
        }
      }
    } else {
      // Novo cadastro
      const newId = `usr-${Date.now()}`;
      systemUsers.push({
        id: newId,
        username,
        senha,
        nome: nomeCompleto,
        role: "tecnico",
        cargo,
        tel,
        chavePix: pix,
        comissao,
        avatar,
        ativo,
        dataCriacao: new Date().toISOString()
      });
    }

    saveUsers();
    syncTechsWithAdminConfig();
    closeModal();

    populateTechnicianDropdowns();
    renderAdminTechUsersGrid();
    renderDashboard();
    showToast(`✅ Técnico ${nome} salvo com sucesso!`);
  });
}

function renderCategoryBars() {
  const container = document.getElementById("category-bars-container");
  if (!container) return;

  const counts = {
    "Instalações Elétricas": 0,
    "Ar Condicionado Split": 0,
    "Postes Padrão Enel/Ceral": 0,
    "Projetos & ART": 0,
    "Outros Serviços": 0
  };

  workOrders.forEach(os => {
    (os.servicos || []).forEach(s => {
      const nome = (s.nome || "").toLowerCase();
      if (nome.includes("elétr") || nome.includes("quadro") || nome.includes("disjuntor") || nome.includes("fiação") || nome.includes("tomada")) {
        counts["Instalações Elétricas"]++;
      } else if (nome.includes("ar condicionado") || nome.includes("split") || nome.includes("gás") || nome.includes("higieniza")) {
        counts["Ar Condicionado Split"]++;
      } else if (nome.includes("poste") || nome.includes("padrão") || nome.includes("enel") || nome.includes("ceral")) {
        counts["Postes Padrão Enel/Ceral"]++;
      } else if (nome.includes("art") || nome.includes("projeto") || nome.includes("laudo")) {
        counts["Projetos & ART"]++;
      } else {
        counts["Outros Serviços"]++;
      }
    });
  });

  const totalServices = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const colors = {
    "Instalações Elétricas": "yellow",
    "Ar Condicionado Split": "blue",
    "Postes Padrão Enel/Ceral": "green",
    "Projetos & ART": "orange",
    "Outros Serviços": "dark"
  };

  container.innerHTML = Object.entries(counts).map(([cat, count]) => {
    const percent = Math.round((count / totalServices) * 100);
    return `
      <div class="bar-item">
        <div class="bar-meta">
          <span>${cat}</span>
          <span>${count} atendimento(s) (${percent}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${colors[cat] || 'yellow'}" style="width: ${percent}%;"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderBairrosBars() {
  const container = document.getElementById("bairros-bars-container");
  if (!container) return;

  const bairrosMap = {};
  workOrders.forEach(os => {
    const b = (os.endereco?.bairro || "Outros").trim();
    bairrosMap[b] = (bairrosMap[b] || 0) + 1;
  });

  const sortedBairros = Object.entries(bairrosMap).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCount = sortedBairros.length > 0 ? sortedBairros[0][1] : 1;

  container.innerHTML = sortedBairros.map(([bairro, count]) => {
    const percent = Math.round((count / maxCount) * 100);
    return `
      <div class="bar-item">
        <div class="bar-meta">
          <span>📍 ${escapeHTML(bairro)}</span>
          <span>${count} O.S.</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill green" style="width: ${percent}%;"></div>
        </div>
      </div>
    `;
  }).join("") || '<span style="color:var(--color-muted);font-size:13px;">Sem dados de bairros suficientes.</span>';
}

function renderRecentOSTable() {
  const tbody = document.getElementById("tbody-recent-os");
  if (!tbody) return;

  const recents = [...workOrders].sort((a, b) => new Date(b.data || 0) - new Date(a.data || 0)).slice(0, 5);

  const statusLabels = {
    concluido: "Concluído",
    em_andamento: "Em Andamento",
    orcamento: "Orçamento",
    aguardando_peca: "Aguardando"
  };

  tbody.innerHTML = recents.map(os => `
    <tr>
      <td><strong>${escapeHTML(os.numero)}</strong></td>
      <td>${formatDateBR(os.data)}</td>
      <td>${escapeHTML(os.cliente?.nome || "")}</td>
      <td>${escapeHTML(os.endereco?.bairro || "Saquarema")}</td>
      <td>${escapeHTML(os.tecnico ? os.tecnico.split(" - ")[0] : "")}</td>
      <td><strong>${formatCurrency(os.financeiro?.valorTotal || 0)}</strong></td>
      <td><span class="badge-status ${os.status}" style="font-size:10px;padding:2px 8px;">${statusLabels[os.status] || os.status}</span></td>
    </tr>
  `).join("") || '<tr><td colspan="7" style="text-align:center;">Nenhum atendimento</td></tr>';
}

// =============================================================================
// 11. BACKUP, RESTAURAÇÃO & SINCRONIZAÇÃO ENTRE DISPOSITIVOS
// =============================================================================
let firebaseDbInstance = null;
let isSyncingFromCloud = false;

function setupSettingsAndBackup() {
  // Exportar Backup Completo (OS + Orçamentos + Usuários)
  document.getElementById("btn-export-backup")?.addEventListener("click", () => {
    const fullBackup = {
      app: "helptec-lagos",
      versao: 2,
      exportadoEm: new Date().toISOString(),
      workOrders,
      quotes,
      systemUsers,
      adminConfig
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `backup-completo-helptec-${getTodayISODate()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Backup completo exportado com sucesso!");
  });

  // Importar Backup
  const importInput = document.getElementById("input-import-backup");
  importInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        let importedOrders = [];
        let importedQuotes = [];

        if (Array.isArray(imported)) {
          importedOrders = imported;
        } else if (imported && (imported.workOrders || imported.quotes)) {
          importedOrders = imported.workOrders || [];
          importedQuotes = imported.quotes || [];
          if (imported.systemUsers && Array.isArray(imported.systemUsers)) {
            systemUsers = imported.systemUsers;
            saveSystemUsers();
          }
          if (imported.adminConfig) {
            adminConfig = imported.adminConfig;
            saveAdminConfig();
          }
        } else {
          alert("O arquivo selecionado não contém um formato de backup válido.");
          return;
        }

        if (confirm(`Deseja restaurar ${importedOrders.length} Ordens de Serviço e ${importedQuotes.length} Orçamentos? Isso mesclará com os dados atuais sem apagar nada.`)) {
          mergeAndSaveImportedData(importedOrders, importedQuotes);
          showToast("Backup importado e mesclado com sucesso!");
        }
      } catch (err) {
        alert("Erro ao ler arquivo de backup: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // 1. Sincronização Instantânea via Código (Celular ⇄ PC)
  const btnCopySync = document.getElementById("btn-copy-sync-code");
  btnCopySync?.addEventListener("click", () => {
    const payload = {
      app: "helptec-sync",
      time: Date.now(),
      workOrders,
      quotes
    };
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    navigator.clipboard.writeText(code).then(() => {
      alert("✅ Código de sincronização copiado!\n\nAgora abra o sistema no outro aparelho (celular ou computador), vá em Configurações e clique em '2. Colar no Outro Aparelho'.");
      showToast("Código de sincronização copiado!");
    }).catch(() => {
      prompt("Copie o código de sincronização abaixo:", code);
    });
  });

  const modalPasteSync = document.getElementById("modal-paste-sync");
  const btnOpenPasteSync = document.getElementById("btn-open-paste-sync");
  const btnClosePasteSync = document.getElementById("btn-close-paste-sync");
  const btnCancelPasteSync = document.getElementById("btn-cancel-paste-sync");
  const btnConfirmPasteSync = document.getElementById("btn-confirm-paste-sync");

  btnOpenPasteSync?.addEventListener("click", () => {
    if (modalPasteSync) modalPasteSync.style.display = "flex";
    document.getElementById("input-sync-code")?.focus();
  });

  const closePasteModal = () => {
    if (modalPasteSync) modalPasteSync.style.display = "none";
  };
  btnClosePasteSync?.addEventListener("click", closePasteModal);
  btnCancelPasteSync?.addEventListener("click", closePasteModal);

  btnConfirmPasteSync?.addEventListener("click", () => {
    const codeVal = document.getElementById("input-sync-code")?.value.trim();
    if (!codeVal) {
      alert("Por favor, cole o código de sincronização.");
      return;
    }
    try {
      let rawJson = "";
      try {
        rawJson = decodeURIComponent(escape(atob(codeVal)));
      } catch {
        rawJson = codeVal;
      }
      const data = JSON.parse(rawJson);
      const ordersToMerge = data.workOrders || (Array.isArray(data) ? data : []);
      const quotesToMerge = data.quotes || [];

      if (!ordersToMerge.length && !quotesToMerge.length) {
        alert("Nenhum dado encontrado no código colado.");
        return;
      }

      mergeAndSaveImportedData(ordersToMerge, quotesToMerge);
      closePasteModal();
      document.getElementById("input-sync-code").value = "";
      alert(`✅ Sincronização concluída!\n\n${ordersToMerge.length} Ordens de Serviço e ${quotesToMerge.length} Orçamentos foram sincronizados.`);
    } catch (err) {
      alert("Código inválido. Verifique se copiou todo o código do outro aparelho.");
    }
  });

  // 2. Sincronização em Nuvem (Firebase Firestore)
  setupCloudFirebaseEvents();

  // Restaurar dados de exemplo
  document.getElementById("btn-reset-demo")?.addEventListener("click", () => {
    if (confirm("Deseja restaurar as Ordens de Serviço de exemplo em Saquarema?")) {
      workOrders = [...SAMPLE_RECORDS];
      saveData();
      renderWorkOrdersList();
      renderDashboard();
      showToast("Dados de exemplo restaurados com sucesso.");
    }
  });

  // Exportar Relatório Geral do Dashboard
  document.getElementById("btn-export-all-pdf")?.addEventListener("click", () => {
    window.print();
  });
}

function mergeAndSaveImportedData(newOrders, newQuotes) {
  const existingOrderIds = new Set(workOrders.map(o => o.id));
  newOrders.forEach(item => {
    if (!existingOrderIds.has(item.id)) workOrders.push(item);
  });
  saveData();
  renderWorkOrdersList();

  const existingQuoteIds = new Set(quotes.map(q => q.id));
  newQuotes.forEach(q => {
    if (!existingQuoteIds.has(q.id)) quotes.push(q);
  });
  saveQuotesData();
  renderQuotesList();
  renderDashboard();
}

const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDp7fvGKrl6dGdb1pjP_yZ0pYzjXpHe-gk",
  authDomain: "helptec-lagos.firebaseapp.com",
  projectId: "helptec-lagos",
  storageBucket: "helptec-lagos.firebasestorage.app",
  messagingSenderId: "333097761017",
  appId: "1:333097761017:web:7ac1ce3cdc2ad008ba8a28"
};

let cloudSyncUnsubscribe = null;

function parseFirebaseConfigInput(raw) {
  let clean = raw.trim();
  // Permite colar direto o trecho "const firebaseConfig = { ... };" do Firebase Console
  clean = clean.replace(/^(const|let|var)\s+\w+\s*=\s*/i, "").replace(/;\s*$/, "");
  try {
    return JSON.parse(clean);
  } catch {
    // Tenta converter chaves de objeto JS sem aspas para JSON válido
    const jsonified = clean
      .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
      .replace(/'/g, '"')
      .replace(/,\s*([}\]])/g, "$1");
    return JSON.parse(jsonified);
  }
}

function getActiveFirebaseConfig() {
  if (localStorage.getItem("helptec_firebase_disabled") === "true") {
    return null;
  }
  const savedConfig = localStorage.getItem("helptec_firebase_config");
  if (savedConfig) {
    try {
      return JSON.parse(savedConfig);
    } catch {
      return DEFAULT_FIREBASE_CONFIG;
    }
  }
  return DEFAULT_FIREBASE_CONFIG;
}

function setupCloudFirebaseEvents() {
  const modalCloud = document.getElementById("modal-cloud-config");
  const btnOpenCloud = document.getElementById("btn-open-cloud-config");
  const btnCloseCloud = document.getElementById("btn-close-cloud-config");
  const btnCancelCloud = document.getElementById("btn-cancel-cloud-config");
  const btnSaveCloud = document.getElementById("btn-save-cloud-config");
  const btnDisconnectCloud = document.getElementById("btn-disconnect-cloud");
  const inputConfig = document.getElementById("input-firebase-config");

  const activeConfig = getActiveFirebaseConfig();
  if (activeConfig && inputConfig) {
    inputConfig.value = JSON.stringify(activeConfig, null, 2);
  }

  updateCloudStatusUI(Boolean(activeConfig));

  btnOpenCloud?.addEventListener("click", () => {
    const current = getActiveFirebaseConfig();
    if (current && inputConfig) {
      inputConfig.value = JSON.stringify(current, null, 2);
    }
    if (modalCloud) modalCloud.style.display = "flex";
  });

  const closeCloudModal = () => {
    if (modalCloud) modalCloud.style.display = "none";
  };
  btnCloseCloud?.addEventListener("click", closeCloudModal);
  btnCancelCloud?.addEventListener("click", closeCloudModal);

  btnSaveCloud?.addEventListener("click", () => {
    const val = inputConfig?.value.trim();
    if (!val) {
      alert("Por favor, cole a configuração do Firebase.");
      return;
    }
    try {
      const parsed = parseFirebaseConfigInput(val);
      if (!parsed || !parsed.projectId || !parsed.apiKey) {
        throw new Error("Campos obrigatórios ausentes");
      }
      localStorage.removeItem("helptec_firebase_disabled");
      localStorage.setItem("helptec_firebase_config", JSON.stringify(parsed));
      closeCloudModal();
      showToast("Configuração da nuvem salva! Iniciando sincronização...");
      initFirebaseSync();
    } catch {
      alert("Formato inválido. Cole o bloco firebaseConfig completo do Firebase Console.");
    }
  });

  btnDisconnectCloud?.addEventListener("click", () => {
    if (confirm("Deseja desconectar a sincronização em nuvem e operar apenas em modo local?")) {
      localStorage.setItem("helptec_firebase_disabled", "true");
      localStorage.removeItem("helptec_firebase_config");
      if (cloudSyncUnsubscribe) {
        cloudSyncUnsubscribe();
        cloudSyncUnsubscribe = null;
      }
      firebaseDbInstance = null;
      if (inputConfig) inputConfig.value = "";
      updateCloudStatusUI(false);
      closeCloudModal();
      showToast("Nuvem desconectada. Operando no modo local.");
    }
  });

  if (activeConfig) {
    initFirebaseSync();
  }
}

function updateCloudStatusUI(isCloud, customLabel = null) {
  const chip = document.getElementById("cloud-sync-chip");
  const chipText = document.getElementById("cloud-sync-chip-text");
  const headerStatus = document.getElementById("connection-status");
  const headerLabel = headerStatus?.querySelector(".status-label");

  if (chip) {
    if (isCloud) {
      chip.className = "cloud-status-chip status-cloud";
      if (chipText) chipText.textContent = customLabel || "Nuvem Ativa";
    } else {
      chip.className = "cloud-status-chip status-local";
      if (chipText) chipText.textContent = customLabel || "Modo Local";
    }
  }

  if (headerLabel && navigator.onLine) {
    headerLabel.textContent = isCloud ? "Nuvem Ativa" : "Online";
  }
}

function sortByDateAndNumberDesc(arr) {
  return [...arr].sort((a, b) => {
    const dateA = a.data || "";
    const dateB = b.data || "";
    if (dateB !== dateA) return dateB.localeCompare(dateA);
    const numA = a.numero || a.id || "";
    const numB = b.numero || b.id || "";
    return String(numB).localeCompare(String(numA));
  });
}

async function initFirebaseSync() {
  const config = getActiveFirebaseConfig();
  if (!config) return;

  try {
    if (cloudSyncUnsubscribe) {
      cloudSyncUnsubscribe();
      cloudSyncUnsubscribe = null;
    }

    const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js");
    const {
      getFirestore,
      collection,
      doc,
      onSnapshot,
      setDoc,
      deleteDoc
    } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");

    const appName = "helptec_sync_app";
    const existingApp = getApps().find(a => a.name === appName);
    const app = existingApp || initializeApp(config, appName);
    const db = getFirestore(app);
    firebaseDbInstance = { db, collection, doc, setDoc, deleteDoc };

    updateCloudStatusUI(true, "Conectando...");

    const empresasCol = collection(db, "empresas");
    cloudSyncUnsubscribe = onSnapshot(
      empresasCol,
      (querySnapshot) => {
        if (isSyncingFromCloud) return;

        const relevantDocs = querySnapshot.docs.filter(d => d.id.startsWith("helptec_lagos_"));

        // Caso 1: Nuvem ainda vazia -> sobe os dados atuais locais pela primeira vez
        if (relevantDocs.length === 0) {
          localStorage.setItem("helptec_cloud_initialized", "true");
          updateCloudStatusUI(true);
          syncAllToCloud();
          return;
        }

        isSyncingFromCloud = true;
        try {
          const cloudOrders = [];
          const cloudQuotes = [];
          let cloudMeta = null;

          relevantDocs.forEach((docSnap) => {
            const data = docSnap.data();
            if (docSnap.id.startsWith("helptec_lagos_os__") && data?.item) {
              cloudOrders.push(data.item);
            } else if (docSnap.id.startsWith("helptec_lagos_quote__") && data?.item) {
              cloudQuotes.push(data.item);
            } else if (docSnap.id === "helptec_lagos_meta") {
              cloudMeta = data;
            }
          });

          const isFirstCloudSyncOnThisDevice = !localStorage.getItem("helptec_cloud_initialized");

          // Se é a primeira sincronização deste aparelho e já existiam itens locais criados pelo usuário, faz merge seguro
          if (isFirstCloudSyncOnThisDevice) {
            const sampleOrderIds = new Set(SAMPLE_RECORDS.map(s => s.id));
            const cloudOrderIds = new Set(cloudOrders.map(o => o.id));
            const localCustomOrders = workOrders.filter(o => !sampleOrderIds.has(o.id) && !cloudOrderIds.has(o.id));
            if (localCustomOrders.length > 0) {
              localCustomOrders.forEach(o => {
                cloudOrders.push(o);
                pushOrderToCloud(o);
              });
            }

            const sampleQuoteIds = new Set(SAMPLE_QUOTES.map(s => s.id));
            const cloudQuoteIds = new Set(cloudQuotes.map(q => q.id));
            const localCustomQuotes = quotes.filter(q => !sampleQuoteIds.has(q.id) && !cloudQuoteIds.has(q.id));
            if (localCustomQuotes.length > 0) {
              localCustomQuotes.forEach(q => {
                cloudQuotes.push(q);
                pushQuoteToCloud(q);
              });
            }

            if (!cloudMeta) {
              pushMetaToCloud();
            }

            localStorage.setItem("helptec_cloud_initialized", "true");
          }

          // Atualiza Ordens de Serviço
          if (cloudOrders.length > 0 || !isFirstCloudSyncOnThisDevice) {
            const sortedOrders = sortByDateAndNumberDesc(cloudOrders);
            if (JSON.stringify(sortedOrders) !== JSON.stringify(workOrders)) {
              workOrders = sortedOrders;
              saveData(false);
              renderWorkOrdersList();
            }
          }

          // Atualiza Orçamentos
          if (cloudQuotes.length > 0 || !isFirstCloudSyncOnThisDevice) {
            const sortedQuotes = sortByDateAndNumberDesc(cloudQuotes);
            if (JSON.stringify(sortedQuotes) !== JSON.stringify(quotes)) {
              quotes = sortedQuotes;
              saveQuotesData(false);
              renderQuotesList();
            }
          }

          // Atualiza Usuários (técnicos) e Configurações Admin
          if (cloudMeta) {
            let metaChanged = false;
            if (Array.isArray(cloudMeta.systemUsers) && JSON.stringify(cloudMeta.systemUsers) !== JSON.stringify(systemUsers)) {
              systemUsers = cloudMeta.systemUsers;
              saveUsers(false);
              populateTechnicianDropdowns();
              renderAdminTechUsersGrid();
              metaChanged = true;
            }
            if (cloudMeta.adminConfig && JSON.stringify(cloudMeta.adminConfig) !== JSON.stringify(adminConfig)) {
              adminConfig = cloudMeta.adminConfig;
              saveAdminConfig(false);
              metaChanged = true;
            }
            if (metaChanged) {
              syncTechsWithAdminConfig(false);
            }
          }

          renderDashboard();
          updateCounters();
          updateCloudStatusUI(true);
        } finally {
          isSyncingFromCloud = false;
        }
      },
      (err) => {
        console.warn("Erro no listener do Firestore:", err);
        if (err?.code === "permission-denied") {
          updateCloudStatusUI(false, "Sem Permissão");
          showToast("⚠️ Libere a regra 'empresas/{docId}' no Firestore para sincronizar.");
        } else {
          updateCloudStatusUI(false, "Offline/Erro");
        }
      }
    );
  } catch (err) {
    console.warn("Erro ao iniciar Firebase:", err);
    updateCloudStatusUI(false);
  }
}

async function pushOrderToCloud(os) {
  if (!firebaseDbInstance || isSyncingFromCloud || !os?.id) return;
  try {
    const { db, doc, setDoc } = firebaseDbInstance;
    const docRef = doc(db, "empresas", `helptec_lagos_os__${os.id}`);
    await setDoc(docRef, {
      type: "os",
      updatedAt: new Date().toISOString(),
      item: os
    });
  } catch (err) {
    console.warn("Erro ao sincronizar O.S. com nuvem:", err);
  }
}

async function pushQuoteToCloud(quote) {
  if (!firebaseDbInstance || isSyncingFromCloud || !quote?.id) return;
  try {
    const { db, doc, setDoc } = firebaseDbInstance;
    const docRef = doc(db, "empresas", `helptec_lagos_quote__${quote.id}`);
    await setDoc(docRef, {
      type: "quote",
      updatedAt: new Date().toISOString(),
      item: quote
    });
  } catch (err) {
    console.warn("Erro ao sincronizar orçamento com nuvem:", err);
  }
}

async function pushMetaToCloud() {
  if (!firebaseDbInstance || isSyncingFromCloud) return;
  try {
    const { db, doc, setDoc } = firebaseDbInstance;
    const docRef = doc(db, "empresas", "helptec_lagos_meta");
    await setDoc(docRef, {
      type: "meta",
      updatedAt: new Date().toISOString(),
      systemUsers,
      adminConfig
    });
  } catch (err) {
    console.warn("Erro ao sincronizar equipe/metas com nuvem:", err);
  }
}

async function pushAllOrdersToCloud() {
  if (!firebaseDbInstance || isSyncingFromCloud) return;
  for (const os of workOrders) {
    await pushOrderToCloud(os);
  }
}

async function pushAllQuotesToCloud() {
  if (!firebaseDbInstance || isSyncingFromCloud) return;
  for (const q of quotes) {
    await pushQuoteToCloud(q);
  }
}

async function syncAllToCloud() {
  await pushMetaToCloud();
  await pushAllOrdersToCloud();
  await pushAllQuotesToCloud();
}

async function deleteCloudDocument(docId) {
  if (!firebaseDbInstance || isSyncingFromCloud || !docId) return;
  try {
    const { db, doc, deleteDoc } = firebaseDbInstance;
    await deleteDoc(doc(db, "empresas", docId));
  } catch (err) {
    console.warn("Erro ao remover documento da nuvem:", err);
  }
}

function pushToCloud() {
  syncAllToCloud();
}

// =============================================================================
// 12. UTILITÁRIOS E HELPERS
// =============================================================================
function formatWhatsAppPhone(phone) {
  if (!phone) return "";
  let clean = String(phone).replace(/\D/g, "");
  if (!clean) return "";

  // Remove zeros à esquerda (ex: 022998202012 -> 22998202012)
  clean = clean.replace(/^0+/, "");

  // Se já veio com 55 duplicado (ex: 555522998202012 com 14+ dígitos)
  if (clean.startsWith("5555") && clean.length >= 14) {
    clean = clean.substring(2);
  }

  // Se já tem o DDI 55 no início e tem 12 ou 13 dígitos (55 + DDD de 2 dígitos + 8 ou 9 dígitos)
  if (clean.startsWith("55") && (clean.length === 12 || clean.length === 13)) {
    return clean;
  }

  // Se tem 10 ou 11 dígitos (DDD de 2 dígitos + 8 ou 9 dígitos), adiciona o DDI 55
  if (clean.length === 10 || clean.length === 11) {
    return `55${clean}`;
  }

  // Se o usuário digitou apenas o número local sem DDD (8 ou 9 dígitos), adiciona DDI 55 e DDD 22 (Lagos/RJ)
  if (clean.length === 8 || clean.length === 9) {
    return `5522${clean}`;
  }

  // Fallback: se já começa com 55, mantém; caso contrário, adiciona 55
  return clean.startsWith("55") ? clean : `55${clean}`;
}

function formatCurrency(val) {
  const num = Number(val) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calculateInstallments(total, installmentsCount, ratePercent = 2.99) {
  const n = parseInt(installmentsCount, 10) || 1;
  const rate = parseFloat(ratePercent) || 0;
  if (n <= 1 || total <= 0) {
    return {
      installments: 1,
      ratePercent: 0,
      totalWithInterest: total,
      perInstallment: total
    };
  }
  const totalWithInterest = total * (1 + (rate * n) / 100);
  const perInstallment = totalWithInterest / n;

  return {
    installments: n,
    ratePercent: rate,
    totalWithInterest: Math.round(totalWithInterest * 100) / 100,
    perInstallment: Math.round(perInstallment * 100) / 100
  };
}

function formatDateBR(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return isoDate;
}

function getTodayISODate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCurrentTimeString() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-message");
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.style.display = "flex";

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.display = "none";
  }, 3500);
}

// =============================================================================
// 13. MÓDULO DE ORÇAMENTOS & ATENDIMENTO ÁGIL (WHATSAPP & PROPOSTAS)
// =============================================================================

function setupQuotesModule() {
  // 1. Filtros e Busca de Orçamentos
  const searchInput = document.getElementById("search-quote");
  const btnClear = document.getElementById("btn-clear-search-quote");
  const filterStatus = document.getElementById("filter-quote-status");

  const runFilter = () => renderQuotesList();

  searchInput?.addEventListener("input", () => {
    if (btnClear) btnClear.style.display = searchInput.value ? "block" : "none";
    runFilter();
  });

  btnClear?.addEventListener("click", () => {
    searchInput.value = "";
    btnClear.style.display = "none";
    runFilter();
  });

  filterStatus?.addEventListener("change", runFilter);

  // 2. Modal do Editor de Orçamento
  const modalEditor = document.getElementById("modal-quote-editor");
  const btnCloseEditor = document.getElementById("btn-close-quote-editor");
  const btnSaveOnly = document.getElementById("btn-save-quote-only");
  const btnSaveSendWA = document.getElementById("btn-save-send-quote-wa");

  btnCloseEditor?.addEventListener("click", () => closeQuoteEditor());

  // Fechar ao clicar fora do container
  modalEditor?.addEventListener("click", (e) => {
    if (e.target === modalEditor) closeQuoteEditor();
  });

  // Salvar apenas
  btnSaveOnly?.addEventListener("click", () => {
    saveQuote(false);
  });

  // Salvar e Enviar no WhatsApp direto
  btnSaveSendWA?.addEventListener("click", () => {
    saveQuote(true);
  });

  // 3. Presets Rápidos de Serviços (1-Clique)
  document.querySelectorAll(".preset-card-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price) || 0;
      const desc = btn.dataset.desc || "";

      // Verifica se já existe na lista de serviços do orçamento
      const existing = quoteServices.find(s => s.nome === name);
      if (existing) {
        existing.qtd += 1;
        existing.subtotal = existing.qtd * existing.valorUnitario;
        showToast(`Qtd de "${name}" aumentada para ${existing.qtd}`);
      } else {
        quoteServices.push({
          id: "qs_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          nome: name,
          descricao: desc,
          qtd: 1,
          valorUnitario: price,
          subtotal: price
        });
        showToast(`"${name}" adicionado ao orçamento!`);
      }

      renderQuoteServicesTable();
      recalculateQuoteFinancials();
    });
  });

  // 4. Adicionar Serviço Personalizado
  const btnAddCustomServ = document.getElementById("btn-add-quote-service");
  btnAddCustomServ?.addEventListener("click", () => {
    const nameInput = document.getElementById("quote-custom-serv-name");
    const qtdInput = document.getElementById("quote-custom-serv-qtd");
    const priceInput = document.getElementById("quote-custom-serv-price");

    const name = nameInput.value.trim();
    const qtd = Number(qtdInput.value) || 1;
    const price = Number(priceInput.value) || 0;

    if (!name) {
      alert("Por favor, digite o nome do serviço.");
      nameInput.focus();
      return;
    }

    quoteServices.push({
      id: "qs_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      nome: name,
      descricao: "",
      qtd: qtd,
      valorUnitario: price,
      subtotal: qtd * price
    });

    nameInput.value = "";
    qtdInput.value = "1";
    priceInput.value = "";

    renderQuoteServicesTable();
    recalculateQuoteFinancials();
  });

  // 5. Adicionar Peça / Material
  const btnAddCustomMat = document.getElementById("btn-add-quote-material");
  btnAddCustomMat?.addEventListener("click", () => {
    const nameInput = document.getElementById("quote-custom-mat-name");
    const qtdInput = document.getElementById("quote-custom-mat-qtd");
    const priceInput = document.getElementById("quote-custom-mat-price");

    const name = nameInput.value.trim();
    const qtd = Number(qtdInput.value) || 1;
    const price = Number(priceInput.value) || 0;

    if (!name) {
      alert("Por favor, digite a descrição da peça/material.");
      nameInput.focus();
      return;
    }

    quoteMaterials.push({
      id: "qm_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      nome: name,
      qtd: qtd,
      valorUnitario: price,
      subtotal: qtd * price
    });

    nameInput.value = "";
    qtdInput.value = "1";
    priceInput.value = "";

    renderQuoteMaterialsTable();
    recalculateQuoteFinancials();
  });

  // 6. Chips de Bairros de Saquarema
  const bairrosChips = document.getElementById("quote-bairros-chips");
  bairrosChips?.querySelectorAll(".chip-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bairrosChips.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const bairroInput = document.getElementById("quote-client-bairro");
      if (bairroInput) bairroInput.value = btn.dataset.bairro;
    });
  });

  // 7. Chips de Validade da Proposta
  const validityChips = document.getElementById("quote-validity-chips");
  validityChips?.querySelectorAll(".chip-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      validityChips.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const hiddenDays = document.getElementById("quote-validity-days");
      if (hiddenDays) hiddenDays.value = btn.dataset.days;
    });
  });

  // 8. Eventos de recálculo (desconto, etc)
  document.getElementById("quote-discount")?.addEventListener("input", recalculateQuoteFinancials);

  // Eventos de Parcelamento no Orçamento
  document.getElementById("quote-payment-terms")?.addEventListener("change", recalculateQuoteFinancials);
  document.getElementById("quote-parcelas-count")?.addEventListener("change", recalculateQuoteFinancials);
  document.getElementById("quote-taxa-juros")?.addEventListener("input", recalculateQuoteFinancials);

  // Máscara de WhatsApp do cliente no orçamento
  const quotePhoneInput = document.getElementById("quote-client-phone");
  if (quotePhoneInput) {
    quotePhoneInput.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "");
      if (v.startsWith("55") && (v.length === 12 || v.length === 13)) {
        v = v.slice(2);
      }
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 6) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      } else if (v.length > 2) {
        e.target.value = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        e.target.value = `(${v}`;
      }
    });
  }

  // 9. Modal de Relatório / Proposta Comercial Oficial (A4)
  const modalReport = document.getElementById("modal-quote-report");
  const btnCloseReport = document.getElementById("btn-close-quote-report");
  const btnReportWA = document.getElementById("btn-quote-report-whatsapp");
  const btnReportPrint = document.getElementById("btn-quote-report-print");
  const btnReportConvert = document.getElementById("btn-quote-report-convert");
  const btnReportEdit = document.getElementById("btn-quote-report-edit");

  btnCloseReport?.addEventListener("click", () => {
    if (modalReport) modalReport.style.display = "none";
  });

  modalReport?.addEventListener("click", (e) => {
    if (e.target === modalReport) modalReport.style.display = "none";
  });

  btnReportWA?.addEventListener("click", () => {
    if (currentQuoteReport) sendQuoteViaWhatsApp(currentQuoteReport);
  });

  btnReportPrint?.addEventListener("click", () => {
    window.print();
  });

  btnReportConvert?.addEventListener("click", () => {
    if (currentQuoteReport) {
      if (modalReport) modalReport.style.display = "none";
      convertQuoteToWorkOrder(currentQuoteReport.id);
    }
  });

  btnReportEdit?.addEventListener("click", () => {
    if (currentQuoteReport) {
      if (modalReport) modalReport.style.display = "none";
      openQuoteEditor(currentQuoteReport);
    }
  });
}

function renderQuotesList() {
  const container = document.getElementById("quotes-cards-container");
  const emptyState = document.getElementById("empty-state-quotes");
  if (!container) return;

  const searchVal = (document.getElementById("search-quote")?.value || "").toLowerCase().trim();
  const statusFilter = document.getElementById("filter-quote-status")?.value || "all";

  const filtered = quotes.filter(q => {
    if (statusFilter !== "all" && q.status !== statusFilter) return false;

    if (searchVal) {
      const matchNum = (q.numero || "").toLowerCase().includes(searchVal);
      const matchClient = (q.cliente?.nome || "").toLowerCase().includes(searchVal);
      const matchPhone = (q.cliente?.telefone || "").toLowerCase().includes(searchVal);
      const matchBairro = (q.endereco?.bairro || "").toLowerCase().includes(searchVal);
      return matchNum || matchClient || matchPhone || matchBairro;
    }

    return true;
  });

  updateQuotesStats();

  if (filtered.length === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.style.display = "block";
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  // Ordena por data decrescente
  const sorted = [...filtered].sort((a, b) => new Date(b.data || 0) - new Date(a.data || 0));

  container.innerHTML = sorted.map(q => createQuoteCardHTML(q)).join("");

  // Eventos dos cards
  container.querySelectorAll(".btn-card-quote-wa").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const quote = quotes.find(q => q.id === id);
      if (quote) sendQuoteViaWhatsApp(quote);
    });
  });

  container.querySelectorAll(".btn-card-quote-view").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const quote = quotes.find(q => q.id === id);
      if (quote) openQuoteReportModal(quote);
    });
  });

  container.querySelectorAll(".btn-card-quote-convert").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      convertQuoteToWorkOrder(id);
    });
  });

  container.querySelectorAll(".btn-card-quote-edit").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const quote = quotes.find(q => q.id === id);
      if (quote) openQuoteEditor(quote);
    });
  });

  container.querySelectorAll(".btn-card-quote-delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (confirm("Tem certeza que deseja excluir este orçamento?")) {
        deleteQuote(id);
      }
    });
  });
}

function updateQuotesStats() {
  const totalEl = document.getElementById("stat-quote-total");
  const pendEl = document.getElementById("stat-quote-pending");
  const appEl = document.getElementById("stat-quote-approved");
  const volEl = document.getElementById("stat-quote-volume");

  const total = quotes.length;
  const pending = quotes.filter(q => q.status === "pendente").length;
  const approved = quotes.filter(q => q.status === "aprovado").length;
  const totalVol = quotes.reduce((sum, q) => sum + (q.financeiro?.valorTotal || 0), 0);

  if (totalEl) totalEl.textContent = total;
  if (pendEl) pendEl.textContent = pending;
  if (appEl) appEl.textContent = approved;
  if (volEl) volEl.textContent = formatCurrency(totalVol);
}

function createQuoteCardHTML(quote) {
  const statusLabels = {
    pendente: "Aguardando Resposta",
    aprovado: "Aprovado",
    recusado: "Recusado / Vencido"
  };

  const statusLabel = statusLabels[quote.status] || quote.status;
  const formattedDate = formatDateBR(quote.data);
  const totalVal = formatCurrency(quote.financeiro?.valorTotal || 0);

  // Lista resumida de serviços
  const servicosHTML = (quote.servicos || []).slice(0, 2).map(s => `
    <div class="os-service-mini-item">
      <span>${escapeHTML(s.nome)}</span>
      <span>${formatCurrency(s.subtotal)}</span>
    </div>
  `).join("");

  const extraCount = (quote.servicos || []).length - 2;
  const extraHTML = extraCount > 0 ? `<div style="font-size:11px;color:var(--color-muted);text-align:right;">+ ${extraCount} outro(s) item(ns)</div>` : "";

  return `
    <article class="os-card">
      <div class="os-card-header">
        <div class="os-card-number-group">
          <span class="os-card-num" style="color:#b78103;">${escapeHTML(quote.numero)}</span>
          <span class="os-card-date">${formattedDate} · Validade: ${quote.validadeDias || 10}d</span>
        </div>
        <span class="badge-status ${quote.status}">${statusLabel}</span>
      </div>

      <div class="os-card-client-box">
        <strong class="os-card-client-name">${escapeHTML(quote.cliente?.nome || "Cliente")}</strong>
        <span class="os-card-address">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${escapeHTML(quote.endereco?.bairro || "Saquarema")} · WhatsApp: ${escapeHTML(quote.cliente?.telefone || "Não informado")}
        </span>
      </div>

      <div class="os-card-services-list">
        ${servicosHTML || '<span style="color:var(--color-muted);">Nenhum serviço discriminado</span>'}
        ${extraHTML}
      </div>

      <div class="os-card-footer">
        <div class="os-card-total-box">
          <span class="os-card-total-label">Total Proposta</span>
          <strong class="os-card-total-val" style="color:var(--color-green);">${totalVal}</strong>
        </div>

        <div class="os-card-actions">
          <button class="btn btn-whatsapp btn-sm btn-card-quote-wa" data-id="${quote.id}" title="Enviar Proposta no WhatsApp">
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor"><path d="M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
            <span>WhatsApp</span>
          </button>

          <button class="btn btn-outline btn-sm btn-card-quote-view" data-id="${quote.id}" title="Ver Proposta Comercial A4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
          </button>

          <button class="btn btn-secondary btn-sm btn-card-quote-convert" data-id="${quote.id}" title="Aprovar e Converter em O.S.">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>Gerar O.S.</span>
          </button>

          <button class="btn btn-outline btn-sm btn-card-quote-edit" data-id="${quote.id}" title="Editar Orçamento">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>

          <button class="btn-remove-row btn-card-quote-delete" data-id="${quote.id}" title="Excluir Orçamento">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function openQuoteEditor(quoteToEdit = null) {
  const modal = document.getElementById("modal-quote-editor");
  if (!modal) return;

  activeQuote = quoteToEdit;

  // Reset inputs
  document.getElementById("field-quote-id").value = quoteToEdit ? quoteToEdit.id : "";
  document.getElementById("modal-quote-number-display").textContent = quoteToEdit ? quoteToEdit.numero : generateNextQuoteNumber();

  if (quoteToEdit) {
    document.getElementById("quote-client-name").value = quoteToEdit.cliente?.nome || "";
    document.getElementById("quote-client-phone").value = quoteToEdit.cliente?.telefone || "";
    document.getElementById("quote-client-address").value = quoteToEdit.endereco?.rua || "";
    document.getElementById("quote-client-bairro").value = quoteToEdit.endereco?.bairro || "Bacaxá";
    document.getElementById("quote-execution-time").value = quoteToEdit.prazoExecucao || "1 a 2 dias úteis";
    document.getElementById("quote-payment-terms").value = quoteToEdit.financeiro?.formaPagamento || "Pix à vista / Cartão até 12x";
    document.getElementById("quote-discount").value = quoteToEdit.financeiro?.desconto || 0;
    document.getElementById("quote-technician").value = quoteToEdit.tecnico || "Fernando Silva - Climatização";
    document.getElementById("quote-status-select").value = quoteToEdit.status || "pendente";
    document.getElementById("quote-notes").value = quoteToEdit.obsComercial || "";
    document.getElementById("quote-validity-days").value = quoteToEdit.validadeDias || 10;

    if (quoteToEdit.financeiro?.parcelamento) {
      const pCount = document.getElementById("quote-parcelas-count");
      const pTaxa = document.getElementById("quote-taxa-juros");
      if (pCount) pCount.value = quoteToEdit.financeiro.parcelamento.installments || 12;
      if (pTaxa) pTaxa.value = quoteToEdit.financeiro.parcelamento.ratePercent || 2.99;
    }

    quoteServices = (quoteToEdit.servicos || []).map(s => ({ ...s }));
    quoteMaterials = (quoteToEdit.materiais || []).map(m => ({ ...m }));
  } else {
    document.getElementById("quote-client-name").value = "";
    document.getElementById("quote-client-phone").value = "";
    document.getElementById("quote-client-address").value = "";
    document.getElementById("quote-client-bairro").value = "Bacaxá";
    document.getElementById("quote-execution-time").value = "1 a 2 dias úteis";
    document.getElementById("quote-payment-terms").value = "Pix à vista com desconto ou Cartão até 12x";
    document.getElementById("quote-discount").value = 0;
    document.getElementById("quote-technician").value = "Fernando Silva - Climatização";
    document.getElementById("quote-status-select").value = "pendente";
    document.getElementById("quote-notes").value = "Mão de obra especializada Helptec Lagos com garantia de 90 dias.";
    document.getElementById("quote-validity-days").value = 10;

    quoteServices = [];
    quoteMaterials = [];
  }

  // Atualiza chips de bairro
  const currentBairro = document.getElementById("quote-client-bairro").value;
  document.querySelectorAll("#quote-bairros-chips .chip-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.bairro === currentBairro);
  });

  // Atualiza chips de validade
  const currentValidity = document.getElementById("quote-validity-days").value;
  document.querySelectorAll("#quote-validity-chips .chip-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.days === String(currentValidity));
  });

  renderQuoteServicesTable();
  renderQuoteMaterialsTable();
  recalculateQuoteFinancials();

  modal.style.display = "flex";
  modal.scrollTop = 0;
  // Foca no campo apenas em desktop para não abrir o teclado do celular/iOS imediatamente
  if (window.innerWidth > 768) {
    document.getElementById("quote-client-name")?.focus();
  }
}

function closeQuoteEditor() {
  const modal = document.getElementById("modal-quote-editor");
  if (modal) modal.style.display = "none";
}

function renderQuoteServicesTable() {
  const tbody = document.getElementById("quote-services-tbody");
  if (!tbody) return;

  if (quoteServices.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--color-muted);padding:14px;">Toque nos presets acima para adicionar serviços com 1 clique.</td></tr>`;
    return;
  }

  tbody.innerHTML = quoteServices.map((item, idx) => `
    <tr>
      <td>
        <strong>${escapeHTML(item.nome)}</strong>
        ${item.descricao ? `<div style="font-size:11px;color:var(--color-muted);">${escapeHTML(item.descricao)}</div>` : ""}
      </td>
      <td style="text-align:center;">
        <div class="qty-control">
          <button type="button" class="btn-qty" onclick="changeQuoteItemQty('service', ${idx}, -1)">−</button>
          <span class="qty-val">${item.qtd}</span>
          <button type="button" class="btn-qty" onclick="changeQuoteItemQty('service', ${idx}, 1)">+</button>
        </div>
      </td>
      <td style="text-align:right;">${formatCurrency(item.valorUnitario)}</td>
      <td style="text-align:right;font-weight:700;">${formatCurrency(item.subtotal)}</td>
      <td style="text-align:center;">
        <button type="button" class="btn-remove-row" onclick="removeQuoteItem('service', ${idx})" title="Remover item">&times;</button>
      </td>
    </tr>
  `).join("");
}

function renderQuoteMaterialsTable() {
  const tbody = document.getElementById("quote-materials-tbody");
  if (!tbody) return;

  if (quoteMaterials.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--color-muted);padding:14px;">Nenhum material adicionado (opcional caso o cliente já possua as peças).</td></tr>`;
    return;
  }

  tbody.innerHTML = quoteMaterials.map((item, idx) => `
    <tr>
      <td><strong>${escapeHTML(item.nome)}</strong></td>
      <td style="text-align:center;">
        <div class="qty-control">
          <button type="button" class="btn-qty" onclick="changeQuoteItemQty('material', ${idx}, -1)">−</button>
          <span class="qty-val">${item.qtd}</span>
          <button type="button" class="btn-qty" onclick="changeQuoteItemQty('material', ${idx}, 1)">+</button>
        </div>
      </td>
      <td style="text-align:right;">${formatCurrency(item.valorUnitario)}</td>
      <td style="text-align:right;font-weight:700;">${formatCurrency(item.subtotal)}</td>
      <td style="text-align:center;">
        <button type="button" class="btn-remove-row" onclick="removeQuoteItem('material', ${idx})" title="Remover peça">&times;</button>
      </td>
    </tr>
  `).join("");
}

window.changeQuoteItemQty = function(type, idx, delta) {
  const list = type === "service" ? quoteServices : quoteMaterials;
  if (!list[idx]) return;

  list[idx].qtd += delta;
  if (list[idx].qtd <= 0) {
    list.splice(idx, 1);
  } else {
    list[idx].subtotal = list[idx].qtd * list[idx].valorUnitario;
  }

  if (type === "service") renderQuoteServicesTable();
  else renderQuoteMaterialsTable();
  recalculateQuoteFinancials();
};

window.removeQuoteItem = function(type, idx) {
  const list = type === "service" ? quoteServices : quoteMaterials;
  list.splice(idx, 1);
  if (type === "service") renderQuoteServicesTable();
  else renderQuoteMaterialsTable();
  recalculateQuoteFinancials();
};

function recalculateQuoteFinancials() {
  const totalServ = quoteServices.reduce((sum, s) => sum + (s.subtotal || 0), 0);
  const totalMat = quoteMaterials.reduce((sum, m) => sum + (m.subtotal || 0), 0);
  const discount = Number(document.getElementById("quote-discount")?.value) || 0;
  const grandTotal = Math.max(0, totalServ + totalMat - discount);

  const servEl = document.getElementById("quote-tot-services");
  const matCol = document.getElementById("quote-tot-materials-col");
  const matEl = document.getElementById("quote-tot-materials");
  const discCol = document.getElementById("quote-tot-discount-col");
  const discEl = document.getElementById("quote-tot-discount");
  const grandEl = document.getElementById("quote-grand-total");

  if (servEl) servEl.textContent = formatCurrency(totalServ);

  if (matCol) {
    matCol.style.display = totalMat > 0 ? "flex" : "none";
    if (matEl) matEl.textContent = formatCurrency(totalMat);
  }

  if (discCol) {
    discCol.style.display = discount > 0 ? "flex" : "none";
    if (discEl) discEl.textContent = "- " + formatCurrency(discount);
  }

  if (grandEl) grandEl.textContent = formatCurrency(grandTotal);

  updateQuoteInstallmentPreview(grandTotal);
}

function updateQuoteInstallmentPreview(grandTotal) {
  const paySelect = document.getElementById("quote-payment-terms");
  const box = document.getElementById("box-quote-parcelamento");
  if (!paySelect || !box) return;

  const isInstallment = paySelect.value.includes("com juros") || paySelect.value.includes("Parcelado") || paySelect.value.includes("parcelado");
  box.style.display = isInstallment ? "block" : "none";

  if (!isInstallment) return;

  const parcelas = document.getElementById("quote-parcelas-count")?.value || 12;
  const taxa = document.getElementById("quote-taxa-juros")?.value || 2.99;
  const sim = calculateInstallments(grandTotal, parcelas, taxa);

  const resumoEl = document.getElementById("display-quote-parcelamento-resumo");
  if (resumoEl) {
    resumoEl.innerHTML = `<span>💡 Proposta ao cliente: <strong>${sim.installments}x de ${formatCurrency(sim.perInstallment)}</strong> (Total c/ juros: ${formatCurrency(sim.totalWithInterest)})</span>`;
  }
}

function saveQuote(shouldSendWhatsApp = false) {
  const clientName = document.getElementById("quote-client-name")?.value.trim();
  const clientPhone = document.getElementById("quote-client-phone")?.value.trim();

  if (!clientName) {
    alert("Por favor, informe o Nome do Cliente.");
    document.getElementById("quote-client-name")?.focus();
    return;
  }

  if (!clientPhone) {
    alert("Por favor, informe o WhatsApp do Cliente para o envio da proposta.");
    document.getElementById("quote-client-phone")?.focus();
    return;
  }

  if (quoteServices.length === 0) {
    if (!confirm("Aviso: Nenhum serviço foi adicionado ao orçamento. Deseja salvar mesmo assim?")) {
      return;
    }
  }

  const existingId = document.getElementById("field-quote-id")?.value;
  const isEditing = Boolean(existingId);
  const quoteId = isEditing ? existingId : "orc_" + Date.now();
  const quoteNumber = isEditing && activeQuote ? activeQuote.numero : generateNextQuoteNumber();

  const totalServ = quoteServices.reduce((sum, s) => sum + (s.subtotal || 0), 0);
  const totalMat = quoteMaterials.reduce((sum, m) => sum + (m.subtotal || 0), 0);
  const discount = Number(document.getElementById("quote-discount")?.value) || 0;
  const grandTotal = Math.max(0, totalServ + totalMat - discount);
  const validityDays = Number(document.getElementById("quote-validity-days")?.value) || 10;

  // Calcula data de validade futura
  const validUntil = new Date();
  validUntil.setDate(validUntil.getDate() + validityDays);
  const validUntilISO = validUntil.toISOString().split("T")[0];

  const quotePayTerms = document.getElementById("quote-payment-terms")?.value || "Pix / Cartão";
  let quoteParcelamento = null;
  if (quotePayTerms.includes("com juros") || quotePayTerms.includes("Parcelado") || quotePayTerms.includes("parcelado")) {
    const pCount = document.getElementById("quote-parcelas-count")?.value || 12;
    const pTaxa = document.getElementById("quote-taxa-juros")?.value || 2.99;
    quoteParcelamento = calculateInstallments(grandTotal, pCount, pTaxa);
  }

  const quoteObj = {
    id: quoteId,
    numero: quoteNumber,
    data: getTodayISODate(),
    validadeDias: validityDays,
    validadeData: validUntilISO,
    status: document.getElementById("quote-status-select")?.value || "pendente",
    tecnico: document.getElementById("quote-technician")?.value || "Fernando Silva - Climatização",
    prazoExecucao: document.getElementById("quote-execution-time")?.value || "1 a 2 dias úteis",
    cliente: {
      nome: clientName,
      telefone: clientPhone,
      tipoImovel: "Residencial"
    },
    endereco: {
      rua: document.getElementById("quote-client-address")?.value.trim() || "",
      bairro: document.getElementById("quote-client-bairro")?.value.trim() || "Saquarema",
      cidade: "Saquarema - RJ",
      cep: "28990-000"
    },
    servicos: [...quoteServices],
    materiais: [...quoteMaterials],
    obsComercial: document.getElementById("quote-notes")?.value.trim() || "Mão de obra especializada Helptec Lagos.",
    garantia: "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra prestada.",
    financeiro: {
      totalServicos: totalServ,
      totalMateriais: totalMat,
      desconto: discount,
      valorTotal: grandTotal,
      formaPagamento: quotePayTerms,
      parcelamento: quoteParcelamento
    }
  };

  if (isEditing) {
    const idx = quotes.findIndex(q => q.id === quoteId);
    if (idx !== -1) quotes[idx] = quoteObj;
    else quotes.unshift(quoteObj);
  } else {
    quotes.unshift(quoteObj);
  }

  saveQuotesData(true, quoteObj);
  closeQuoteEditor();
  renderQuotesList();
  renderDashboard();

  if (shouldSendWhatsApp) {
    sendQuoteViaWhatsApp(quoteObj);
    showToast(`✅ Orçamento ${quoteNumber} salvo! Enviando proposta no WhatsApp...`);
  } else {
    showToast(`✅ Orçamento ${quoteNumber} salvo com sucesso!`);
  }
}

function sendQuoteViaWhatsApp(quote) {
  const targetPhone = formatWhatsAppPhone(quote.cliente?.telefone);
  const parcelamentoTexto = quote.financeiro?.parcelamento
    ? `\n   💳 *Opção Parcelada:* ${quote.financeiro.parcelamento.installments}x de ${formatCurrency(quote.financeiro.parcelamento.perInstallment)} (Total c/ juros: ${formatCurrency(quote.financeiro.parcelamento.totalWithInterest)})`
    : "";

  const servicosTexto = (quote.servicos || []).map(s => `  ⚡ *${s.nome}* (Qtd: ${s.qtd})\n     ${formatCurrency(s.subtotal)}${s.descricao ? ` - _${s.descricao}_` : ""}`).join("\n");

  const materiaisTexto = (quote.materiais && quote.materiais.length > 0)
    ? "\n📦 *PEÇAS & MATERIAIS INCLUSOS:*\n" + quote.materiais.map(m => `  • ${m.nome} (Qtd: ${m.qtd}) - ${formatCurrency(m.subtotal)}`).join("\n")
    : "";

  const validadeTexto = quote.validadeData ? formatDateBR(quote.validadeData) : `${quote.validadeDias || 10} dias`;

  const mensagem = `⚡ *HELPTEC LAGOS - PROPOSTA DE ORÇAMENTO* ⚡
=========================================
📋 *Orçamento Nº:* ${quote.numero}
🗓️ *Data:* ${formatDateBR(quote.data)}  |  ⏳ *Validade:* até ${validadeTexto}
👤 *Cliente:* ${quote.cliente?.nome || "Cliente"}
📍 *Local:* ${quote.endereco?.bairro || "Saquarema"} - Saquarema/RJ
👨‍🔧 *Técnico Responsável:* ${quote.tecnico || "Fernando Silva"}

🛠️ *SERVIÇOS PROPOSTOS:*
${servicosTexto || "  • Conforme avaliação técnica"}${materiaisTexto}

💰 *INVESTIMENTO:*
• Subtotal Serviços: ${formatCurrency(quote.financeiro?.totalServicos || 0)}${quote.financeiro?.totalMateriais > 0 ? `\n• Subtotal Peças: ${formatCurrency(quote.financeiro.totalMateriais)}` : ""}${quote.financeiro?.desconto > 0 ? `\n• Desconto Especial: - ${formatCurrency(quote.financeiro.desconto)}` : ""}
⭐ *VALOR TOTAL: ${formatCurrency(quote.financeiro?.valorTotal || 0)}*

💳 *Condições de Pagamento:* ${quote.financeiro?.formaPagamento || "Pix à vista ou Cartão até 12x"}${parcelamentoTexto}
⏱️ *Prazo de Execução:* ${quote.prazoExecucao || "1 a 2 dias úteis"}
🛡️ *Garantia:* ${quote.garantia || "90 dias sobre a mão de obra (Art. 26 CDC)."}
${quote.obsComercial ? `\n📝 *Obs:* ${quote.obsComercial}\n` : ""}
-----------------------------------------
👉 *Para APROVAR este orçamento ou agendar a data do serviço, basta responder a esta mensagem!*

📞 WhatsApp Helptec: (22) 99820-2012
🌐 Site: https://helpteclagos.com.br
Saquarema / Região dos Lagos - RJ`;

  const encoded = encodeURIComponent(mensagem);
  const waUrl = targetPhone
    ? `https://wa.me/${targetPhone}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  window.open(waUrl, "_blank");
}

function openQuoteReportModal(quote) {
  currentQuoteReport = quote;
  const modal = document.getElementById("modal-quote-report");
  if (!modal) return;

  // Header meta
  document.getElementById("toolbar-quote-num").textContent = quote.numero;
  document.getElementById("doc-quote-number").textContent = quote.numero;
  document.getElementById("doc-quote-date").textContent = formatDateBR(quote.data);
  document.getElementById("doc-quote-valid-until").textContent = formatDateBR(quote.validadeData);

  const statusLabels = {
    pendente: "AGUARDANDO APROVAÇÃO",
    aprovado: "APROVADO",
    recusado: "RECUSADO / VENCIDO"
  };
  document.getElementById("doc-quote-status-badge").textContent = statusLabels[quote.status] || quote.status.toUpperCase();

  // Client Details
  document.getElementById("doc-quote-client-name").textContent = quote.cliente?.nome || "Cliente";
  document.getElementById("doc-quote-client-phone").textContent = quote.cliente?.telefone || "--";
  document.getElementById("doc-quote-client-type").textContent = quote.cliente?.tipoImovel || "Residencial";
  document.getElementById("doc-quote-client-address").textContent = quote.endereco?.rua || "Saquarema";
  document.getElementById("doc-quote-client-bairro").textContent = (quote.endereco?.bairro || "Saquarema") + " - Saquarema/RJ";
  document.getElementById("doc-quote-technician").textContent = quote.tecnico || "Fernando Silva";
  document.getElementById("doc-quote-sig-technician").textContent = quote.tecnico || "Fernando Silva";

  // Services Table
  const tbodyServ = document.getElementById("doc-quote-tbody-services");
  tbodyServ.innerHTML = (quote.servicos || []).map(s => `
    <tr>
      <td><strong>${escapeHTML(s.nome)}</strong>${s.descricao ? `<br><small style="color:#555;">${escapeHTML(s.descricao)}</small>` : ""}</td>
      <td style="text-align: center;">${s.qtd}</td>
      <td style="text-align: right;">${formatCurrency(s.valorUnitario)}</td>
      <td style="text-align: right; font-weight: 700;">${formatCurrency(s.subtotal)}</td>
    </tr>
  `).join("");

  // Materials Table
  const secMat = document.getElementById("doc-quote-section-materials");
  const tbodyMat = document.getElementById("doc-quote-tbody-materials");
  if (quote.materiais && quote.materiais.length > 0) {
    secMat.style.display = "block";
    tbodyMat.innerHTML = quote.materiais.map(m => `
      <tr>
        <td><strong>${escapeHTML(m.nome)}</strong></td>
        <td style="text-align: center;">${m.qtd}</td>
        <td style="text-align: right;">${formatCurrency(m.valorUnitario)}</td>
        <td style="text-align: right; font-weight: 700;">${formatCurrency(m.subtotal)}</td>
      </tr>
    `).join("");
  } else {
    secMat.style.display = "none";
  }

  // Terms and Financial
  document.getElementById("doc-quote-warranty-text").innerHTML = `🛡️ <strong>Garantia:</strong> ${escapeHTML(quote.garantia || "90 dias sobre a mão de obra.")}`;
  document.getElementById("doc-quote-time-text").innerHTML = `⏱️ <strong>Prazo de Execução:</strong> ${escapeHTML(quote.prazoExecucao || "1 a 2 dias úteis")}`;
  document.getElementById("doc-quote-notes-text").textContent = quote.obsComercial ? `Obs: ${quote.obsComercial}` : "";

  document.getElementById("doc-quote-total-services").textContent = formatCurrency(quote.financeiro?.totalServicos || 0);

  const lineMat = document.getElementById("doc-quote-line-materials");
  if (quote.financeiro?.totalMateriais > 0) {
    lineMat.style.display = "flex";
    document.getElementById("doc-quote-total-materials").textContent = formatCurrency(quote.financeiro.totalMateriais);
  } else {
    lineMat.style.display = "none";
  }

  const lineDisc = document.getElementById("doc-quote-line-discount");
  if (quote.financeiro?.desconto > 0) {
    lineDisc.style.display = "flex";
    document.getElementById("doc-quote-total-discount").textContent = "- " + formatCurrency(quote.financeiro.desconto);
  } else {
    lineDisc.style.display = "none";
  }

  document.getElementById("doc-quote-grand-total").textContent = formatCurrency(quote.financeiro?.valorTotal || 0);
  const docQuoteParcela = quote.financeiro?.parcelamento ? ` (${quote.financeiro.parcelamento.installments}x de ${formatCurrency(quote.financeiro.parcelamento.perInstallment)})` : "";
  document.getElementById("doc-quote-payment-info").textContent = `Condições: ${quote.financeiro?.formaPagamento || "Pix / Cartão"}${docQuoteParcela}`;

  modal.style.display = "flex";
}

function convertQuoteToWorkOrder(quoteId) {
  const quote = quotes.find(q => q.id === quoteId);
  if (!quote) return;

  // Marca orçamento como aprovado
  quote.status = "aprovado";
  saveQuotesData(true, quote);
  renderQuotesList();

  // Cria payload da nova O.S.
  const newOS = {
    id: "os_" + Date.now(),
    numero: generateNextOSNumber(),
    data: getTodayISODate(),
    hora: getCurrentTimeString(),
    tecnico: quote.tecnico || "Fernando Silva - Climatização",
    status: "em_andamento",
    cliente: {
      nome: quote.cliente?.nome || "",
      telefone: quote.cliente?.telefone || "",
      cpf: quote.cliente?.cpf || "",
      email: quote.cliente?.email || "",
      tipoImovel: quote.cliente?.tipoImovel || "Residencial"
    },
    endereco: {
      rua: quote.endereco?.rua || "",
      bairro: quote.endereco?.bairro || "Saquarema",
      cidade: quote.endereco?.cidade || "Saquarema - RJ",
      cep: quote.endereco?.cep || "28990-000",
      referencia: quote.endereco?.referencia || "",
      lat: null,
      lng: null,
      precisao: null
    },
    servicos: (quote.servicos || []).map(s => ({ ...s })),
    materiais: (quote.materiais || []).map(m => ({ ...m })),
    fotos: [],
    parecerTecnico: `Atendimento gerado a partir do Orçamento Comercial ${quote.numero}. Serviços a executar conforme acordado com o cliente.`,
    garantia: quote.garantia || "Garantia de 90 dias conforme Art. 26 do CDC sobre a mão de obra executada.",
    obsCliente: quote.obsComercial || "",
    financeiro: {
      totalServicos: quote.financeiro?.totalServicos || 0,
      totalMateriais: quote.financeiro?.totalMateriais || 0,
      desconto: quote.financeiro?.desconto || 0,
      valorTotal: quote.financeiro?.valorTotal || 0,
      formaPagamento: quote.financeiro?.formaPagamento || "Pix (Chave WhatsApp Helptec)",
      statusPagamento: "Pendente",
      parcelamento: quote.financeiro?.parcelamento || null
    },
    assinatura: {
      dataUrl: "",
      nomeSignee: quote.cliente?.nome || ""
    }
  };

  openNewForm(newOS);
  showToast(`🚀 Orçamento ${quote.numero} aprovado! Convertido em ${newOS.numero}.`);
}

function deleteQuote(id) {
  quotes = quotes.filter(q => q.id !== id);
  saveQuotesData(false);
  if (typeof deleteCloudDocument === "function") {
    deleteCloudDocument(`helptec_lagos_quote__${id}`);
  }
  renderQuotesList();
  renderDashboard();
  showToast("Orçamento excluído.");
}

function generateNextQuoteNumber() {
  const currentYear = new Date().getFullYear();
  let maxSeq = 0;
  quotes.forEach(q => {
    const match = q.numero && q.numero.match(/ORC-(\d{4})-(\d+)/);
    if (match) {
      const year = match[1];
      const seq = parseInt(match[2], 10);
      if (year === String(currentYear) && seq > maxSeq) {
        maxSeq = seq;
      }
    }
  });
  const nextSeq = String(maxSeq + 1).padStart(4, "0");
  return `ORC-${currentYear}-${nextSeq}`;
}

// Autocomplete de clientes existentes em tempo real
function populateClientsDatalist() {
  const datalist = document.getElementById("clients-datalist");
  if (!datalist) return;

  const clientMap = new Map();

  // Junta clientes de O.S. e de Orçamentos
  workOrders.forEach(os => {
    if (os.cliente?.nome) {
      const key = os.cliente.nome.trim();
      if (!clientMap.has(key)) {
        clientMap.set(key, {
          nome: os.cliente.nome,
          telefone: os.cliente.telefone || "",
          rua: os.endereco?.rua || "",
          bairro: os.endereco?.bairro || "Saquarema",
          tipoImovel: os.cliente.tipoImovel || "Residencial",
          cpf: os.cliente.cpf || "",
          email: os.cliente.email || ""
        });
      }
    }
  });

  quotes.forEach(q => {
    if (q.cliente?.nome) {
      const key = q.cliente.nome.trim();
      if (!clientMap.has(key)) {
        clientMap.set(key, {
          nome: q.cliente.nome,
          telefone: q.cliente.telefone || "",
          rua: q.endereco?.rua || "",
          bairro: q.endereco?.bairro || "Saquarema",
          tipoImovel: q.cliente.tipoImovel || "Residencial",
          cpf: q.cliente.cpf || "",
          email: q.cliente.email || ""
        });
      }
    }
  });

  datalist.innerHTML = Array.from(clientMap.values()).map(c => `
    <option value="${escapeHTML(c.nome)}">${escapeHTML(c.telefone)} · ${escapeHTML(c.bairro)}</option>
  `).join("");

  // Listener para auto-preenchimento no formulário de Orçamento
  const quoteClientInput = document.getElementById("quote-client-name");
  quoteClientInput?.addEventListener("input", () => {
    const val = quoteClientInput.value.trim();
    const found = clientMap.get(val);
    if (found) {
      if (found.telefone) document.getElementById("quote-client-phone").value = found.telefone;
      if (found.rua) document.getElementById("quote-client-address").value = found.rua;
      if (found.bairro) {
        document.getElementById("quote-client-bairro").value = found.bairro;
        document.querySelectorAll("#quote-bairros-chips .chip-btn").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.bairro === found.bairro);
        });
      }
      showToast(`⚡ Dados de ${found.nome} preenchidos automaticamente!`);
    }
  });

  // Listener para auto-preenchimento no formulário de O.S.
  const osClientInput = document.getElementById("field-cliente-nome");
  osClientInput?.addEventListener("input", () => {
    const val = osClientInput.value.trim();
    const found = clientMap.get(val);
    if (found) {
      if (found.telefone) document.getElementById("field-cliente-telefone").value = found.telefone;
      if (found.cpf) document.getElementById("field-cliente-cpf").value = found.cpf;
      if (found.email) document.getElementById("field-cliente-email").value = found.email;
      if (found.tipoImovel) document.getElementById("field-tipo-imovel").value = found.tipoImovel;
      if (found.rua) document.getElementById("field-endereco-rua").value = found.rua;
      if (found.bairro) document.getElementById("field-endereco-bairro").value = found.bairro;
      showToast(`⚡ Dados de ${found.nome} preenchidos automaticamente!`);
    }
  });
}
