import React from "react";
import { Metadata } from "next";
import { ShieldCheck, Zap, Info } from "lucide-react";
import DollarBlockedIcon from "@/components/icons/DollarBlockedIcon";

import { SITE_URL } from "@/lib/seo";
import { TOOLS } from "@/lib/tools";

const TOOLS_COUNT = TOOLS.length;

export const metadata: Metadata = {
  title: `Sobre o Crie Grátis — +${TOOLS_COUNT} Ferramentas Gratuitas Rumo às 100`,
  description: `Conheça a missão do Crie Grátis: oferecer mais de ${TOOLS_COUNT} ferramentas web ultra-rápidas rumo às 100, 100% gratuitas e com total privacidade no navegador.`,
  alternates: {
    canonical: `${SITE_URL}/sobre`,
  },
  openGraph: {
    title: `Sobre o Crie Grátis — +${TOOLS_COUNT} Ferramentas Gratuitas Rumo às 100`,
    description: `Conheça a missão do Crie Grátis: oferecer mais de ${TOOLS_COUNT} ferramentas web ultra-rápidas rumo às 100, 100% gratuitas e com total privacidade no navegador.`,
    url: `${SITE_URL}/sobre`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
          <Info className="h-4 w-4" />
          <span>Nossa Missão</span>
        </div>
        <h1 className="text-3xl font-bold text-[#0F172A] sm:text-4xl">
          Sobre o Crie Grátis
        </h1>
        <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
          O Crie Grátis foi criado com um propósito claro: disponibilizar ferramentas indispensáveis, rápidas e gratuitas que funcionam diretamente no seu navegador.
        </p>
      </div>

      <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm space-y-8 text-[#0F172A] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A]">Por que o Crie Grátis existe?</h2>
          <p className="text-[#475569]">
            Muitas plataformas na internet exigem downloads de programas pesados, cadastros demorados ou cobram assinaturas abusivas para tarefas simples como comprimir uma imagem ou gerar um QR Code.
          </p>
          <p className="text-[#475569]">
            Nós acreditamos que utilitários fundamentais devem ser acessíveis a todos, com navegação fluida, sem anúncios invasivos e sem complicações.
          </p>
        </section>

        <section className="space-y-4 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Pilares Fundamentais</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981] border border-emerald-100">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-[#0F172A] text-sm">Privacidade em 1.º Lugar</h3>
              <p className="text-xs text-[#64748B]">
                Seus arquivos não são enviados para nossos servidores. O processamento ocorre no seu computador ou celular.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] border border-blue-100">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-[#0F172A] text-sm">Velocidade Máxima</h3>
              <p className="text-xs text-[#64748B]">
                Aproveitamos o poder de processamento nativo do seu navegador para entregar respostas em milissegundos.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#F59E0B] border border-amber-100">
                <DollarBlockedIcon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-[#0F172A] text-sm">Sem Pegadinhas (100% Grátis)</h3>
              <p className="text-xs text-[#64748B]">
                Sem cadastros, sem limite de uso diário e sem marcas d&apos;água nas suas imagens ou QR Codes.
              </p>
            </div>
          </div>
        </section>
        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Rumo às 100 Ferramentas</h2>
          <p className="text-[#475569]">
            Hoje já reunimos <strong>{TOOLS_COUNT} ferramentas gratuitas</strong> nas áreas de PDF, Imagem e Foto (incluindo Foto 3x4 e Passaporte), Documentos e Negócios (como Folha Timbrada, Orçamentos e Recibos), Calculadoras e Utilitários para Desenvolvedores. Estamos expandindo para completar <strong>100 ferramentas</strong> com novos geradores para autônomos, lojistas, estudantes e profissionais.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Quem está por trás do Crie Grátis</h2>
          <p className="text-[#475569]">
            O Crie Grátis é criado e mantido por <strong>Evandro Mqs</strong>, desenvolvedor que cria sites, aplicativos e sistemas para pequenos e médios negócios, entre eles lojas virtuais, catálogos e aplicativos para celular. As ferramentas daqui nasceram da mesma ideia do trabalho dele: resolver tarefas do dia a dia com soluções rápidas, simples e sem complicação.
          </p>
          <p className="text-[#475569]">
            Ele é responsável pelo desenvolvimento das ferramentas e pelo conteúdo do site. Você pode conhecer o restante do trabalho, incluindo outros projetos no ar, em{" "}
            <a href="https://evandromqs.site" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] hover:underline">
              evandromqs.site
            </a>
            . Sugestões, correções e dúvidas sobre o Crie Grátis chegam diretamente a ele pela página de <a href="/contato" className="font-semibold text-[#2563EB] hover:underline">contato</a>.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Como as ferramentas funcionam</h2>
          <p className="text-[#475569]">
            A maior parte das ferramentas do Crie Grátis roda inteira no seu navegador. Quando você comprime uma imagem, junta PDFs ou gera um documento, o arquivo é lido e processado no seu computador ou celular, e o resultado é baixado direto para o seu aparelho. Isso significa que fotos de documentos, contratos e currículos não precisam passar por um servidor nosso.
          </p>
          <p className="text-[#475569]">
            Por isso, as ferramentas também funcionam bem em conexões lentas depois que a página carrega, e você pode usar o mesmo resultado quantas vezes quiser. Algumas funções mais pesadas, como OCR e conversão de arquivos grandes, dependem do desempenho do seu aparelho e podem levar mais tempo em celulares antigos.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Compromisso com a qualidade</h2>
          <p className="text-[#475569]">
            Cada ferramenta tem uma página com explicação de uso, perguntas frequentes e avisos sobre o que ela faz e o que não faz. Quando um assunto envolve regras externas, como Correios, normas da ABNT ou contratos, deixamos claro que o resultado é um ponto de partida e que vale conferir as regras vigentes da instituição envolvida.
          </p>
          <p className="text-[#475569]">
            As ferramentas de documentos, como contratos, recibos e declarações, geram modelos simples e não substituem a orientação de um profissional. O conteúdo do blog explica o passo a passo de tarefas do dia a dia e é revisado quando recebemos correções.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Como o projeto é mantido</h2>
          <p className="text-[#475569]">
            O Crie Grátis é um projeto independente. Os custos de hospedagem e de desenvolvimento podem ser cobertos por apoio voluntário de quem usa as ferramentas e, quando houver, por anúncios discretos exibidos fora das áreas de uso das ferramentas. Nenhuma ferramenta exige pagamento nem cadastro.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F1F5F9]">
          <h2 className="text-xl font-bold text-[#0F172A]">Fale com a gente</h2>
          <p className="text-[#475569]">
            Encontrou um erro, tem uma ideia de ferramenta ou uma dúvida sobre privacidade? Visite a página de <a href="/contato" className="font-semibold text-[#2563EB] hover:underline">contato</a>, leia a <a href="/privacidade" className="font-semibold text-[#2563EB] hover:underline">Política de Privacidade</a> e os <a href="/termos" className="font-semibold text-[#2563EB] hover:underline">Termos de Uso</a>, ou acompanhe as próximas ferramentas no <a href="/roadmap" className="font-semibold text-[#2563EB] hover:underline">roadmap</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
