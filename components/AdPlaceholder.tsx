/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import React from "react";

/**
 * Componente placeholder para futura reativação de anúncios Google AdSense.
 * Até a aprovação, o bloco permanece oculto e não carrega scripts de terceiros.
 * Retorna null até a reativação após aprovação do painel do AdSense.
 *
 * Para reativar, descomente o corpo do componente e remova estes comentários.
 */
export default function AdPlaceholder({
  slot = "7565796996",
  format = "auto",
  className = "",
  label = "Publicidade",
}: {
  slot?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
  label?: string;
}) {
  // Desativado até reativação após aprovação do AdSense.
  // Retorna null para evitar carregamento de googleads.g.doubleclick.net com conta não aprovada.
  return null;
}