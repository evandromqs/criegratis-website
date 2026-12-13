"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Crop as CropIcon,
  RotateCw,
  Download,
  Trash2,
} from "lucide-react";
import { CropBox, Size, fitCropBox, moveCropBox, resizeCropBox } from "@/lib/crop";

interface AspectRatioPreset {
  label: string;
  value: number | null; // width / height or null for free
}

const PRESETS: AspectRatioPreset[] = [
  { label: "Livre", value: null },
  { label: "1:1 (Quadrado)", value: 1 },
  { label: "4:5 (Feed Insta)", value: 4 / 5 },
  { label: "9:16 (Stories / TikTok)", value: 9 / 16 },
  { label: "16:9 (YouTube / Banner)", value: 16 / 9 },
  { label: "4:3 (Foto)", value: 4 / 3 },
];

export default function ImageCropTool() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>("imagem-recortada");
  const [selectedRatio, setSelectedRatio] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Coordenadas de corte relativas (0 a 100%)
  const [cropBox, setCropBox] = useState({ x: 10, y: 10, width: 80, height: 80 });

  const [imageSize, setImageSize] = useState<Size | null>(null);

  const imgRef = useRef<HTMLImageElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<{ mode: "move" | "resize"; x: number; y: number; box: CropBox } | null>(null);

  // Libera a imagem anterior ao trocar, girar ou sair da página.
  useEffect(() => () => { if (imageSrc) URL.revokeObjectURL(imageSrc); }, [imageSrc]);

  const showImage = (url: string) => {
    setImageSize(null);
    setImageSrc(url);
  };

  const handleImageUpload = (file: File | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImageName(file.name.replace(/\.[^/.]+$/, ""));
    showImage(URL.createObjectURL(file));
  };

  const handleImageLoad = () => {
    const img = imgRef.current;
    if (!img) return;
    const size = { width: img.naturalWidth, height: img.naturalHeight };
    setImageSize(size);
    setCropBox(fitCropBox(selectedRatio, size));
  };

  const handleSelectRatio = (ratio: number | null) => {
    setSelectedRatio(ratio);
    if (imageSize) setCropBox(fitCropBox(ratio, imageSize));
  };

  // Gira os pixels de verdade, para a prévia e o recorte usarem a mesma imagem.
  const handleRotate = () => {
    const img = imgRef.current;
    if (!img || !imageSize) return;
    const canvas = document.createElement("canvas");
    canvas.width = imageSize.height;
    canvas.height = imageSize.width;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.translate(canvas.width, 0);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(img, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) showImage(URL.createObjectURL(blob));
    }, "image/png");
  };

  const startDrag = (mode: "move" | "resize", e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { mode, x: e.clientX, y: e.clientY, box: cropBox };
  };

  const handleDrag = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const rect = imgRef.current?.getBoundingClientRect();
    if (!drag || !rect || !imageSize) return;
    const dx = ((e.clientX - drag.x) / rect.width) * 100;
    const dy = ((e.clientY - drag.y) / rect.height) * 100;
    setCropBox(drag.mode === "move"
      ? moveCropBox(drag.box, dx, dy)
      : resizeCropBox(drag.box, dx, dy, selectedRatio, imageSize));
  };

  const endDrag = () => {
    dragRef.current = null;
  };

  const executeCrop = () => {
    const img = imgRef.current;
    if (!img || !imageSize) return;
    setIsProcessing(true);

    const canvas = document.createElement("canvas");
    canvas.width = Math.round((cropBox.width / 100) * imageSize.width);
    canvas.height = Math.round((cropBox.height / 100) * imageSize.height);
    canvas.getContext("2d")?.drawImage(
      img,
      (cropBox.x / 100) * imageSize.width,
      (cropBox.y / 100) * imageSize.height,
      canvas.width,
      canvas.height,
      0,
      0,
      canvas.width,
      canvas.height
    );
    canvas.toBlob((blob) => {
      setIsProcessing(false);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${imageName}-recortada.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  };

  return (
    <div className="space-y-6">
      {!imageSrc ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/50 hover:bg-slate-100/70 dark:hover:bg-slate-900/80 p-12 text-center cursor-pointer transition-all"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleImageUpload(e.target.files?.[0] || null)}
            className="hidden"
          />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-3 shadow-xs">
            <CropIcon className="h-7 w-7" />
          </div>
          <p className="text-base font-bold text-slate-900 dark:text-white">
            Clique para selecionar a imagem que deseja recortar
          </p>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Suporta JPG, PNG, WebP e outros formatos
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controles de Proporção e Rotação */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400 mr-1">
                Proporção:
              </span>
              {PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectRatio(preset.value)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    selectedRatio === preset.value
                      ? "bg-blue-600 text-white shadow-xs"
                      : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRotate}
                title="Girar 90°"
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 cursor-pointer shadow-2xs"
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span>Girar 90°</span>
              </button>

              <button
                onClick={() => setImageSrc(null)}
                title="Trocar imagem"
                className="flex items-center gap-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer px-2"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Trocar</span>
              </button>
            </div>
          </div>

          {/* Área Interativa de Visualização e Recorte */}
          <div
            className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 flex items-center justify-center p-4 min-h-[340px] max-h-[500px]"
          >
            <div className="relative inline-block max-w-full max-h-full">
              <img
                ref={imgRef}
                src={imageSrc}
                onLoad={handleImageLoad}
                draggable={false}
                alt="Para recortar"
                className="block max-h-[440px] w-auto max-w-full select-none"
              />

              {/* Overlay Escuro */}
              <div className="absolute inset-0 pointer-events-none" />

              {/* Caixa de Recorte Iluminada */}
              <div
                onPointerDown={(e) => startDrag("move", e)}
                onPointerMove={handleDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                style={{
                  left: `${cropBox.x}%`,
                  top: `${cropBox.y}%`,
                  width: `${cropBox.width}%`,
                  height: `${cropBox.height}%`,
                }}
                className="absolute border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] cursor-move touch-none rounded-sm flex items-center justify-center"
              >
                <div
                  onPointerDown={(e) => startDrag("resize", e)}
                  aria-label="Redimensionar recorte"
                  className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full border-2 border-blue-600 bg-white cursor-nwse-resize touch-none"
                />
                {/* Linhas guia de terços */}
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-40">
                  <div className="border-r border-b border-white" />
                  <div className="border-r border-b border-white" />
                  <div className="border-b border-white" />
                  <div className="border-r border-b border-white" />
                  <div className="border-r border-b border-white" />
                  <div className="border-b border-white" />
                  <div className="border-r border-white" />
                  <div className="border-r border-white" />
                  <div />
                </div>
              </div>
            </div>
          </div>

          {/* Botão de Download */}
          <button
            onClick={executeCrop}
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 sm:py-4 px-6 text-sm sm:text-base shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
          >
            <Download className="h-5 w-5" />
            <span>Recortar e Baixar Imagem (PNG)</span>
          </button>
        </div>
      )}
    </div>
  );
}
