// CNPJ numérico e alfanumérico: 12 posições [0-9A-Z] + 2 dígitos verificadores.
// No cálculo, cada caractere vale o código ASCII menos 48 ("0" = 0, "A" = 17).

const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function cleanCNPJ(cnpj: string): string {
  return cnpj.toUpperCase().replace(/[^0-9A-Z]/g, "");
}

export function formatCNPJ(cnpj: string): string {
  const clean = cleanCNPJ(cnpj);
  if (clean.length !== 14) return cnpj;
  return `${clean.slice(0, 2)}.${clean.slice(2, 5)}.${clean.slice(5, 8)}/${clean.slice(8, 12)}-${clean.slice(12)}`;
}

function checkDigit(base: string): number {
  let sum = 0;
  let weight = base.length - 7;
  for (const char of base) {
    sum += (char.charCodeAt(0) - 48) * weight;
    weight = weight === 2 ? 9 : weight - 1;
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

export function validateCNPJ(cnpj: string): boolean {
  const clean = cleanCNPJ(cnpj);
  if (!/^[0-9A-Z]{12}\d{2}$/.test(clean)) return false;
  if (/^(.)\1{13}$/.test(clean)) return false;
  const first = checkDigit(clean.slice(0, 12));
  const second = checkDigit(clean.slice(0, 12) + first);
  return clean.endsWith(`${first}${second}`);
}

export function generateCNPJ(formatted = true, alphanumeric = false): string {
  const pool = alphanumeric ? CHARS : CHARS.slice(0, 10);
  let base = "";
  for (let i = 0; i < 8; i++) base += pool[Math.floor(Math.random() * pool.length)];
  base += "0001"; // matriz
  const first = checkDigit(base);
  const raw = `${base}${first}${checkDigit(base + first)}`;
  return formatted ? formatCNPJ(raw) : raw;
}
