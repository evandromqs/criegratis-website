// Leitura de PDFs protegidos. Carregar um PDF criptografado com `ignoreEncryption`
// gera páginas em branco sem nenhum erro, por isso a descriptografia é obrigatória.

export class PdfPasswordError extends Error {
  constructor() {
    super("Este PDF pede senha para abrir. Use primeiro a ferramenta Desbloquear PDF.");
    this.name = "PdfPasswordError";
  }
}

/** Devolve o PDF sem criptografia. Lança PdfPasswordError se a senha não abrir o arquivo. */
export async function decryptPdf(bytes: Uint8Array, password: string): Promise<Uint8Array> {
  const { PDFDocument } = await import("@cantoo/pdf-lib");
  try {
    const pdf = await PDFDocument.load(bytes, { password });
    return await pdf.save();
  } catch (error) {
    if (error instanceof Error && /password/i.test(error.message)) throw new PdfPasswordError();
    throw error;
  }
}

/** Bytes prontos para editar. PDFs só com restrições (sem senha de abertura) são liberados aqui. */
export async function readPdfBytes(file: Blob): Promise<Uint8Array> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const { PDFDocument } = await import("pdf-lib");
  try {
    await PDFDocument.load(bytes, { updateMetadata: false });
    return bytes;
  } catch (error) {
    if (!(error instanceof Error && /encrypted/i.test(error.message))) throw error;
    return decryptPdf(bytes, "");
  }
}

export function pdfErrorMessage(error: unknown, fallback: string): string {
  return error instanceof PdfPasswordError ? error.message : fallback;
}
