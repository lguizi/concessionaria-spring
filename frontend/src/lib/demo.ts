import type { Dashboard, Proposta, Veiculo, Venda } from "../types";

export const demoVehicles: Veiculo[] = [
  {
    id: 1,
    marca: "BMW",
    modelo: "320i M Sport",
    ano: "2023",
    tipo: "SEDAN",
    cambio: "AUTOMATICO",
    combustivel: "FLEX",
    motor: "2.0 Turbo",
    cor: "Preto Safira",
    placaFinal: "7",
    quilometragem: 18400,
    valorCompra: 218000,
    valorVenda: 248900,
    valorFipe: 239400,
    custosExtras: 2800,
    custoTotal: 220800,
    lucroProjetado: 28100,
    status: "DISPONIVEL",
    opcionais: "Multimidia, bancos em couro, camera de re, piloto automatico, sensores de estacionamento",
    descricao: "Unico dono, laudo cautelar aprovado, revisoes em dia e pronta entrega.",
    imagens: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85"
    ],
    despesas: [{ tipo: "PREPARACAO", descricao: "Revisao de entrada", valor: 2800 }]
  },
  {
    id: 2,
    marca: "Jeep",
    modelo: "Compass Limited",
    ano: "2022",
    tipo: "SUV",
    cambio: "AUTOMATICO",
    combustivel: "FLEX",
    motor: "1.3 Turbo",
    cor: "Cinza Granite",
    placaFinal: "4",
    quilometragem: 32100,
    valorCompra: 142000,
    valorVenda: 166900,
    valorFipe: 158800,
    custosExtras: 2600,
    custoTotal: 144600,
    lucroProjetado: 22300,
    status: "DISPONIVEL",
    opcionais: "Teto panoramico, ar digital dual zone, partida remota, central 10 polegadas",
    descricao: "SUV completo, revisado, com pneus novos e garantia de motor e cambio.",
    imagens: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=85"
    ],
    despesas: [{ tipo: "FUNILARIA", descricao: "Polimento e pequenos reparos", valor: 2600 }]
  },
  {
    id: 3,
    marca: "Honda",
    modelo: "Civic Touring",
    ano: "2021",
    tipo: "SEDAN",
    cambio: "CVT",
    combustivel: "GASOLINA",
    motor: "1.5 Turbo",
    cor: "Branco Perolizado",
    placaFinal: "2",
    quilometragem: 41000,
    valorCompra: 128000,
    valorVenda: 149900,
    valorFipe: 145200,
    custosExtras: 3100,
    custoTotal: 131100,
    lucroProjetado: 18800,
    status: "DISPONIVEL",
    opcionais: "Honda Sensing, bancos eletricos, teto solar, carregador por inducao",
    descricao: "Sedan executivo com historico completo e excelente liquidez.",
    imagens: [
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=1400&q=85"
    ],
    despesas: [{ tipo: "DOCUMENTACAO", descricao: "Regularizacao documental", valor: 3100 }]
  }
];

export const demoDashboard: Dashboard = {
  kpis: {
    saldoCaixa: 231000,
    faturamentoMensal: 416500,
    lucroLiquido: 69200,
    carrosEmEstoque: 18,
    patrimonioPatio: 2840000,
    margemMedia: 23100
  },
  vendasPorMes: [
    { label: "jan", value: 280000 },
    { label: "fev", value: 350000 },
    { label: "mar", value: 315000 },
    { label: "abr", value: 428000 },
    { label: "mai", value: 416500 }
  ],
  estoquePorMarca: [
    { label: "BMW", value: 4 },
    { label: "Jeep", value: 6 },
    { label: "Honda", value: 3 },
    { label: "Toyota", value: 5 }
  ]
};

export const demoProposals: Proposta[] = [
  {
    id: 1,
    veiculoId: 1,
    veiculo: "BMW 320i M Sport",
    cliente: { nome: "Marina Costa", telefone: "(11) 98888-1122", email: "marina@email.com" },
    entrada: 80000,
    parcelas: 48,
    mensagem: "Tenho veiculo na troca e gostaria de simular o financiamento.",
    status: "NOVO",
    criadoEm: new Date().toISOString()
  }
];

export const demoSales: Venda[] = [
  {
    id: 1,
    veiculoId: 9,
    veiculo: "Toyota Corolla Altis",
    cliente: { nome: "Rafael Lima", telefone: "(19) 97777-5522" },
    valorFinal: 154000,
    lucroReal: 18300,
    formaPagamento: "FINANCIAMENTO",
    status: "APROVADA",
    vendedor: "Admin",
    vendidoEm: new Date().toISOString()
  }
];
