export interface Lancamento {
  descricao: string;
  valor: number|null;
  tipo: 'entrada' | 'saida';
}