// Caixa de recorte em porcentagem da imagem exibida.
export interface CropBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

const MIN = 5;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Converte a proporção em pixels (ex.: 1 = quadrado) para a relação largura% / altura%. */
const percentRatio = (ratio: number, image: Size) => (ratio * image.height) / image.width;

/** Maior caixa centralizada na proporção pedida, ocupando até 80% de cada lado. */
export function fitCropBox(ratio: number | null, image: Size): CropBox {
  let width = 80;
  let height = 80;
  if (ratio) {
    const relation = percentRatio(ratio, image);
    height = width / relation;
    if (height > 80) {
      height = 80;
      width = height * relation;
    }
  }
  return { x: (100 - width) / 2, y: (100 - height) / 2, width, height };
}

export function moveCropBox(box: CropBox, dx: number, dy: number): CropBox {
  return { ...box, x: clamp(box.x + dx, 0, 100 - box.width), y: clamp(box.y + dy, 0, 100 - box.height) };
}

/** Redimensiona pelo canto inferior direito, mantendo a proporção quando houver. */
export function resizeCropBox(box: CropBox, dx: number, dy: number, ratio: number | null, image: Size): CropBox {
  const maxWidth = 100 - box.x;
  const maxHeight = 100 - box.y;
  if (!ratio) {
    return { ...box, width: clamp(box.width + dx, MIN, maxWidth), height: clamp(box.height + dy, MIN, maxHeight) };
  }
  const relation = percentRatio(ratio, image);
  const width = clamp(box.width + dx, Math.min(MIN, maxWidth), Math.min(maxWidth, maxHeight * relation));
  return { ...box, width, height: width / relation };
}
