export function formatBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatSol(value: number): string {
  return `${value.toFixed(6)} SOL`;
}
