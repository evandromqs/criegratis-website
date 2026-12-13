/**
 * Utilitários para gerar e validar payloads Pix (BR Code / EMV).
 *
 * O QR Code de pagamento Pix não é a chave solta: precisa ser um payload EMV
 * com CRC16 no final. Estes helpers seguem o manual do Banco Central.
 */

const PIX_GUI = "BR.GOV.BCB.PIX";
const MAX_NAME = 25;
const MAX_CITY = 15;

function tlv(id: string, value: string): string {
  const size = value.length.toString().padStart(2, "0");
  return `${id}${size}${value}`;
}

/** Remove acentos e caracteres não suportados no payload Pix. */
export function sanitizePixText(value: string, maxLength: number): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** CRC16/CCITT-FALSE, exigido pelo campo 63 do BR Code. */
export function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/**
 * Normaliza chaves digitadas com máscara:
 * CPF/CNPJ com pontos e telefone com parênteses passam a usar o formato
 * aceito pelo Pix (somente dígitos e +55 para telefone).
 */
export function normalizePixKey(raw: string): string {
  const key = raw.trim();
  if (!key || key.includes("@")) return key;

  // CNPJ alfanumérico com máscara: as letras fazem parte da chave.
  if (/^[0-9A-Z]{2}\.[0-9A-Z]{3}\.[0-9A-Z]{3}\/[0-9A-Z]{4}-\d{2}$/i.test(key)) {
    return key.replace(/[./-]/g, "").toUpperCase();
  }

  const digits = key.replace(/\D/g, "");
  const hasPunctuation = /[.\-()\s/+]/.test(key);
  if (!hasPunctuation) return key;

  // CPF (000.000.000-00) e CNPJ (00.000.000/0000-00)
  if (digits.length === 11 && key.includes(".") && !key.includes("(")) return digits;
  if (digits.length === 14) return digits;

  // Telefones com DDD
  if (digits.length === 10 || digits.length === 11) return `+55${digits}`;
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) {
    return `+${digits}`;
  }

  return key;
}

/** Aceita "10,50", "R$ 10.50" etc. e devolve "10.50". */
export function normalizePixAmount(input: string): string | undefined {
  const cleaned = input.trim().replace(/[^\d.,]/g, "");
  if (!cleaned) return undefined;

  const normalized = cleaned.includes(",")
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned;

  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) return undefined;
  return value.toFixed(2);
}

export interface PixPayloadOptions {
  key: string;
  name?: string;
  city?: string;
  /** Valor já normalizado (ex: "10.50"). Deixe vazio para valor livre. */
  amount?: string;
  /** Identificador da transação (até 25 caracteres). Padrão: "***". */
  txid?: string;
}

export function buildPixPayload({
  key,
  name,
  city,
  amount,
  txid,
}: PixPayloadOptions): string {
  const cleanKey = normalizePixKey(key);

  // Se o usuário colou um BR Code completo e válido, mantemos como está.
  if (isPixPayload(cleanKey)) return cleanKey;

  const merchantName = sanitizePixText(name?.trim() || "RECEBEDOR", MAX_NAME);
  const merchantCity = sanitizePixText(city?.trim() || "BRASIL", MAX_CITY);
  const cleanAmount = amount && /^\d+\.\d{2}$/.test(amount) ? amount : undefined;
  const cleanTxid = sanitizePixText(txid?.trim() || "***", 25).replace(/\s/g, "") || "***";

  let merchantAccount = tlv("00", PIX_GUI) + tlv("01", cleanKey);
  merchantAccount = tlv("26", merchantAccount);

  let payload = tlv("00", "01");
  payload += merchantAccount;
  payload += tlv("52", "0000");
  payload += tlv("53", "986");
  if (cleanAmount) payload += tlv("54", cleanAmount);
  payload += tlv("58", "BR");
  payload += tlv("59", merchantName);
  payload += tlv("60", merchantCity);
  payload += tlv("62", tlv("05", cleanTxid));
  payload += "6304";

  return payload + crc16(payload);
}

function readTlv(source: string, start: number) {
  const id = source.slice(start, start + 2);
  const length = Number(source.slice(start + 2, start + 4));
  if (!id || !Number.isInteger(length) || length < 0) return null;

  const value = source.slice(start + 4, start + 4 + length);
  if (value.length !== length) return null;

  return { id, value, next: start + 4 + length };
}

/** Extrai a chave Pix de um payload BR Code. Retorna null se não encontrar. */
export function parsePixPayloadKey(payload: string): string | null {
  let position = 0;

  while (position < payload.length - 4) {
    const field = readTlv(payload, position);
    if (!field) return null;

    if (field.id === "26") {
      let inner = 0;
      while (inner < field.value.length) {
        const sub = readTlv(field.value, inner);
        if (!sub) break;
        if (sub.id === "01") return sub.value;
        inner = sub.next;
      }
    }

    position = field.next;
  }

  return null;
}

/** Verifica se a string é um BR Code Pix completo e com CRC válido. */
export function isPixPayload(value: string): boolean {
  const payload = value.trim();
  if (!payload.startsWith("000201") || payload.length < 10) return false;
  if (!payload.includes("6304")) return false;

  const expected = payload.slice(-4).toUpperCase();
  return crc16(payload.slice(0, -4)) === expected;
}
