export type StatusVeiculo = "DISPONIVEL" | "VENDIDO" | "EM_PREPARACAO" | "RESERVADO";
export type TipoVeiculo = "SEDAN" | "SUV" | "HATCH" | "ESPORTIVO" | "PICAPE" | "UTILITARIO";
export type Cambio = "MANUAL" | "AUTOMATICO" | "CVT" | "AUTOMATIZADO";
export type Combustivel = "FLEX" | "GASOLINA" | "DIESEL" | "HIBRIDO" | "ELETRICO";
export type FormaPagamento = "PIX" | "TRANSFERENCIA" | "FINANCIAMENTO" | "CARTAO" | "DINHEIRO";
export type StatusProposta = "NOVO" | "EM_NEGOCIACAO" | "FINALIZADO" | "PERDIDO";
export type StatusVenda = "PENDENTE_APROVACAO" | "APROVADA" | "REPROVADA";

export type Veiculo = {
  id: number;
  marca: string;
  modelo: string;
  ano: string;
  tipo: TipoVeiculo;
  cambio: Cambio;
  combustivel: Combustivel;
  motor?: string;
  cor?: string;
  placaFinal?: string;
  quilometragem: number;
  valorCompra: number;
  valorVenda: number;
  valorFipe: number;
  custosExtras: number;
  custoTotal: number;
  lucroProjetado: number;
  status: StatusVeiculo;
  opcionais?: string;
  descricao?: string;
  imagens: string[];
  despesas?: DespesaVeiculo[];
};

export type DespesaVeiculo = {
  id?: number;
  tipo: string;
  descricao: string;
  valor: number;
  data?: string;
};

export type FipeItem = {
  codigo: string;
  nome: string;
};

export type FipeValor = {
  marca: string;
  modelo: string;
  ano: string;
  valor: number;
};

export type Cliente = {
  nome: string;
  telefone: string;
  email?: string;
  cpf?: string;
};

export type Proposta = {
  id: number;
  veiculoId: number;
  veiculo: string;
  cliente: Cliente;
  entrada?: number;
  parcelas?: number;
  mensagem?: string;
  status: StatusProposta;
  criadoEm: string;
};

export type Venda = {
  id: number;
  veiculoId: number;
  veiculo: string;
  cliente: Cliente;
  valorFinal: number;
  lucroReal: number;
  formaPagamento: FormaPagamento;
  status: StatusVenda;
  vendedor?: string;
  aprovadoPor?: string;
  aprovadoEm?: string;
  vendidoEm: string;
};

export type Usuario = {
  id: number;
  nome: string;
  email: string;
  role: "ADMIN" | "VENDEDOR";
};

export type Dashboard = {
  kpis: {
    saldoCaixa: number;
    faturamentoMensal: number;
    lucroLiquido: number;
    carrosEmEstoque: number;
    patrimonioPatio: number;
    margemMedia: number;
  };
  vendasPorMes: { label: string; value: number }[];
  estoquePorMarca: { label: string; value: number }[];
};
