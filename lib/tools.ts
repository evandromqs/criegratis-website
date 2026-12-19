import { NEW_TOOLS } from "./new-tools";
import { TOOL_ARTICLES } from "./tool-articles";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolInfo {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: "imagens" | "calculadoras" | "texto" | "desenvolvedor" | "qr-code";
  keywords: string[];
  icon: string; // Lucide icon identifier
  href: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge?: string;
  usageSteps: string[];
  features: string[];
  faqs: FAQItem[];
  /** Guia editorial opcional exibido abaixo da ferramenta (seções com título e parágrafos). */
  article?: { heading: string; paragraphs: string[] }[];
  isPopular?: boolean;
}

export const TOOLS: ToolInfo[] = [
  {
    slug: "criar-qr-code",
    name: "Gerador de QR Code",
    shortDescription: "Crie QR Codes grátis para links, Wi-Fi, Pix, e-mail ou textos em alta resolução.",
    fullDescription: "Ferramenta gratuita para criar QR Code instantaneamente. Gere QR Codes estáticos para links, Wi-Fi, Pix (BR Code), e-mail, telefone e textos, personalize as cores e baixe em PNG ou SVG de alta definição sem cadastro.",
    category: "qr-code",
    keywords: ["criar qr code", "gerar qr code", "qr code gratis", "gerador de qr code", "qr code png", "qr code pix", "qr code wifi"],
    icon: "QrCode",
    href: "/criar-qr-code",
    metaTitle: "Criar QR Code Grátis — Link, Wi-Fi, Pix e SVG | CrieGrátis",
    metaDescription: "Crie QR Codes grátis para links, Wi-Fi, Pix e textos. Personalize cores, escolha a resolução e baixe em PNG ou SVG, sem instalar programas.",
    h1: "Criar QR Code Grátis",
    badge: "Popular",
    isPopular: true,
    usageSteps: [
      "Escolha o tipo de QR Code: link, texto, Wi-Fi, Pix, e-mail ou telefone.",
      "Preencha as informações e ajuste cores, resolução e correção de erro.",
      "O QR Code é gerado instantaneamente no seu navegador.",
      "Baixe em PNG ou SVG (vetor) para imprimir ou usar na web."
    ],
    features: [
      "Geração 100% instantânea no navegador",
      "QR Code de Wi-Fi e Pix (BR Code) compatível com os apps de banco",
      "Download em PNG de alta resolução e SVG vetorial",
      "Personalização de cores com aviso de contraste para leitura",
      "Garantia total de privacidade (dados não são salvos em servidor)"
    ],
    faqs: [
      {
        question: "O QR Code gerado possui data de validade?",
        answer: "Não! Os QR Codes estáticos gerados no CrieGrátis nunca expiram e continuam funcionando por tempo indeterminado."
      },
      {
        question: "Preciso pagar ou me cadastrar para baixar o QR Code?",
        answer: "Não. A ferramenta é 100% gratuita e livre de cadastro ou limites de download."
      },
      {
        question: "Meus dados ou links são armazenados em algum servidor?",
        answer: "Não. O QR Code é gerado inteiramente no seu próprio navegador utilizando tecnologia client-side."
      }
    ]
  },
  {
    slug: "gerar-senha",
    name: "Gerador de Senha Forte",
    shortDescription: "Gere senhas aleatórias e ultra seguras com tamanho e caracteres customizáveis.",
    fullDescription: "Crie senhas fortes e aleatórias para proteger suas contas. Personalize a quantidade de caracteres, símbolos, números e letras com indicador visual de segurança.",
    category: "desenvolvedor",
    keywords: ["gerar senha", "gerador de senha forte", "criar senha segura", "gerador de senhas aleatorias"],
    icon: "KeyRound",
    href: "/gerar-senha",
    metaTitle: "Gerador de Senha Forte e Segura | CrieGrátis",
    metaDescription: "Gere senhas fortes, aleatórias e seguras. Personalize tamanho, caracteres especiais e números com proteção 100% no navegador.",
    h1: "Gerador de Senha Forte e Segura",
    isPopular: true,
    usageSteps: [
      "Defina o tamanho desejado para a sua senha (de 4 a 64 caracteres).",
      "Marque as opções de caracteres: letras maiúsculas, minúsculas, números e símbolos.",
      "Veja o indicador visual de força da senha e clique no botão 'Copiar' para utilizá-la."
    ],
    features: [
      "Geração criptograficamente segura usando a API nativa do navegador",
      "Indicador em tempo real de força da senha (Fraca, Média, Forte, Muito Forte)",
      "Opção de regerar a senha com um único clique",
      "Nenhuma senha é armazenada ou transmitida pela internet"
    ],
    faqs: [
      {
        question: "Como esta ferramenta garante a segurança das minhas senhas?",
        answer: "Utilizamos a API 'crypto.getRandomValues' nativa dos navegadores modernos, garantindo aleatoriedade verdadeira. Suas senhas nunca saem da memória do seu dispositivo."
      },
      {
        question: "Qual o tamanho ideal para uma senha considerada forte?",
        answer: "Recomendamos senhas de no mínimo 12 a 16 caracteres contendo uma combinação de letras maiúsculas, minúsculas, números e símbolos especiais."
      }
    ]
  },
  {
    slug: "contador-de-palavras",
    name: "Contador de Palavras",
    shortDescription: "Conte palavras, caracteres e linhas do seu texto em tempo real.",
    fullDescription: "Ferramenta essencial para redatores, estudantes e profissionais. Conte palavras, caracteres com e sem espaços, linhas e estime o tempo de leitura do seu texto.",
    category: "texto",
    keywords: ["contador de palavras", "contar palavras", "quantas palavras tem o texto", "contador texto"],
    icon: "FileText",
    href: "/contador-de-palavras",
    metaTitle: "Contador de Palavras e Caracteres | CrieGrátis",
    metaDescription: "Conte palavras, caracteres totais, caracteres sem espaço e linhas do seu texto em tempo real. Grátis, rápido e preciso.",
    h1: "Contador de Palavras e Linhas",
    isPopular: true,
    usageSteps: [
      "Cole ou digite o texto na caixa de entrada principal.",
      "Acompanhe as métricas atualizadas instantaneamente em tempo real.",
      "Utilize os botões de copiar ou limpar para gerenciar o conteúdo."
    ],
    features: [
      "Contagem exata de palavras, caracteres totais e sem espaços",
      "Estimativa inteligente de tempo de leitura e tempo de fala",
      "Contagem de linhas e parágrafos",
      "Atualização instantânea enquanto você digita"
    ],
    faqs: [
      {
        question: "Existe limite de tamanho para a contagem do texto?",
        answer: "Não! Você pode colar artigos longos, TCCs ou livros inteiros que o contador processará instantaneamente no seu dispositivo."
      }
    ]
  },
  {
    slug: "contador-de-caracteres",
    name: "Contador de Caracteres",
    shortDescription: "Verifique o limite de caracteres para redes sociais (Twitter/X, Instagram, LinkedIn).",
    fullDescription: "Evite passar do limite em publicações do Twitter/X, Instagram, LinkedIn e títulos de SEO. Defina um limite personalizado com alerta visual intuitivo.",
    category: "texto",
    keywords: ["contador de caracteres", "limite de caracteres twitter", "caracteres instagram", "contar caracteres"],
    icon: "AlignLeft",
    href: "/contador-de-caracteres",
    metaTitle: "Contador de Caracteres com Limite Configurável | CrieGrátis",
    metaDescription: "Contador de caracteres ideal para redes sociais e SEO. Configure limites para Twitter/X, Instagram, Meta Ads e acompanhe em tempo real.",
    h1: "Contador de Caracteres",
    usageSteps: [
      "Digite ou cole o texto no campo de edição.",
      "Selecione um preset de rede social (ex: Twitter 280 caracteres) ou defina seu próprio limite.",
      "Observe a barra visual de progresso e o saldo de caracteres restantes."
    ],
    features: [
      "Presets para Twitter/X (280 chars), Instagram Bio (150 chars), SEO Title (60 chars) e Meta Description (160 chars)",
      "Barra visual de progresso com mudança de cor (Verde, Amarelo, Vermelho)",
      "Cópia rápida com um único clique"
    ],
    faqs: [
      {
        question: "Os espaços contam como caracteres?",
        answer: "Sim! Na contagem padrão de redes sociais os espaços são contabilizados. No entanto, nossa ferramenta exibe tanto a contagem com quanto sem espaços."
      }
    ]
  },
  {
    slug: "calculadora-de-porcentagem",
    name: "Calculadora de Porcentagem",
    shortDescription: "Calcule X% de um valor, diferença percentual, aumentos e descontos rapidamente.",
    fullDescription: "Resolva qualquer cálculo de porcentagem de forma simples. Calcule porcentagem de um número, porcentagem entre dois valores, acréscimos e descontos com resultado instantâneo.",
    category: "calculadoras",
    keywords: ["calculadora de porcentagem", "calcular porcentagem", "como calcular porcentagem", "desconto percentual", "porcentagem de um valor"],
    icon: "Percent",
    href: "/calculadora-de-porcentagem",
    metaTitle: "Calculadora de Porcentagem Fácil e Rápida | CrieGrátis",
    metaDescription: "Calcule porcentagem de um valor, aumento, desconto e variação percentual entre dois números, com resultado imediato e fórmulas explicadas.",
    h1: "Calculadora de Porcentagem",
    badge: "Essencial",
    isPopular: true,
    usageSteps: [
      "Escolha o tipo de cálculo percentual que deseja realizar.",
      "Informe os valores nos campos numéricos.",
      "O resultado exato e a fórmula explicativa aparecem na mesma hora."
    ],
    features: [
      "Quanto é X% de Y (Cálculo direto)",
      "O valor X representa qual porcentagem de Y? (Proporção)",
      "Aumento percentual de X para Y (+%)",
      "Desconto/redução percentual de X para Y (-%)"
    ],
    faqs: [
      {
        question: "Como funciona o cálculo de desconto percentual?",
        answer: "Informando o valor original e o valor final ou a taxa de desconto, nossa calculadora exibe quanto você economizou em reais e em porcentagem."
      }
    ]
  },
  {
    slug: "redimensionar-imagem",
    name: "Redimensionar Imagem",
    shortDescription: "Altere a largura e altura de fotos JPG, PNG e WebP mantendo a proporção.",
    fullDescription: "Redimensione imagens sem perder qualidade. Ajuste dimensões em pixels, escolha se quer travar a proporção e baixe a nova imagem em poucos segundos.",
    category: "imagens",
    keywords: ["redimensionar imagem", "mudar tamanho de foto", "redimensionar jpg", "alterar dimensoes imagem"],
    icon: "Scaling",
    href: "/redimensionar-imagem",
    metaTitle: "Redimensionar Imagem Grátis | CrieGrátis",
    metaDescription: "Redimensione fotos e imagens JPG, PNG e WebP. Ajuste largura e altura em pixels no seu navegador com total privacidade.",
    h1: "Redimensionar Imagem",
    isPopular: true,
    usageSteps: [
      "Faça o upload ou arraste sua imagem (JPG, PNG ou WebP) para a área de soltura.",
      "Insira as novas dimensões de largura ou altura em pixels.",
      "Marque a opção 'Manter proporção' se deseja evitar distorção.",
      "Clique em 'Redimensionar e Baixar'."
    ],
    features: [
      "Processamento 100% no navegador via Canvas HTML5",
      "Trava de proporção automática inteligente",
      "Suporte aos formatos populares: JPG, PNG, WebP",
      "Sem limitações de tamanho ou marcas d'água"
    ],
    faqs: [
      {
        question: "A imagem perde qualidade ao ser redimensionada?",
        answer: "Reduzir o tamanho da imagem mantém a nitidez perfeita. Ao aumentar além do tamanho original, a imagem pode apresentar suavização natural do navegador."
      }
    ]
  },
  {
    slug: "comprimir-imagem",
    name: "Comprimir Imagem",
    shortDescription: "Reduza o tamanho em KB/MB de fotos mantendo excelente qualidade visual.",
    fullDescription: "Otimize suas fotos para o site, blog ou e-mail. Diminua o peso dos arquivos de imagem diretamente no navegador sem enviar nenhum arquivo para servidores externos.",
    category: "imagens",
    keywords: ["comprimir imagem", "diminuir peso foto", "otimizar imagem", "compressor de imagem gratis"],
    icon: "Minimize2",
    href: "/comprimir-imagem",
    metaTitle: "Comprimir Imagem Grátis | CrieGrátis",
    metaDescription: "Comprima fotos e imagens JPG, PNG e WebP mantendo a qualidade. Reduza o peso dos seus arquivos rapidamente no navegador.",
    h1: "Comprimir Imagem Grátis",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Arraste ou selecione a imagem que deseja comprimir.",
      "Ajuste o slider de qualidade visual conforme sua preferência.",
      "Compare o tamanho original com o tamanho comprimido e o percentual de redução.",
      "Baixe o arquivo otimizado."
    ],
    features: [
      "Redução expressiva do tamanho do arquivo (até 80% menor)",
      "Comparador em tempo real de peso original vs peso comprimido",
      "Sem envio de fotos para servidores (privacidade máxima)",
      "Download instantâneo sem filas de espera"
    ],
    faqs: [
      {
        question: "Por que comprimir imagens no meu navegador é mais seguro?",
        answer: "Porque suas fotos pessoais ou profissionais nunca trafegam pela internet. Todo o processamento matemático de compressão ocorre no chip do seu próprio computador ou celular."
      }
    ]
  },
  {
    slug: "jpg-para-png",
    name: "Converter JPG para PNG",
    shortDescription: "Converta fotos JPG/JPEG em imagens PNG sem perda de qualidade.",
    fullDescription: "Transforme imagens no formato JPG/JPEG para PNG em um clique. Ideal para garantir compatibilidade com sistemas que exigem o formato PNG.",
    category: "imagens",
    keywords: ["jpg para png", "converter jpg em png", "transformar foto em png", "conversor jpg png"],
    icon: "Image",
    href: "/jpg-para-png",
    metaTitle: "Converter JPG para PNG Online Grátis (Sem Perder Qualidade)",
    metaDescription: "Converta JPG para PNG online grátis, sem instalar nada e sem marca d'água. Processamento instantâneo direto no navegador com 100% de privacidade.",
    h1: "Converter JPG para PNG Online Grátis",
    usageSteps: [
      "Selecione ou arraste o arquivo JPG/JPEG para o conversor.",
      "O preview da conversão é exibido na tela.",
      "Clique no botão 'Baixar PNG' para obter a imagem convertida."
    ],
    features: [
      "Conversão limpa e sem perda de nitidez",
      "Processamento ultra-rápido em milissegundos",
      "100% gratuito e ilimitado"
    ],
    faqs: [
      {
        question: "Qual a diferença entre JPG e PNG?",
        answer: "O formato JPG utiliza compressão com perdas leve e é ideal para fotografias. O PNG utiliza compressão sem perdas e suporta fundos transparentes."
      },
      {
        question: "Como converter JPG para PNG pelo celular?",
        answer: "Basta abrir esta página no navegador do seu celular (Android ou iPhone), tocar na área de envio, escolher a foto da galeria e baixar o arquivo PNG pronto."
      },
      {
        question: "Minhas fotos são enviadas para algum servidor?",
        answer: "Não. Toda a conversão acontece localmente no seu navegador, garantindo privacidade total e velocidade instantânea."
      }
    ]
  },
  {
    slug: "png-para-jpg",
    name: "Converter PNG para JPG",
    shortDescription: "Converta imagens PNG em JPG com fundo branco ou colorido personalizável.",
    fullDescription: "Converta arquivos PNG em JPG para diminuir o tamanho ou atender requisitos de envio. Inclui tratamento de transparência com fundo branco ou customizável.",
    category: "imagens",
    keywords: ["png para jpg", "converter png em jpg", "transformar png para jpg", "conversor de imagem"],
    icon: "FileImage",
    href: "/png-para-jpg",
    metaTitle: "Converter PNG para JPG Grátis | CrieGrátis",
    metaDescription: "Converta imagens PNG para JPG com controle de qualidade e preenchimento de fundo transparente. Rápido e gratuito.",
    h1: "Converter PNG para JPG",
    usageSteps: [
      "Faça o upload do seu arquivo PNG.",
      "Se a imagem tiver transparência, escolha a cor de fundo (padrão é branco).",
      "Ajuste a qualidade final se desejado e clique em 'Baixar JPG'."
    ],
    features: [
      "Tratamento automático e perfeito de transparência PNG",
      "Opção de escolher a cor de fundo para a área transparente",
      "Controle de qualidade do arquivo JPG final"
    ],
    faqs: [
      {
        question: "O que acontece com as partes transparentes do PNG?",
        answer: "Como o formato JPG não suporta transparência, a nossa ferramenta preenche a área transparente com uma cor de sua escolha (por padrão, cor branca pura)."
      }
    ]
  },
  {
    slug: "formatar-json",
    name: "Formatador e Validador JSON",
    shortDescription: "Formate, idente, minifique e valide códigos JSON com detecção de erros.",
    fullDescription: "Utilitário completo para desenvolvedores. Formate estruturas JSON bagunçadas com indentação limpa (2 ou 4 espaços), minifique para produção e encontre erros de sintaxe rapidamente.",
    category: "desenvolvedor",
    keywords: ["formatar json", "json formatter", "validar json", "json minifier", "identar json"],
    icon: "Code",
    href: "/formatar-json",
    metaTitle: "Formatador e Validador JSON | CrieGrátis",
    metaDescription: "Formate, valide e minifique seu código JSON. Detecte erros de sintaxe amigáveis com indicação exata de linha e posição.",
    h1: "Formatador e Validador JSON",
    badge: "Dev",
    isPopular: true,
    usageSteps: [
      "Cole o seu texto JSON bruto na caixa de edição da esquerda.",
      "Escolha entre 'Formatar (2 Espaços)', 'Formatar (4 Espaços)' ou 'Minificar'.",
      "Se houver erros de sintaxe, uma mensagem destacada indicará o ponto exato da falha.",
      "Copie o resultado limpo com um único clique."
    ],
    features: [
      "Validação estrita de sintaxe JSON com mensageria de erro amigável",
      "Opção de formatação legível (Beautify) ou minificação compacta (Minify)",
      "Botão de carregar exemplo de teste rápido e botão de limpar",
      "Funciona totalmente offline/client-side (privacidade para suas APIs e tokens)"
    ],
    faqs: [
      {
        question: "Meus dados de JSON ou tokens de API são enviados para algum servidor?",
        answer: "Jamais! Todo a análise de sintaxe e formatação é feita usando o motor JavaScript interno do seu próprio navegador."
      }
    ]
  },
  {
    slug: "imagem-para-pdf",
    name: "Converter Imagem para PDF",
    shortDescription: "Transforme fotos JPG, PNG e WebP em um arquivo PDF organizado e leve.",
    fullDescription: "Converta múltiplas imagens para PDF diretamente no navegador. Organize as páginas na ordem desejada, defina orientação (retrato/paisagem) e baixe seu documento PDF em segundos sem enviar arquivos para servidores.",
    category: "imagens",
    keywords: ["imagem para pdf", "jpg para pdf", "png para pdf", "converter foto em pdf", "juntar fotos em pdf"],
    icon: "FileText",
    href: "/imagem-para-pdf",
    metaTitle: "Converter Imagem para PDF Grátis | CrieGrátis",
    metaDescription: "Converta imagens JPG, PNG e WebP para PDF grátis no navegador. Junte várias fotos em um único arquivo PDF sem cadastro e com privacidade 100%.",
    h1: "Converter Imagem para PDF Grátis",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Arraste ou selecione uma ou mais imagens (JPG, PNG ou WebP).",
      "Reordene as fotos arrastando ou usando as setas para definir a sequência das páginas.",
      "Ajuste a orientação da página (Retrato ou Paisagem) e as margens desejadas.",
      "Clique em 'Gerar e Baixar PDF' para salvar seu arquivo imediatamente."
    ],
    features: [
      "Suporte a múltiplos arquivos simultâneos (JPG, PNG, WebP)",
      "Reordenação visual e intuitiva de páginas",
      "Opções de margem (Sem margem, Pequena, Grande) e orientação de página",
      "Processamento 100% no navegador (seus documentos são privados)"
    ],
    faqs: [
      {
        question: "Quantas imagens posso juntar em um único PDF?",
        answer: "Não há limite fixo imposto pela plataforma. Você pode adicionar dezenas de fotos e documentos de uma só vez."
      },
      {
        question: "Minhas fotos são enviadas para algum servidor?",
        answer: "Não. A conversão é feita inteiramente na memória RAM do seu próprio dispositivo via biblioteca client-side."
      }
    ]
  },
  {
    slug: "gerador-validador-cpf",
    name: "Gerador e Validador de CPF",
    shortDescription: "Gere CPFs válidos para testes e valide números com algoritmo oficial.",
    fullDescription: "Ferramenta essencial para desenvolvedores e testers. Gere números de CPF válidos com ou sem pontuação (individual ou em lote) e valide qualquer CPF através do cálculo dos dígitos verificadores (Módulo 11).",
    category: "desenvolvedor",
    keywords: ["gerador de cpf", "validar cpf", "validador de cpf", "gerar cpf valido", "cpf para testes"],
    icon: "CheckCircle",
    href: "/gerador-validador-cpf",
    metaTitle: "Gerador e Validador de CPF Grátis | CrieGrátis",
    metaDescription: "Gere CPFs válidos para testes de software e valide dígitos de CPF com cálculo oficial. Rápido, seguro e sem armazenar dados.",
    h1: "Gerador e Validador de CPF",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Para Gerar: escolha a quantidade de CPFs, opção de máscara (pontuação) e clique em 'Gerar CPF'.",
      "Para Validar: digite ou cole um CPF no campo de validação e veja o resultado em tempo real.",
      "Copie os números gerados individualmente ou em lote com 1 clique."
    ],
    features: [
      "Geração individual e em lote (até 50 CPFs de uma vez)",
      "Opção com máscara (000.000.000-00) ou apenas números",
      "Identificação do estado/região fiscal brasileira de emissão",
      "Algoritmo oficial de Módulo 11 da Receita Federal"
    ],
    faqs: [
      {
        question: "Os CPFs gerados são de pessoas reais?",
        answer: "Não. Os números são gerados de forma puramente algorítmica seguindo as regras matemáticas de dígitos verificadores, destinados exclusivamente para testes de software e homologação de sistemas."
      }
    ]
  },
  {
    slug: "gerador-link-whatsapp",
    name: "Gerador de Link de WhatsApp",
    shortDescription: "Crie links wa.me personalizados com mensagem e QR Code instantâneo.",
    fullDescription: "Crie links diretos para conversas no WhatsApp com número e mensagem pré-formatada. Copie o link curto wa.me ou baixe o QR Code exclusivo para usar em redes sociais, cartões e banners.",
    category: "qr-code",
    keywords: ["link whatsapp", "gerador link whatsapp", "criar link zap", "link wa me", "qr code whatsapp"],
    icon: "MessageSquare",
    href: "/gerador-link-whatsapp",
    metaTitle: "Gerador de Link de WhatsApp Grátis | CrieGrátis",
    metaDescription: "Crie link direto para WhatsApp com mensagem personalizada e QR Code para download. Ideal para negócios, Instagram e marketing.",
    h1: "Gerador de Link de WhatsApp",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Informe o número de telefone com DDD (ex: 11 99999-9999).",
      "Escreva a mensagem inicial que você deseja que o cliente envie.",
      "Visualize a prévia da mensagem no balão estilizado.",
      "Clique em 'Copiar Link', 'Testar Link' ou 'Baixar QR Code'."
    ],
    features: [
      "Formatação automática de DDI (+55 Brasil) e DDD",
      "Preview visual em tempo real no estilo balão de mensagem do WhatsApp",
      "Geração instantânea de QR Code PNG em alta resolução",
      "Compatível com WhatsApp Web e aplicativo mobile"
    ],
    faqs: [
      {
        question: "O link gerado tem prazo de validade?",
        answer: "Não! Os links wa.me utilizam o protocolo oficial do WhatsApp e nunca expiram."
      }
    ]
  },
  {
    slug: "converter-maiusculas-minusculas",
    name: "Conversor Maiúsculas e Minúsculas",
    shortDescription: "Transforme textos em MAIÚSCULAS, minúsculas, camelCase, snake_case e mais.",
    fullDescription: "Transforme qualquer texto instantaneamente. Converta entre MAIÚSCULAS, minúsculas, Primeira Letra Maiúscula (Title Case), Início de Frases, camelCase, snake_case, kebab-case e PascalCase com 1 clique.",
    category: "texto",
    keywords: ["converter maiusculas", "converter minusculas", "texto maiusculo", "title case", "camelcase"],
    icon: "Type",
    href: "/converter-maiusculas-minusculas",
    metaTitle: "Conversor Maiúsculas e Minúsculas Online | CrieGrátis",
    metaDescription: "Altere o formato de letras do seu texto online. Converta para maiúsculas, minúsculas, camelCase, snake_case e primeira letra em maiúscula.",
    h1: "Conversor de Maiúsculas e Minúsculas",
    badge: "Novo",
    usageSteps: [
      "Cole ou digite o texto na caixa de entrada.",
      "Clique no botão do estilo desejado (ex: MAIÚSCULAS, minúsculas, Title Case, camelCase).",
      "O texto é convertido instantaneamente na caixa de resultado.",
      "Clique em 'Copiar' para colar onde precisar."
    ],
    features: [
      "Mais de 9 modos de formatação de caixa de texto",
      "Suporte completo a caracteres acentuados da língua portuguesa",
      "Estatísticas em tempo real (palavras e caracteres)",
      "Botão de troca rápida e cópia em 1 clique"
    ],
    faqs: [
      {
        question: "A ferramenta suporta textos longos?",
        answer: "Sim! Não há limite de caracteres para conversão, e todo o processamento ocorre instantaneamente no seu navegador."
      }
    ]
  },
  {
    slug: "juntar-pdf",
    name: "Juntar PDF (Merge PDF)",
    shortDescription: "Combine múltiplos arquivos PDF em um único documento no navegador.",
    fullDescription: "Junte vários arquivos PDF em um único documento com facilidade. Arraste e solte seus PDFs, ordene as páginas como preferir e baixe o arquivo unificado com segurança e privacidade 100% client-side.",
    category: "desenvolvedor",
    keywords: ["juntar pdf", "mesclar pdf", "merge pdf", "combinar pdf", "unir pdf gratis"],
    icon: "Files",
    href: "/juntar-pdf",
    metaTitle: "Juntar PDF Online Grátis — Mesclar Arquivos PDF | CrieGrátis",
    metaDescription: "Junte múltiplos arquivos PDF em um só documento online e grátis. Rápido, seguro e processado 100% no seu navegador.",
    h1: "Juntar PDF Online Grátis",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Selecione ou arraste dois ou mais arquivos PDF para a área de envio.",
      "Ordene os arquivos na sequência desejada usando os botões de subir/descer.",
      "Clique no botão 'Juntar e Baixar PDF'.",
      "O novo arquivo combinado será gerado e baixado instantaneamente."
    ],
    features: [
      "Combinação de múltiplos arquivos PDF de qualquer tamanho",
      "Reordenação fácil da sequência dos documentos",
      "Mantém resolução, qualidade e hiperlinks originais",
      "Zero envio de dados para a nuvem (privacidade total)"
    ],
    faqs: [
      {
        question: "Existe limite no número de arquivos PDF que posso juntar?",
        answer: "Não há limites artificiais de quantidade de arquivos ou de tamanho, dependendo apenas da memória do seu navegador."
      }
    ]
  },
  {
    slug: "calculadora-juros-compostos",
    name: "Calculadora de Juros Compostos",
    shortDescription: "Simule rendimentos financeiros com aportes mensais e gráficos visuais.",
    fullDescription: "Calcule a evolução dos seus investimentos com juros compostos. Insira valor inicial, aportes mensais, taxa de juros e prazo para visualizar o total acumulado, total investido e gráficos interativos de rendimento.",
    category: "calculadoras",
    keywords: ["calculadora juros compostos", "juros compostos", "simulador de investimento", "calcular rendimento"],
    icon: "TrendingUp",
    href: "/calculadora-juros-compostos",
    metaTitle: "Calculadora de Juros Compostos Online | CrieGrátis",
    metaDescription: "Calcule o rendimento de investimentos com juros compostos e aportes mensais. Veja tabela detalhada e gráfico visual de evolução patrimonial.",
    h1: "Calculadora de Juros Compostos",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Informe o valor inicial do investimento (R$).",
      "Digite o valor do aporte mensal recorrente (opcional).",
      "Defina a taxa de juros (% ao mês ou % ao ano).",
      "Escolha o período em meses ou anos e veja os resultados calculados automaticamente."
    ],
    features: [
      "Simulação de juros mensais ou anuais com conversão automática",
      "Detalhamento claro entre valor investido do próprio bolso e juros acumulados",
      "Gráfico visual interativo de crescimento ano a ano",
      "Tabela completa de evolução mês a mês para download ou consulta"
    ],
    faqs: [
      {
        question: "Qual a diferença entre juros simples e juros compostos?",
        answer: "Nos juros compostos, os rendimentos de cada período são somados ao capital principal para render mais no período seguinte ('juros sobre juros'), multiplicando o patrimônio a longo prazo."
      }
    ]
  },
  {
    slug: "webp-para-png-jpg",
    name: "Converter WebP para PNG / JPG",
    shortDescription: "Converta imagens WebP para formatos compatíveis JPG ou PNG em 1 clique.",
    fullDescription: "Transforme imagens no formato WebP baixadas da internet para JPG ou PNG compatíveis com qualquer programa de edição ou visualizador. Rápido, nítido e direto no navegador.",
    category: "imagens",
    keywords: ["webp para png", "webp para jpg", "converter webp", "transformar webp em foto"],
    icon: "Image",
    href: "/webp-para-png-jpg",
    metaTitle: "Converter WebP para PNG e JPG Grátis | CrieGrátis",
    metaDescription: "Converta arquivos de imagem WebP para PNG ou JPG online e grátis. Conversão de alta qualidade no navegador sem cadastro.",
    h1: "Converter WebP para PNG e JPG",
    badge: "Novo",
    usageSteps: [
      "Arraste ou selecione os arquivos de imagem .webp do seu computador ou celular.",
      "Escolha o formato de saída desejado: PNG (ideal para transparência) ou JPG.",
      "Se escolher JPG, ajuste a barra de qualidade visual conforme preferir.",
      "Baixe suas imagens convertidas individualmente ou em lote."
    ],
    features: [
      "Conversão super rápida e direta no Canvas HTML5",
      "Preservação de fundo transparente na conversão para PNG",
      "Ajuste de qualidade e compressão para saída em JPG",
      "Suporte a múltiplos arquivos simultâneos"
    ],
    faqs: [
      {
        question: "Por que converter WebP para JPG ou PNG?",
        answer: "Embora o WebP seja muito leve na web, muitos editores clássicos, plataformas de envio de documentos e redes sociais ainda exigem o formato PNG ou JPG tradicional."
      }
    ]
  },
  {
    slug: "cortar-imagem",
    name: "Cortar Imagem (Crop Tool)",
    shortDescription: "Recorte fotos em proporções livres ou presets para Stories e redes sociais.",
    fullDescription: "Ferramenta visual e intuitiva para cortar imagens online. Escolha proporções livres ou presets consagrados (1:1 Quadrado, 9:16 Stories/Reels, 16:9 Vídeo, 4:5 Feed) e exporte sem perder qualidade.",
    category: "imagens",
    keywords: ["cortar imagem", "recortar foto", "crop image", "cortar foto para instagram", "cortar quadrado 1:1"],
    icon: "Crop",
    href: "/cortar-imagem",
    metaTitle: "Cortar Imagem Online Grátis — Recorte de Fotos | CrieGrátis",
    metaDescription: "Recorte fotos e imagens online com facilidade. Proporções para Instagram, Stories, TikTok e formatos personalizados no navegador.",
    h1: "Cortar Imagem Online Grátis",
    badge: "Novo",
    usageSteps: [
      "Envie a imagem que deseja recortar.",
      "Selecione uma proporção pré-definida (1:1, 9:16, 16:9, etc.) ou escolha formato livre.",
      "Arraste e redimensione a área de seleção sobre a imagem.",
      "Clique em 'Recortar e Baixar' para salvar a imagem final."
    ],
    features: [
      "Presets prontos para Instagram Feed, Stories, Reels, TikTok e YouTube",
      "Ajuste interativo de corte com pré-visualização em tempo real",
      "Exportação em alta resolução sem marcas d'água",
      "Processamento 100% client-side (suas fotos não saem do dispositivo)"
    ],
    faqs: [
      {
        question: "Qual o tamanho recomendado para postar no Feed do Instagram?",
        answer: "Para o feed quadrado use a proporção 1:1 (1080x1080px); para o feed vertical use 4:5 (1080x1350px); e para Stories/Reels use 9:16 (1080x1920px)."
      }
    ]
  },
  {
    slug: "calculadora-regra-de-tres",
    name: "Calculadora de Regra de Três",
    shortDescription: "Calcule proporções diretas e inversas com explicação passo a passo.",
    fullDescription: "Resolva qualquer problema de regra de três simples em segundos. Calcule proporções diretas ou inversamente proporcionais e veja a demonstração detalhada da equação passo a passo.",
    category: "calculadoras",
    keywords: ["regra de tres", "calculadora regra de tres", "regra de tres simples", "calcular proporcao"],
    icon: "Percent",
    href: "/calculadora-regra-de-tres",
    metaTitle: "Calculadora de Regra de Três Simples Online | CrieGrátis",
    metaDescription: "Calcule regra de três simples direta e inversa online. Veja a fórmula e resolução passo a passo de forma didática e instantânea.",
    h1: "Calculadora de Regra de Três Simples",
    badge: "Novo",
    usageSteps: [
      "Escolha entre 'Diretamente Proporcional' ou 'Inversamente Proporcional'.",
      "Preencha os três valores conhecidos (A, B e C).",
      "O valor da incógnita X é calculado automaticamente enquanto você digita.",
      "Acompanhe a explicação passo a passo e copie o resultado com 1 clique."
    ],
    features: [
      "Modo Direto (se um sobe, o outro sobe) e Inverso (se um sobe, o outro desce)",
      "Cálculo instantâneo em tempo real",
      "Demonstração didática de cada etapa da fórmula matemática",
      "Exemplos práticos de uso do cotidiano carregáveis com 1 clique"
    ],
    faqs: [
      {
        question: "Quando usar regra de três inversa?",
        answer: "Use quando o aumento de uma grandeza provoca a redução da outra. Exemplo: se 2 pedreiros levam 6 dias para construir um muro, 4 pedreiros levarão menos tempo (3 dias)."
      }
    ]
  },
  {
    slug: "gerar-uuid",
    name: "Gerador de UUID / GUID (v4)",
    shortDescription: "Gere identificadores únicos universais aleatórios criptografados em lote.",
    fullDescription: "Gere UUIDs (Universally Unique Identifiers) versão 4 em lote ou individualmente com base na API Web Crypto nativa do navegador. Configure maiúsculas, minúsculas, chaves e separadores com facilidade.",
    category: "desenvolvedor",
    keywords: ["gerar uuid", "uuid v4 generator", "guid generator", "gerador de guid", "identificador unico"],
    icon: "Key",
    href: "/gerar-uuid",
    metaTitle: "Gerador de UUID / GUID v4 Online | CrieGrátis",
    metaDescription: "Gere UUIDs versão 4 criptograficamente seguros em lote ou individualmente. Personalize maiúsculas, chaves e copie com 1 clique.",
    h1: "Gerador de UUID / GUID v4",
    badge: "Novo",
    usageSteps: [
      "Escolha a quantidade de UUIDs desejada (de 1 a 100).",
      "Selecione as opções: letras maiúsculas/minúsculas, com ou sem hifens, e envolver em chaves.",
      "Clique em 'Gerar Novos UUIDs'.",
      "Copie a lista inteira ou copie os itens individualmente."
    ],
    features: [
      "Geração criptograficamente segura via crypto.randomUUID",
      "Geração em lote de até 100 identificadores por clique",
      "Opções flexíveis de formatação (hifens, chaves {...}, maiúsculas)",
      "Funciona totalmente offline no navegador"
    ],
    faqs: [
      {
        question: "O que é um UUID v4 e qual a chance de colisão?",
        answer: "Um UUID v4 é um identificador de 128 bits gerado aleatoriamente. A probabilidade de gerar dois UUIDs iguais é astronomicamente baixa (praticamente impossível na prática)."
      }
    ]
  },
  {
    slug: "base64-codificador-decodificador",
    name: "Base64 Codificador e Decodificador",
    shortDescription: "Codifique e decodifique textos em Base64 com suporte total a UTF-8.",
    fullDescription: "Codifique textos simples para o formato Base64 ou decodifique sequências Base64 de volta para texto legível. Suporte avançado a caracteres especiais, acentuação em português e emojis com total privacidade.",
    category: "desenvolvedor",
    keywords: ["base64 decode", "base64 encode", "codificar base64", "decodificar base64", "base64 utf8"],
    icon: "Binary",
    href: "/base64-codificador-decodificador",
    metaTitle: "Base64 Encoder e Decoder de Texto Online | CrieGrátis",
    metaDescription: "Codifique e decodifique textos em Base64 online. Suporte completo a acentuação UTF-8 e caracteres especiais com 100% de privacidade.",
    h1: "Base64 Codificador e Decodificador de Texto",
    badge: "Novo",
    usageSteps: [
      "Escolha a aba 'Codificar (Texto → Base64)' ou 'Decodificar (Base64 → Texto)'.",
      "Digite ou cole o conteúdo no campo de entrada.",
      "O resultado correspondente é gerado instantaneamente no campo de saída.",
      "Clique no botão 'Copiar Resultado' para utilizar."
    ],
    features: [
      "Codificação e decodificação bidirecional instantânea",
      "Suporte completo a UTF-8 (acentos, cedilha, símbolos e emojis)",
      "Detecção e tratamento de erros de decodificação com alertas claros",
      "100% client-side (seus dados nunca são enviados a servidores)"
    ],
    faqs: [
      {
        question: "Para que serve a codificação Base64?",
        answer: "O Base64 é utilizado para transmitir dados binários ou caracteres especiais em meios que suportam apenas texto ASCII seguro (como cabeçalhos HTTP, e-mails e APIs)."
      }
    ]
  },
  {
    slug: "svg-para-png",
    name: "Converter SVG para PNG",
    shortDescription: "Converta arquivos vetoriais SVG para PNG em alta definição com fundo transparente ou sólido.",
    fullDescription: "Ferramenta gratuita para converter arquivos vetoriais SVG para imagens PNG com fundo transparente ou cores sólidas. Escolha a escala de exportação (até 8x) para obter gráficos e logos super nítidos sem perda de qualidade.",
    category: "imagens",
    keywords: ["converter svg para png", "svg para png", "svg to png", "transformar svg em png", "vetor para imagem"],
    icon: "FileCode",
    href: "/svg-para-png",
    metaTitle: "Converter SVG para PNG Grátis em Alta Resolução | CrieGrátis",
    metaDescription: "Converta arquivos vetoriais SVG para PNG grátis. Escolha escalas até 8x para logos e ícones de altíssima definição com fundo transparente.",
    h1: "Converter SVG para PNG em Alta Definição",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Selecione ou arraste seu arquivo .SVG para a área de upload.",
      "Defina a resolução/escala desejada (1x, 2x Ideal, 4x ou 8x Ultra HD).",
      "Escolha o fundo: transparente, branco ou preto.",
      "Clique no botão 'Baixar Imagem em PNG' para salvar seu arquivo renderizado."
    ],
    features: [
      "Renderização vetorial com antialiasing de alta qualidade",
      "Multiplicador de resolução até 8x para impressão ou telas 4K",
      "Suporte a fundo transparente nativo com canal alfa",
      "Processamento 100% privado na memória do seu navegador"
    ],
    faqs: [
      {
        question: "Por que converter SVG para PNG?",
        answer: "Embora o SVG seja perfeito para a web, muitos editores de imagem, redes sociais e ferramentas de apresentação aceitam apenas formatos rasterizados como PNG."
      },
      {
        question: "A qualidade da imagem diminui ao converter?",
        answer: "Não! Por ser um vetor, você pode escolher escalas maiores (como 2x ou 4x) para exportar uma imagem PNG nítida em altíssima resolução."
      }
    ]
  },
  {
    slug: "converter-para-webp",
    name: "Converter para WebP",
    shortDescription: "Converta imagens PNG ou JPG para WebP e reduza o peso do seu site mantendo a qualidade.",
    fullDescription: "Otimize suas imagens convertendo para o formato moderno WebP. Reduza o peso dos arquivos em até 80% mantendo alta fidelidade visual, ideal para acelerar o carregamento de sites e blogs.",
    category: "imagens",
    keywords: ["converter para webp", "imagem para webp", "jpg para webp", "png para webp", "otimizar webp"],
    icon: "Sparkles",
    href: "/converter-para-webp",
    metaTitle: "Converter para WebP Online e Grátis | CrieGrátis",
    metaDescription: "Converta PNG e JPG para WebP grátis. Reduza o tamanho de imagens em até 80% sem perder qualidade no navegador.",
    h1: "Converter Imagens para WebP",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Selecione uma imagem nos formatos PNG, JPG, JPEG ou BMP.",
      "Ajuste a porcentagem de qualidade no controle deslizante (recomendado: 85%).",
      "Acompanhe a economia de espaço e o comparador de tamanho em tempo real.",
      "Baixe a imagem otimizada em formato WebP imediatamente."
    ],
    features: [
      "Economia expressiva de até 80% no tamanho dos arquivos",
      "Slider de ajuste fino de compressão com preview ao vivo",
      "Compatível com todos os navegadores modernos e motores de busca",
      "Conversão rápida e 100% offline via HTML5 Canvas"
    ],
    faqs: [
      {
        question: "Quais as vantagens de usar WebP em vez de PNG ou JPG?",
        answer: "O formato WebP foi criado pelo Google para oferecer arquivos significativamente menores com a mesma qualidade perceptível, tornando sites muito mais rápidos e bem ranqueados no SEO."
      },
      {
        question: "O formato WebP suporta transparência?",
        answer: "Sim! O WebP suporta transparência alfa (como o PNG) com um tamanho de arquivo muito menor."
      }
    ]
  },
  {
    slug: "imagem-para-base64",
    name: "Imagem para Base64",
    shortDescription: "Converta qualquer imagem para código Base64 Data URI, tag <img> ou CSS background.",
    fullDescription: "Ferramenta para converter imagens (PNG, JPG, SVG, WebP) em sequências de texto Base64. Obtenha o Data URI completo, tags HTML <img> ou regras CSS prontas para colar diretamente no seu código sem requisições HTTP adicionais.",
    category: "imagens",
    keywords: ["imagem para base64", "converter imagem base64", "image to base64", "data uri imagem", "base64 img"],
    icon: "Binary",
    href: "/imagem-para-base64",
    metaTitle: "Converter Imagem para Base64 Online e Grátis | CrieGrátis",
    metaDescription: "Converta imagens para Base64 e Data URI grátis. Gere tags HTML e CSS prontas para desenvolvedores sem enviar nada para servidores.",
    h1: "Converter Imagem para Base64",
    badge: "Novo",
    usageSteps: [
      "Arraste ou escolha qualquer arquivo de imagem no seu computador.",
      "Veja o preview e as dimensões da imagem instantaneamente.",
      "Escolha a aba desejada: Data URI, Tag <img> HTML, CSS Background ou Base64 Puro.",
      "Clique em 'Copiar' para transferir o código ou baixe em arquivo .TXT."
    ],
    features: [
      "Gera Data URI, tag <img> HTML e CSS background-image prontos",
      "Calcula o tamanho exato da string Base64",
      "Botão de cópia rápida com 1 clique e opção de download em .txt",
      "Zero envio de arquivos para a nuvem (máxima segurança e privacidade)"
    ],
    faqs: [
      {
        question: "Quando vale a pena embutir imagens em Base64?",
        answer: "O Base64 é recomendado para ícones pequenos e imagens decorativas leves, pois elimina requisições HTTP extras e evita que a imagem 'pisque' ao carregar."
      },
      {
        question: "Existe limite de tamanho para converter em Base64?",
        answer: "Não há limite no CrieGrátis porque o processamento ocorre no seu computador, mas é uma boa prática evitar imagens muito grandes para não sobrecarregar o CSS ou HTML."
      }
    ]
  },
  {
    slug: "remover-fundo-branco",
    name: "Remover Fundo Branco",
    shortDescription: "Torne o fundo branco ou sólido de logos, assinaturas e fotos 100% transparente.",
    fullDescription: "Remova fundos brancos e claros de logotipos, ícones, desenhos e assinaturas digitalizadas. Ajuste a tolerância de sensibilidade em tempo real para obter bordas perfeitas e salve o resultado em PNG com transparência total.",
    category: "imagens",
    keywords: ["remover fundo branco", "tirar fundo branco imagem", "remover fundo png", "fundo transparente logo", "assinatura sem fundo"],
    icon: "Eraser",
    href: "/remover-fundo-branco",
    metaTitle: "Remover Fundo Branco de Imagem Grátis | CrieGrátis",
    metaDescription: "Tire o fundo branco de logotipos, assinaturas e desenhos grátis. Salve em PNG transparente com controle de tolerância 100% no navegador.",
    h1: "Remover Fundo Branco de Imagem",
    badge: "Novo",
    usageSteps: [
      "Carregue a imagem (PNG, JPG, WebP) com fundo branco ou claro.",
      "Ajuste a régua de tolerância para regular a precisão das bordas.",
      "Veja o resultado em tempo real sobre a grade xadrez de transparência.",
      "Clique em 'Baixar Imagem sem Fundo' para salvar em PNG transparente."
    ],
    features: [
      "Remoção rápida de fundos brancos com suavização inteligente de bordas",
      "Slider de sensibilidade para evitar apagar detalhes finos",
      "Grade de preview com transparência alfa autêntica",
      "Ideal para assinaturas de contratos, carimbos, logos e ilustrações"
    ],
    faqs: [
      {
        question: "Esta ferramenta funciona bem para assinaturas escaneadas?",
        answer: "Sim! É uma das melhores aplicações: você faz o upload da foto do papel com a assinatura, ajusta a tolerância e obtém um arquivo PNG transparente pronto para assinar PDFs."
      },
      {
        question: "Minha foto pessoal ou assinatura é enviada para algum servidor?",
        answer: "Não! A remoção do fundo é feita pixel a pixel diretamente no processador da sua máquina via HTML5 Canvas."
      }
    ]
  },
  {
    slug: "conta-gotas-imagem",
    name: "Conta-gotas de Imagem (Color Picker)",
    shortDescription: "Identifique e copie cores exatas de qualquer foto em HEX, RGB e HSL com 1 clique.",
    fullDescription: "Extraia paletas de cores e códigos cromáticos de qualquer foto, arte ou print. Basta passar o mouse ou tocar na imagem para inspecionar pixels com zoom e copiar instantaneamente os códigos HEX, RGB e HSL.",
    category: "imagens",
    keywords: ["conta gotas imagem", "color picker imagem", "pegar cor de imagem", "extrair cor foto", "hex da imagem"],
    icon: "Pipette",
    href: "/conta-gotas-imagem",
    metaTitle: "Conta-gotas de Imagem — Extrair Cores HEX e RGB | CrieGrátis",
    metaDescription: "Identifique e copie cores de imagens grátis em HEX, RGB e HSL. Conta-gotas com lupa interativa e histórico de paleta no navegador.",
    h1: "Conta-gotas de Imagem (Color Picker)",
    badge: "Novo",
    usageSteps: [
      "Faça upload da foto, print de tela ou ilustração.",
      "Mova o cursor do mouse sobre a área da imagem cuja cor você quer descobrir.",
      "Clique para fixar a cor na paleta de histórico recente.",
      "Clique no botão de cópia ao lado dos códigos HEX, RGB ou HSL."
    ],
    features: [
      "Leitura precisa de pixels em tempo real sob o cursor",
      "Códigos prontos nos formatos HEX (#FFFFFF), RGB e HSL",
      "Histórico com as últimas 10 cores capturadas para fácil comparação",
      "Não requer instalação de extensões de navegador ou softwares pesados"
    ],
    faqs: [
      {
        question: "O conta-gotas funciona com imagens de qualquer resolução?",
        answer: "Sim! Ele lê as coordenadas exatas da imagem original, garantindo que você capture a cor autêntica do pixel mesmo em fotos de alta resolução."
      },
      {
        question: "Como copio a cor para o Photoshop ou Figma?",
        answer: "Basta clicar no ícone de cópia ao lado do código HEX (ex: #2563EB) e colar diretamente no seletor de cores do seu software favorito."
      }
    ]
  },
  {
    slug: "espelhar-imagem",
    name: "Espelhar Imagem (Flip)",
    shortDescription: "Espelhe imagens horizontalmente ou verticalmente em segundos sem perder qualidade.",
    fullDescription: "Inverta e espelhe fotos na horizontal (efeito espelho) ou vertical (de cabeça para baixo). Perfeito para corrigir fotos tiradas com a câmera frontal do celular, preparar artes para estamparia e sublimação ou composições criativas.",
    category: "imagens",
    keywords: ["espelhar imagem", "inverter foto", "flip image", "espelhar foto horizontal", "efeito espelho foto"],
    icon: "FlipHorizontal",
    href: "/espelhar-imagem",
    metaTitle: "Espelhar Imagem Online — Inverter Horizontal e Vertical | CrieGrátis",
    metaDescription: "Espelhe fotos na horizontal e vertical grátis. Corrija fotos de câmera frontal ou prepare artes de sublimação sem perder qualidade.",
    h1: "Espelhar Imagem (Flip Horizontal e Vertical)",
    badge: "Novo",
    usageSteps: [
      "Envie a foto ou arte que você deseja inverter.",
      "Clique em 'Espelhar Horizontal' (efeito espelho) e/ou 'Espelhar Vertical' (de ponta-cabeça).",
      "Confira a transformação no preview em tempo real.",
      "Clique em 'Baixar Imagem Espelhada' para salvar no seu computador."
    ],
    features: [
      "Espelhamento horizontal e vertical independente ou combinado",
      "Preservação integral da resolução e nitidez original da foto",
      "Botão de restauração rápida para comparar com o arquivo original",
      "Processamento instantâneo e seguro sem upload externo"
    ],
    faqs: [
      {
        question: "Por que as fotos da câmera frontal saem invertidas?",
        answer: "Muitos smartphones salvam a foto frontal como se alguém estivesse olhando para você, e não como você se enxerga no espelho. A ferramenta de espelhamento horizontal corrige isso em 1 segundo."
      },
      {
        question: "Essa ferramenta serve para preparar artes para sublimação e estampas?",
        answer: "Sim! Na sublimação em camisetas e canecas, a arte precisa ser espelhada antes da impressão para que textos e logos apareçam corretamente no produto final."
      }
    ]
  },
  {
    slug: "remover-linhas-duplicadas",
    name: "Remover Linhas Duplicadas",
    shortDescription: "Elimine repetições de listas, e-mails ou cadastros com filtros inteligentes e ordenação.",
    fullDescription: "Ferramenta rápida para remover linhas duplicadas e limpar listas de e-mails, cadastros, códigos ou dados exportados de planilhas. Configure diferenciação de maiúsculas/minúsculas, remoção de espaços em branco e ordenação de A-Z.",
    category: "texto",
    keywords: ["remover linhas duplicadas", "deduplicar lista", "tirar linhas repetidas", "limpar lista de emails", "remover duplicadas excel"],
    icon: "ListFilter",
    href: "/remover-linhas-duplicadas",
    metaTitle: "Remover Linhas Duplicadas Online e Grátis | CrieGrátis",
    metaDescription: "Remova linhas duplicadas de listas e textos grátis. Deduplicação inteligente com filtros de maiúsculas, espaços e ordenação no navegador.",
    h1: "Remover Linhas Duplicadas de Texto",
    badge: "Novo",
    usageSteps: [
      "Cole sua lista de itens ou linhas no campo da esquerda.",
      "Ative opções opcionais: ignorar espaços, diferenciar maiúsculas ou ordenar de A-Z.",
      "Acompanhe o total de linhas únicas e duplicadas removidas em tempo real.",
      "Clique em 'Copiar Linhas Únicas' ou faça o download em arquivo .TXT."
    ],
    features: [
      "Processamento instantâneo para milhares de linhas",
      "Filtros de sensibilidade a maiúsculas e corte de espaços nas pontas",
      "Contador comparativo de linhas originais vs. linhas únicas",
      "Garantia de privacidade total: dados processados na memória local"
    ],
    faqs: [
      {
        question: "Como a ferramenta lida com espaços extras?",
        answer: "Com a opção 'Ignorar Espaços' ativada, linhas como ' email@teste.com ' e 'email@teste.com' são identificadas como a mesma linha, garantindo uma lista perfeitamente limpa."
      },
      {
        question: "Existe limite no número de linhas?",
        answer: "Não! Como o algoritmo roda localmente no seu computador, ele é capaz de processar dezenas de milhares de linhas instantaneamente sem travar."
      }
    ]
  },
  {
    slug: "comparar-textos",
    name: "Comparador de Textos (Diff Checker)",
    shortDescription: "Compare duas versões de um texto e veja as adições, remoções e alterações lado a lado.",
    fullDescription: "Encontre rapidamente as diferenças entre dois textos, contratos, redações ou trechos de código. O comparador visual destaca linhas adicionadas em verde e linhas removidas em vermelho com contadores de alterações.",
    category: "texto",
    keywords: ["comparar textos", "diff checker online", "comparador de texto", "diferenca entre textos", "ver mudancas texto"],
    icon: "GitCompare",
    href: "/comparar-textos",
    metaTitle: "Comparador de Textos Online — Diff Checker Grátis | CrieGrátis",
    metaDescription: "Compare dois textos e veja diferenças lado a lado grátis. Destaque colorido para linhas adicionadas e removidas sem enviar dados para a internet.",
    h1: "Comparador de Textos (Diff Checker)",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Cole o texto original no campo 'Texto Original (Antes)'.",
      "Cole a versão revisada no campo 'Texto Modificado (Depois)'.",
      "Veja instantaneamente o relatório colorido de adições e remoções.",
      "Identifique alterações pontuais em contratos, códigos ou minutas."
    ],
    features: [
      "Algoritmo de diff em tempo real com destaque visual claro",
      "Numeração de linhas sincronizada entre os dois documentos",
      "Contadores de linhas adicionadas e removidas",
      "100% privado: seus contratos e documentos confidenciais nunca saem da sua máquina"
    ],
    faqs: [
      {
        question: "É seguro comparar contratos ou documentos confidenciais nesta ferramenta?",
        answer: "Sim, 100% seguro. O algoritmo de comparação é executado puramente em JavaScript no seu navegador. Nenhum caractere é enviado ou armazenado em servidores externos."
      },
      {
        question: "O comparador funciona para código de programação?",
        answer: "Sim! É excelente para revisar alterações em scripts SQL, HTML, JSON, CSS, JavaScript e qualquer linguagem de programação."
      }
    ]
  },
  {
    slug: "inverter-texto",
    name: "Inverter Texto",
    shortDescription: "Inverta caracteres, palavras, linhas inteiras ou vire o texto de cabeça para baixo.",
    fullDescription: "Ferramenta divertida e prática para inverter texto de múltiplas maneiras: letra por letra (efeito espelho), ordem das palavras, linhas de trás para frente ou até virar o texto de ponta-cabeça usando caracteres especiais Unicode.",
    category: "texto",
    keywords: ["inverter texto", "texto invertido", "texto de cabeca para baixo", "inverter letras", "texto espelhado"],
    icon: "RotateCw",
    href: "/inverter-texto",
    metaTitle: "Inverter Texto Online — Letras, Palavras e Cabeça p/ Baixo | CrieGrátis",
    metaDescription: "Inverta textos grátis. Inversão de letras, ordem de palavras, linhas e texto de cabeça para baixo para redes sociais e brincadeiras.",
    h1: "Inverter Texto Online",
    badge: "Novo",
    usageSteps: [
      "Digite ou cole o texto na caixa de entrada.",
      "Selecione o modo: Inverter Caracteres, Palavras, Linhas ou De Cabeça para Baixo.",
      "Veja o resultado transformado imediatamente na caixa de saída.",
      "Clique no botão 'Copiar Texto Invertido' para colar nas redes sociais ou mensagens."
    ],
    features: [
      "4 modos completos de inversão em tempo real",
      "Texto de cabeça para baixo compatível com WhatsApp, Instagram e Twitter",
      "Preservação de quebras de linha e pontuações",
      "Botão de cópia rápida com 1 clique"
    ],
    faqs: [
      {
        question: "O texto de cabeça para baixo funciona no WhatsApp e Instagram?",
        answer: "Sim! Ele utiliza caracteres Unicode reais (como ɐ, q, ɔ), que são suportados por todos os aplicativos de mensagens e redes sociais modernos."
      }
    ]
  },
  {
    slug: "ordenar-lista",
    name: "Ordenar Lista Alfabética e Numérica",
    shortDescription: "Classifique listas de A-Z, Z-A ou numérica com tratamento de acentos e numeração automática.",
    fullDescription: "Organize listas desordenadas em ordem alfabética crescente (A-Z) ou decrescente (Z-A), ou por valor numérico. Trata acentos em português automaticamente e oferece opção para adicionar numeração sequencial (1., 2., 3.).",
    category: "texto",
    keywords: ["ordenar lista", "colocar em ordem alfabetica", "ordenar az", "organizar lista alfabetica", "ordenador de nomes"],
    icon: "ArrowUpDown",
    href: "/ordenar-lista",
    metaTitle: "Ordenar Lista Alfabética e Numérica Online | CrieGrátis",
    metaDescription: "Coloque listas em ordem alfabética (A-Z) ou numérica grátis. Ignore acentos, remova linhas vazias e adicione numeração com 1 clique.",
    h1: "Ordenar Lista Alfabética e Numérica",
    badge: "Novo",
    usageSteps: [
      "Cole sua lista de palavras, nomes ou números na caixa da esquerda.",
      "Escolha o tipo de ordenação (A-Z, Z-A, Numérico ou Tamanho da Linha).",
      "Marque opções complementares: ignorar acentos, remover vazios ou numerar itens.",
      "Copie a lista perfeitamente organizada ou baixe em arquivo .TXT."
    ],
    features: [
      "Ordenação alfabética natural em português (respeita acentuação)",
      "Ordenação numérica inteligente (entende números em listas de preços e dados)",
      "Opção de numeração sequencial automática (1., 2., 3.)",
      "Download direto em arquivo .TXT limpo"
    ],
    faqs: [
      {
        question: "A ordenação trata letras com acento (como Á, É, Í) corretamente?",
        answer: "Sim! Com a opção 'Ignorar Acentos' ativada, palavras como 'Árvore' e 'Amora' são organizadas de acordo com as normas alfabéticas da língua portuguesa."
      }
    ]
  },
  {
    slug: "contador-de-linhas",
    name: "Contador de Linhas e Parágrafos",
    shortDescription: "Conte linhas totais, linhas com conteúdo, parágrafos, palavras e densidade de texto.",
    fullDescription: "Ferramenta analítica para contagem precisa de linhas totais, linhas com texto, linhas em branco, parágrafos, palavras e caracteres. Ideal para redatores, programadores, advogados e estudantes analisarem a estrutura de seus documentos.",
    category: "texto",
    keywords: ["contador de linhas", "contar linhas texto", "contar paragrafos", "quantas linhas tem o texto", "medir tamanho texto"],
    icon: "AlignJustify",
    href: "/contador-de-linhas",
    metaTitle: "Contador de Linhas e Parágrafos Online e Grátis | CrieGrátis",
    metaDescription: "Conte linhas totais, linhas preenchidas, linhas vazias, parágrafos e caracteres em tempo real. Grátis e sem limites no navegador.",
    h1: "Contador de Linhas e Parágrafos",
    badge: "Novo",
    usageSteps: [
      "Cole ou digite o texto ou código no campo principal.",
      "Visualize instantaneamente os contadores de linhas totais, preenchidas e vazias.",
      "Consulte métricas complementares como média de caracteres por linha e parágrafos.",
      "Clique em 'Copiar Relatório de Métricas' para compartilhar os dados."
    ],
    features: [
      "Cálculo instantâneo sem recarregar a página",
      "Diferenciação clara entre linhas totais, com texto e vazias",
      "Estatísticas de parágrafos, caracteres e linha mais longa",
      "Botão de cópia de relatório formatado para documentação"
    ],
    faqs: [
      {
        question: "Como a ferramenta diferencia uma linha de um parágrafo?",
        answer: "Uma linha é definida por qualquer quebra de linha individual (Enter). Já um parágrafo é identificado como um bloco contínuo de texto separado por uma ou mais linhas vazias."
      }
    ]
  },
  {
    slug: "gerador-validador-cnpj",
    name: "Gerador e Validador de CNPJ",
    shortDescription: "Gere CNPJs válidos para testes ou valide números existentes com identificação de raiz e dígitos.",
    fullDescription: "Ferramenta essencial para desenvolvedores e testers: gere números de CNPJ matematicamente válidos (com ou sem pontuação) ou valide CNPJs existentes com conferência dos dígitos verificadores pelo algoritmo oficial da Receita Federal.",
    category: "desenvolvedor",
    keywords: ["gerador de cnpj", "validador de cnpj", "gerar cnpj valido", "validar cnpj online", "cnpj teste"],
    icon: "Building2",
    href: "/gerador-validador-cnpj",
    metaTitle: "Gerador e Validador de CNPJ Online e Grátis | CrieGrátis",
    metaDescription: "Gere CNPJs válidos para testes de software ou valide dígitos verificadores online grátis. Com ou sem formatação, 100% no navegador.",
    h1: "Gerador e Validador de CNPJ",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Na aba 'Gerador', selecione se deseja a pontuação (00.000.000/0001-00) ou apenas números.",
      "Clique em 'Gerar Novo CNPJ' para criar um número matematicamente válido.",
      "Na aba 'Validador', cole qualquer número de CNPJ para verificar se os dígitos estão corretos.",
      "Copie o resultado com 1 clique para usar em testes de formulários e sistemas."
    ],
    features: [
      "Algoritmo oficial de módulo 11 da Receita Federal",
      "Geração instantânea com ou sem máscara de pontuação",
      "Validador inteligente que aceita números com símbolos, espaços ou limpos",
      "Aviso didático lembrando o uso exclusivo para testes de desenvolvimento"
    ],
    faqs: [
      {
        question: "Os CNPJs gerados são reais?",
        answer: "Não. Os números gerados seguem as regras matemáticas de validação (módulo 11), mas destinam-se estritamente a testes de software e validação de formulários em ambiente de desenvolvimento."
      },
      {
        question: "Como funciona a validação do CNPJ?",
        answer: "O CNPJ possui 14 posições: as 12 primeiras representam a inscrição e a filial (números e, no formato alfanumérico, também letras), e os dois últimos dígitos são calculados a partir de somas ponderadas pelos pesos 5,4,3,2,9,8,7,6,5,4,3,2."
      }
    ]
  },
  {
    slug: "gerador-lorem-ipsum",
    name: "Gerador de Lorem Ipsum",
    shortDescription: "Gere textos fictícios para mockups e layouts por parágrafos, frases ou palavras com tags HTML.",
    fullDescription: "Crie textos de preenchimento Lorem Ipsum sob medida para protótipos de design, interfaces UI e diagramações editoriais. Personalize por número de parágrafos, frases ou palavras, e adicione tags HTML (<p>) com um clique.",
    category: "desenvolvedor",
    keywords: ["gerador lorem ipsum", "lorem ipsum generator", "texto ficticio", "gerar texto para teste", "texto para mockup"],
    icon: "Pilcrow",
    href: "/gerador-lorem-ipsum",
    metaTitle: "Gerador de Lorem Ipsum Online e Grátis | CrieGrátis",
    metaDescription: "Gere texto de preenchimento Lorem Ipsum grátis. Escolha por parágrafos, frases ou palavras com suporte a tags HTML para designers e devs.",
    h1: "Gerador de Lorem Ipsum",
    badge: "Novo",
    usageSteps: [
      "Escolha a unidade desejada: Parágrafos, Frases ou Palavras.",
      "Defina a quantidade exata no controle numérico.",
      "Marque se deseja iniciar com a expressão clássica 'Lorem ipsum dolor sit amet...' e se quer envolver em tags <p>.",
      "Clique em 'Copiar Texto' para colar no Figma, Photoshop ou editor de código."
    ],
    features: [
      "Vocabulário latino autêntico de Cícero (45 a.C.)",
      "3 modos de contagem: Parágrafos, Frases ou Palavras",
      "Opção de saída já formatada com tags HTML (<p>...</p>)",
      "Cálculo instantâneo de caracteres e palavras no preview"
    ],
    faqs: [
      {
        question: "Qual a origem do texto Lorem Ipsum?",
        answer: "O Lorem Ipsum é derivado de seções do tratado ético de Cícero, 'De Finibus Bonorum et Malorum', escrito em 45 a.C., sendo utilizado como padrão gráfico na indústria tipográfica desde o século XVI."
      }
    ]
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder e Decoder",
    shortDescription: "Codifique e decodifique URLs, parâmetros de consulta (querystrings) e caracteres especiais.",
    fullDescription: "Ferramenta para codificar caracteres especiais de endereços web no padrão percent-encoding (%20, %26, %3F) ou decodificar links codificados de volta para o formato legível. Suporta codificação de URL completa ou apenas de parâmetros de consulta.",
    category: "desenvolvedor",
    keywords: ["url encode", "url decode", "codificar url", "decodificar url", "percent encoding online"],
    icon: "Link2",
    href: "/url-encoder-decoder",
    metaTitle: "URL Encoder e Decoder Online — Codificar URLs Grátis | CrieGrátis",
    metaDescription: "Codifique e decodifique URLs e parâmetros online grátis. Converta espaços em %20 ou +, e decodifique URLs complexas com 100% de privacidade.",
    h1: "URL Encoder e Decoder",
    badge: "Novo",
    usageSteps: [
      "Escolha a aba 'Codificar (Encode)' ou 'Decodificar (Decode)'.",
      "Cole o link, texto ou parâmetro que você deseja converter.",
      "Selecione o modo: URL Completa ou Parâmetro de Query (encodeURIComponent).",
      "Copie a URL resultante com 1 clique."
    ],
    features: [
      "Suporte a encodeURI e encodeURIComponent",
      "Decodificação inteligente com detecção de erros de sintaxe",
      "Opção de substituir espaços por '+' ou '%20'",
      "Visualizador de parâmetros de querystring decodificados"
    ],
    faqs: [
      {
        question: "Qual a diferença entre codificar URL completa e parâmetro?",
        answer: "Ao codificar uma URL completa, caracteres estruturais como ':', '/' e '?' são preservados. Ao codificar um parâmetro (encodeURIComponent), todos os caracteres especiais são convertidos para garantir que não quebrem a URL pai."
      }
    ]
  },
  {
    slug: "gerador-hash",
    name: "Gerador de Hash (MD5, SHA-1, SHA-256, SHA-512)",
    shortDescription: "Gere hashes criptográficos instantâneos de qualquer texto com Web Crypto API nativa.",
    fullDescription: "Calcule resumos criptográficos (hashes) de senhas, textos ou códigos usando os algoritmos mais populares do mercado: MD5, SHA-1, SHA-256 e SHA-512. Ideal para verificação de integridade e testes de segurança.",
    category: "desenvolvedor",
    keywords: ["gerador de hash", "sha256 online", "gerar md5", "hash generator", "sha512 calculator"],
    icon: "Fingerprint",
    href: "/gerador-hash",
    metaTitle: "Gerador de Hash Online — MD5, SHA-256, SHA-512 | CrieGrátis",
    metaDescription: "Gere hashes criptográficos MD5, SHA-1, SHA-256 e SHA-512 online grátis. Cálculo seguro via Web Crypto API sem enviar dados a servidores.",
    h1: "Gerador de Hash Criptográfico",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Digite ou cole o texto ou senha no campo de entrada.",
      "Os hashes correspondentes (MD5, SHA-1, SHA-256, SHA-512) são calculados em tempo real.",
      "Alterne entre formato minúsculo ou MAIÚSCULO conforme a necessidade da sua aplicação.",
      "Clique no botão de cópia ao lado do hash desejado."
    ],
    features: [
      "Cálculo simultâneo de 4 algoritmos em paralelo",
      "Implementação segura baseada na API nativa crypto.subtle",
      "Alternância rápida entre representação Hexadecimal minúscula e maiúscula",
      "Zero transmissão de dados: seus textos e senhas nunca saem da máquina"
    ],
    faqs: [
      {
        question: "O que é um hash criptográfico?",
        answer: "Um hash é uma função matemática unidirecional que transforma qualquer entrada de dados em uma sequência de caracteres de tamanho fixo. Não é possível 'descriptografar' um hash de volta para o texto original."
      }
    ]
  },
  {
    slug: "formatar-sql",
    name: "Formatador de SQL (SQL Beautifier)",
    shortDescription: "Indente e formate consultas SQL automaticamente com palavras-chave em maiúsculas.",
    fullDescription: "Organize consultas SQL desordenadas, compactas ou complexas em um layout legível e profissional. Aplique indentação consistente em cláusulas SELECT, FROM, WHERE, JOIN, GROUP BY e padronize palavras-chave em maiúsculas.",
    category: "desenvolvedor",
    keywords: ["formatar sql", "sql formatter", "beautify sql", "identar sql online", "organizar query sql"],
    icon: "Database",
    href: "/formatar-sql",
    metaTitle: "Formatador de SQL Online — Indentar e Embelezar Queries | CrieGrátis",
    metaDescription: "Formate e indente códigos SQL online grátis. Padronize cláusulas SELECT, JOIN e WHERE com palavras-chave em maiúsculas no navegador.",
    h1: "Formatador de SQL Online",
    badge: "Novo",
    usageSteps: [
      "Cole sua consulta SQL (MySQL, PostgreSQL, Oracle, SQL Server, SQLite) no editor.",
      "Clique em 'Formatar SQL' ou use os atalhos de compactação.",
      "Ajuste opções como tamanho da indentação (2 ou 4 espaços) e letras maiúsculas.",
      "Copie o código SQL perfeitamente estruturado ou baixe em arquivo .sql."
    ],
    features: [
      "Reconhecimento de dialetos SQL comuns (Postgres, MySQL, SQLite, T-SQL)",
      "Opção de colocar palavras-chave reservadas em MAIÚSCULAS automaticamente",
      "Modo Minificar para compactar a consulta em uma única linha",
      "Processamento 100% local com segurança para queries de bancos de dados sensíveis"
    ],
    faqs: [
      {
        question: "Minhas consultas e nomes de tabelas ficam salvos em algum lugar?",
        answer: "Não. A formatação ocorre inteiramente no seu navegador via JavaScript. Nenhuma linha de código ou informação sobre a estrutura do seu banco de dados é transmitida."
      }
    ]
  },
  {
    slug: "formatar-xml",
    name: "Formatador de XML (XML Beautifier)",
    shortDescription: "Formate, indente e valide a sintaxe de documentos e arquivos XML com detecção de erros.",
    fullDescription: "Ferramenta para identar, alinhar e validar a estrutura hierárquica de arquivos XML, feeds RSS e documentos fiscais (NFe, CTe). Identifica tags não fechadas ou erros de sintaxe com alertas detalhados.",
    category: "desenvolvedor",
    keywords: ["formatar xml", "xml formatter", "beautify xml", "validar xml online", "identar nfe xml"],
    icon: "FileCode",
    href: "/formatar-xml",
    metaTitle: "Formatador e Validador de XML Online e Grátis | CrieGrátis",
    metaDescription: "Formate e indente documentos XML online grátis. Valide sintaxe com alertas de erro e compacte arquivos sem enviar dados a servidores.",
    h1: "Formatador de XML Online",
    badge: "Novo",
    usageSteps: [
      "Cole o conteúdo XML ou carregue um arquivo .xml no editor.",
      "Clique em 'Formatar XML' para aplicar a indentação hierárquica.",
      "Se houver erros de sintaxe, consulte a linha e o motivo informado pelo validador.",
      "Copie o XML limpo ou faça o download com 1 clique."
    ],
    features: [
      "Validação de sintaxe em tempo real com motor DOMParser nativo",
      "Indentação customizável (2 espaços, 4 espaços ou tabulação)",
      "Modo Minificar para reduzir o tamanho de arquivos XML",
      "Ideal para desenvolvedores que trabalham com APIs SOAP, NFe e feeds"
    ],
    faqs: [
      {
        question: "Esta ferramenta valida arquivos de Nota Fiscal Eletrônica (NFe)?",
        answer: "Sim! Ela verifica se a sintaxe do XML está bem-formada e identa as tags para facilitar a leitura humana dos dados de emissão e produtos."
      }
    ]
  },
  {
    slug: "gerador-metatags",
    name: "Gerador de Meta Tags (Open Graph e SEO)",
    shortDescription: "Crie tags Open Graph, Twitter Cards e SEO para seu site com visualização ao vivo de compartilhamento.",
    fullDescription: "Gere o bloco completo de meta tags HTML para posicionar seu site no topo do Google e garantir prévias perfeitas ao compartilhar links no WhatsApp, Facebook, LinkedIn e Twitter. Acompanhe a prévia visual interativa em tempo real.",
    category: "desenvolvedor",
    keywords: ["gerador de meta tags", "meta tags seo", "open graph generator", "twitter card generator", "preview compartilhamento whatsapp"],
    icon: "Share2",
    href: "/gerador-metatags",
    metaTitle: "Gerador de Meta Tags e Open Graph com Preview | CrieGrátis",
    metaDescription: "Gere meta tags SEO, Open Graph e Twitter Cards grátis. Veja o preview do card do Google, WhatsApp e Twitter em tempo real no navegador.",
    h1: "Gerador de Meta Tags e Open Graph",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Preencha o título da página, descrição, URL canônica e imagem de capa (og:image).",
      "Escolha se a página deve ser indexável por robôs (robots index, follow).",
      "Observe os simuladores visuais ao vivo para Google, WhatsApp e Twitter.",
      "Copie o código HTML gerado e cole dentro da tag <head> do seu site."
    ],
    features: [
      "Simulador visual em tempo real (Google SERP, card WhatsApp/Facebook e Twitter)",
      "Contadores de caracteres recomendados para título e descrição de SEO",
      "Tags Open Graph completas (og:title, og:description, og:image, og:url)",
      "Suporte a Twitter Summary Large Image Card"
    ],
    faqs: [
      {
        question: "Qual o tamanho recomendado para a imagem Open Graph?",
        answer: "A resolução ideal recomendada pelas redes sociais (Facebook, LinkedIn, Twitter, WhatsApp) é 1200 x 630 pixels na proporção 1.91:1."
      }
    ]
  },
  {
    slug: "gerador-codigo-de-barras",
    name: "Gerador de Código de Barras",
    shortDescription: "Gere códigos de barras nos padrões Code 128 e EAN-13 para produtos e etiquetas em PNG e SVG.",
    fullDescription: "Crie códigos de barras de alta resolução para impressão de etiquetas, identificação de produtos comerciais, patrimônio e logística. Suporta simbologias Code 128 (alfanumérico) e EAN-13 com cálculo automático de dígito verificador e download em vetor SVG e imagem PNG.",
    category: "desenvolvedor",
    keywords: ["gerador de codigo de barras", "gerar codigo de barras ean 13", "code 128 online", "codigo de barras etiquetas", "barcode generator svg"],
    icon: "Barcode",
    href: "/gerador-codigo-de-barras",
    metaTitle: "Gerador de Código de Barras Online — Code 128 e EAN-13 | CrieGrátis",
    metaDescription: "Gere códigos de barras Code 128 e EAN-13 grátis. Baixe em vetor SVG ou PNG de alta resolução para etiquetas e embalagens no navegador.",
    h1: "Gerador de Código de Barras",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Escolha o padrão desejado: Code 128 (geral/alfanumérico) ou EAN-13 (produtos comerciais).",
      "Digite o código ou use o botão 'Exemplo' para preenchimento rápido.",
      "Ajuste a largura e altura das barras e escolha se deseja exibir a numeração abaixo.",
      "Baixe em formato PNG para impressão ou em vetor SVG para gráficas."
    ],
    features: [
      "Padrões industriais Code 128 e EAN-13 com cálculo de checksum oficial",
      "Download em vetor SVG escalável e imagem PNG nítida",
      "Customização de dimensões, cores das barras e cor de fundo",
      "100% executado localmente no navegador sem envio a servidores"
    ],
    faqs: [
      {
        question: "Qual a diferença entre Code 128 e EAN-13?",
        answer: "O Code 128 aceita letras, números e símbolos, sendo ideal para etiquetas de logística, estoque e crachás. O EAN-13 é estritamente numérico (13 dígitos) e é o padrão internacional obrigatório para produtos vendidos no varejo."
      },
      {
        question: "Como funciona o 13º dígito do EAN-13?",
        answer: "O último dígito do EAN-13 é um dígito verificador calculado automaticamente a partir dos 12 primeiros números usando uma soma com pesos alternados 1 e 3."
      }
    ]
  },
  {
    slug: "calculadora-imc",
    name: "Calculadora de IMC (Índice de Massa Corporal)",
    shortDescription: "Calcule seu IMC em segundos com classificação oficial da OMS, régua visual e peso ideal.",
    fullDescription: "Calcule seu Índice de Massa Corporal (IMC) com base no seu peso e altura. Acompanhe a régua visual com faixas de classificação oficiais da Organização Mundial da Saúde (OMS), descubra sua faixa de peso ideal e veja dicas de saúde.",
    category: "calculadoras",
    keywords: ["calculadora de imc", "calcular imc online", "tabela imc oms", "peso ideal calculadora", "indice de massa corporal"],
    icon: "Activity",
    href: "/calculadora-imc",
    metaTitle: "Calculadora de IMC Online — Calcular Índice de Massa Corporal | CrieGrátis",
    metaDescription: "Calcule seu IMC online grátis. Classificação oficial da OMS, régua visual interativa e faixa de peso ideal recomendada para sua altura.",
    h1: "Calculadora de IMC (Índice de Massa Corporal)",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Informe seu peso em quilogramas (ex: 70 kg).",
      "Informe sua altura em centímetros ou metros (ex: 175 cm ou 1.75 m).",
      "O IMC e a classificação da OMS são exibidos instantaneamente na régua colorida.",
      "Consulte sua faixa de peso ideal e copie o resumo com 1 clique."
    ],
    features: [
      "Fórmula oficial recomendada pela Organização Mundial da Saúde (OMS)",
      "Régua colorida visual de 6 faixas (do abaixo do peso à obesidade grau III)",
      "Cálculo automático da faixa de peso ideal saudável para sua altura",
      "Diferença em quilos para alcançar a faixa de peso recomendada"
    ],
    faqs: [
      {
        question: "Como o IMC é calculado?",
        answer: "A fórmula divide o peso (em quilos) pelo quadrado da altura (em metros): IMC = peso / (altura x altura)."
      },
      {
        question: "O IMC é indicado para atletas?",
        answer: "O IMC é um indicador populacional geral. Em praticantes intensos de musculação e atletas de alta performance, a grande quantidade de massa muscular pode elevar o IMC sem significar excesso de gordura corporal."
      }
    ]
  },
  {
    slug: "calculadora-de-dias",
    name: "Calculadora de Dias entre Datas",
    shortDescription: "Calcule o intervalo exato em dias corridos, dias úteis, semanas e meses entre duas datas.",
    fullDescription: "Descubra a quantidade exata de dias entre duas datas quaisquer. Ideal para contagem regressiva de viagens, prazos de contratos judiciais, metas de projetos e eventos. Inclui detalhamento de dias de semana e fins de semana.",
    category: "calculadoras",
    keywords: ["calculadora de dias", "dias entre datas", "quantos dias faltam", "contador de dias", "calcular diferenca de datas"],
    icon: "Calendar",
    href: "/calculadora-de-dias",
    metaTitle: "Calculadora de Dias entre Duas Datas Online e Grátis | CrieGrátis",
    metaDescription: "Calcule a diferença em dias entre duas datas grátis. Descubra dias corridos, dias úteis, semanas, meses e horas totais no navegador.",
    h1: "Calculadora de Dias entre Datas",
    badge: "Novo",
    usageSteps: [
      "Escolha a Data Inicial (ou clique em 'Definir Hoje').",
      "Escolha a Data Final (ou use atalhos de +7d, +15d, +30d).",
      "Marque se deseja incluir a data final na contagem total.",
      "Visualize o total de dias corridos, fins de semana e horas totais."
    ],
    features: [
      "Cálculo instantâneo de dias corridos com precisão de calendário gregoriano",
      "Separação entre dias de semana (segunda a sexta) e fins de semana",
      "Conversão automática em semanas completas, meses aproximados e horas totais",
      "Opção de cálculo inclusivo ou exclusivo da data final"
    ],
    faqs: [
      {
        question: "O que é contagem inclusiva?",
        answer: "Na contagem inclusiva, o dia de início e o dia de término contam como dias inteiros. Por exemplo: de segunda a quarta são 3 dias (seg, ter, qua), enquanto na contagem exclusiva são 2 dias de intervalo."
      }
    ]
  },
  {
    slug: "calculadora-dias-uteis",
    name: "Calculadora de Dias Úteis",
    shortDescription: "Calcule prazos e dias úteis excluindo fins de semana e todos os feriados nacionais do Brasil.",
    fullDescription: "Ferramenta indispensável para prazos contratuais, processos judiciais, compras no e-commerce e entregas empresariais. Exclui automaticamente sábados, domingos e feriados nacionais brasileiros (fixos e móveis como Carnaval e Corpus Christi).",
    category: "calculadoras",
    keywords: ["calculadora de dias uteis", "calcular dias uteis", "dias uteis entre datas", "prazo dias uteis correios", "feriados nacionais calculadora"],
    icon: "CalendarDays",
    href: "/calculadora-dias-uteis",
    metaTitle: "Calculadora de Dias Úteis Online com Feriados Nacionais | CrieGrátis",
    metaDescription: "Calcule dias úteis entre duas datas ou some dias úteis com exclusão automática de feriados nacionais brasileiros e fins de semana grátis.",
    h1: "Calculadora de Dias Úteis no Brasil",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Selecione o modo: 'Dias Úteis Entre Duas Datas' ou 'Somar Dias Úteis a uma Data'.",
      "Preencha as datas ou a quantidade de dias do prazo de entrega.",
      "O sistema consulta o calendário oficial de feriados do Brasil e exclui fins de semana.",
      "Consulte a lista de feriados identificados no período e a data final exata de vencimento."
    ],
    features: [
      "Algoritmo astronômico de cálculo de Páscoa, Carnaval, Sexta-feira Santa e Corpus Christi",
      "Inclusão de todos os 12 feriados nacionais oficiais da legislação brasileira",
      "Modo soma de prazo: descubra o dia exato da semana em que um prazo de N dias úteis termina",
      "Detalhamento nominal de cada feriado que cai em dia útil no intervalo"
    ],
    faqs: [
      {
        question: "Quais feriados são considerados no cálculo?",
        answer: "Todos os feriados nacionais vigentes no Brasil: Confraternização Universal (01/01), Carnaval, Paixão de Cristo, Tiradentes (21/04), Dia do Trabalho (01/05), Corpus Christi, Independência (07/09), N. Sra Aparecida (12/10), Finados (02/11), Proclamação da República (15/11), Consciência Negra (20/11) e Natal (25/12)."
      }
    ]
  },
  {
    slug: "calculadora-de-idade",
    name: "Calculadora de Idade Exata",
    shortDescription: "Descubra sua idade exata em anos, meses e dias, total de horas vividas e signo do zodíaco.",
    fullDescription: "Calcule com exatidão quantos anos, meses e dias de vida você tem hoje. Descubra estatísticas fascinantes como total de dias vividos, contagem regressiva para seu próximo aniversário, signo do zodíaco e estimativa de batimentos cardíacos.",
    category: "calculadoras",
    keywords: ["calculadora de idade", "quantos anos eu tenho", "idade exata anos meses dias", "dias vividos calculadora", "contagem aniversario"],
    icon: "Cake",
    href: "/calculadora-de-idade",
    metaTitle: "Calculadora de Idade Exata Online — Anos, Meses e Dias | CrieGrátis",
    metaDescription: "Descubra sua idade exata em anos, meses e dias grátis. Veja quantos dias você já viveu, contagem regressiva para o aniversário e signo.",
    h1: "Calculadora de Idade Exata",
    badge: "Novo",
    usageSteps: [
      "Informe sua data de nascimento (dia, mês e ano).",
      "Opcionalmente, informe o horário de nascimento aproximado.",
      "Veja instantaneamente sua idade desmembrada em anos, meses e dias.",
      "Confira a contagem regressiva de dias restantes para a sua próxima comemoração."
    ],
    features: [
      "Decomposição precisa em anos, meses e dias considerando anos bissextos",
      "Contador de dias totais e horas vividas desde o nascimento",
      "Contagem regressiva automática para o próximo aniversário",
      "Signo astrológico com elemento correspondente"
    ],
    faqs: [
      {
        question: "Como o cálculo considera os anos bissextos?",
        answer: "O cálculo utiliza a representação do calendário gregoriano, compensando automaticamente os anos com 366 dias (como 2024 e 2028) na contagem dos dias vividos."
      }
    ]
  },
  {
    slug: "calculadora-de-desconto",
    name: "Calculadora de Desconto Comercial",
    shortDescription: "Calcule preço com desconto, porcentagem real ou preço original antes da promoção.",
    fullDescription: "Calcule descontos para compras, promoções da Black Friday e liquidações. Informe o valor original e a porcentagem para ver quanto vai pagar e economizar, ou calcule de forma reversa a porcentagem real aplicada sobre qualquer produto.",
    category: "calculadoras",
    keywords: ["calculadora de desconto", "calcular desconto porcentagem", "desconto black friday", "preco com desconto", "calcular promocao"],
    icon: "Tag",
    href: "/calculadora-de-desconto",
    metaTitle: "Calculadora de Desconto Online — Calcular Porcentagem e Economia | CrieGrátis",
    metaDescription: "Calcule preço com desconto e quanto você economiza online grátis. Botões de atalho de 5% a 70% e cálculo reverso no navegador.",
    h1: "Calculadora de Desconto Comercial",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Escolha o modo de cálculo (Preço com Desconto, Descobrir % ou Preço Original).",
      "Digite o preço do produto em Reais (R$).",
      "Insira a porcentagem de desconto ou clique em um dos atalhos rápidos (10%, 20%, 50%).",
      "Veja o valor final a pagar e a economia total em destaque imediato."
    ],
    features: [
      "3 modos completos: direto, percentual reverso e preço original",
      "Atalhos com 1 clique para porcentagens promocionais comuns",
      "Cálculo monetário formatado no padrão brasileiro (R$ 0,00)",
      "Comparador visual entre preço cheio e preço com desconto"
    ],
    faqs: [
      {
        question: "Como calcular 20% de desconto de cabeça?",
        answer: "Para 20%, divida o valor original por 10 (encontrando 10%) e multiplique o resultado por 2. Em seguida, subtraia essa quantia do preço original."
      }
    ]
  },
  {
    slug: "calculadora-divisao-lucros",
    name: "Calculadora de Divisão de Lucros / Sociedade",
    shortDescription: "Distribua lucros líquidos e dividendos entre sócios e parceiros com reserva da empresa.",
    fullDescription: "Calcule a distribuição justa de lucros de projetos ou dividendos de empresas entre sócios conforme porcentagens acordadas ou cotas societárias. Permite deduzir percentual de reserva financeira de emergência antes do repasse aos parceiros.",
    category: "calculadoras",
    keywords: ["calculadora divisao de lucros", "distribuicao de lucros socios", "divisao de dividendos", "calculo quotas sociedade", "divisao lucros empresa"],
    icon: "PieChart",
    href: "/calculadora-divisao-lucros",
    metaTitle: "Calculadora de Divisão de Lucros entre Sócios Online | CrieGrátis",
    metaDescription: "Distribua lucros e dividendos entre sócios proporcionalmente grátis. Adicione múltiplos participantes com dedução de reserva no navegador.",
    h1: "Calculadora de Divisão de Lucros entre Sócios",
    badge: "Novo",
    usageSteps: [
      "Informe o lucro líquido total disponível para distribuição.",
      "Defina a porcentagem de reserva que ficará retida na empresa para caixa ou reinvestimento.",
      "Adicione os sócios ou parceiros com suas respectivas porcentagens ou cotas.",
      "Visualize o valor exato em Reais a ser transferido para cada participante e o gráfico proporcional."
    ],
    features: [
      "Adição e remoção dinâmica de sócios sem limites",
      "Dedução configurável de reserva financeira da empresa",
      "Normalização automática de frações para fechamento exato em 100%",
      "Barra proporcional visual com as cores de cada sócio e exportação de relatório"
    ],
    faqs: [
      {
        question: "O que é reserva financeira da empresa na distribuição de lucros?",
        answer: "É a parcela do lucro líquido mantida no caixa do negócio para capital de giro, pagamento de despesas emergenciais ou reinvestimentos antes de pagar os dividendos aos sócios."
      }
    ]
  },
  {
    slug: "dividir-pdf",
    name: "Dividir PDF (Extrair Páginas)",
    shortDescription: "Divida arquivos PDF e extraia páginas individuais ou intervalos específicos em segundos.",
    fullDescription: "Separe contratos extensos, faturas e relatórios extraindo apenas as páginas necessárias. Permite selecionar intervalos (ex: 1-3, 5, 8-10), páginas ímpares, pares ou páginas avulsas com 100% de privacidade no navegador.",
    category: "desenvolvedor",
    keywords: ["dividir pdf", "extrair paginas pdf", "separar pdf online", "recortar paginas pdf", "split pdf gratis"],
    icon: "FolderArchive",
    href: "/dividir-pdf",
    metaTitle: "Dividir PDF Online — Extrair Páginas de PDF Grátis | CrieGrátis",
    metaDescription: "Divida arquivos PDF e extraia páginas ou intervalos específicos grátis. Separe contratos e relatórios sem enviar arquivos a servidores.",
    h1: "Dividir PDF e Extrair Páginas",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Carregue seu arquivo PDF pelo botão de upload ou arrastando para a tela.",
      "Digite os números das páginas ou intervalos desejados (ex: 1-3, 5).",
      "Use os atalhos de seleção rápida se preferir (1ª metade, páginas pares, etc.).",
      "Clique em 'Dividir e Baixar Novo PDF' para fazer o download imediato."
    ],
    features: [
      "Sintaxe flexível de intervalos múltiplos (ex: 1-5, 8, 12-15)",
      "Seleção rápida com 1 clique para metades, pares e ímpares",
      "Preservação integral da formatação original e vetores do documento",
      "Processamento 100% no navegador (seus documentos nunca sobem para a nuvem)"
    ],
    faqs: [
      {
        question: "Como indicar as páginas que quero extrair?",
        answer: "Basta digitar os números separados por vírgula para páginas isoladas (ex: 1, 4, 7) ou com hífen para intervalos contínuos (ex: 2-6)."
      },
      {
        question: "Meus documentos confidenciais estão seguros?",
        answer: "Sim! Toda a leitura, separação e regravação do PDF ocorrem localmente no seu navegador através do WebAssembly/JavaScript. Nenhum dado sai do seu computador."
      }
    ]
  },
  {
    slug: "girar-pdf",
    name: "Girar PDF (Rotacionar Páginas)",
    shortDescription: "Gire páginas de PDF deitadas ou de ponta-cabeça 90°, 180° ou 270° em lote ou individualmente.",
    fullDescription: "Corrija documentos escaneados na orientação errada. Gire todas as páginas do PDF de uma só vez (90° no sentido horário ou anti-horário) ou ajuste a rotação de páginas avulsas com pré-visualização interativa.",
    category: "desenvolvedor",
    keywords: ["girar pdf", "rotacionar pdf online", "desvirar pdf", "girar pagina pdf", "corrigir orientacao pdf"],
    icon: "RotateCcw",
    href: "/girar-pdf",
    metaTitle: "Girar PDF Online — Rotacionar Páginas de PDF Grátis | CrieGrátis",
    metaDescription: "Gire páginas de PDF 90°, 180° ou 270° grátis. Corrija documentos digitalizados invertidos em lote ou individualmente no navegador.",
    h1: "Girar PDF e Rotacionar Páginas",
    badge: "Novo",
    usageSteps: [
      "Selecione o arquivo PDF que deseja desvirar.",
      "Gire todas as páginas com os botões rápidos (+90°, -90°, 180°).",
      "Ou gire páginas específicas individualmente nos controles de cada cartão.",
      "Clique em 'Salvar e Baixar PDF Rotacionado' para obter o novo arquivo corrigido."
    ],
    features: [
      "Controles de rotação global (todas as páginas) e individual por página",
      "Suporte a ângulos de 90°, 180° e 270° nos dois sentidos",
      "Miniaturas indicativas da orientação angular de cada página",
      "Sem perda de resolução ou compressão destrutiva do documento"
    ],
    faqs: [
      {
        question: "Posso girar apenas uma página que foi digitalizada errada?",
        answer: "Sim! Você pode manter as outras páginas intactas e girar apenas a página que precisa de ajuste."
      }
    ]
  },
  {
    slug: "proteger-pdf",
    name: "Proteger PDF com Senha",
    shortDescription: "Criptografe seus arquivos PDF com senha e proteção militar AES contra acessos não autorizados.",
    fullDescription: "Proteja contratos, demonstrativos financeiros, termos de confidencialidade e dados pessoais (LGPD). Adicione uma senha forte para bloquear a abertura e visualização do PDF em qualquer dispositivo ou leitor.",
    category: "desenvolvedor",
    keywords: ["proteger pdf com senha", "criptografar pdf online", "colocar senha em pdf", "bloquear pdf gratis", "seguranca pdf lgpd"],
    icon: "Lock",
    href: "/proteger-pdf",
    metaTitle: "Proteger PDF com Senha Online e Grátis | CrieGrátis",
    metaDescription: "Coloque senha em arquivos PDF online grátis. Criptografia AES militar no navegador para proteger contratos e relatórios confidenciais.",
    h1: "Proteger PDF com Senha",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Envie o arquivo PDF que deseja proteger.",
      "Digite a senha desejada e confirme no segundo campo.",
      "Clique em 'Proteger e Baixar PDF' para aplicar a criptografia.",
      "Abra o novo PDF e comprove que ele agora exige a senha para ser lido."
    ],
    features: [
      "Criptografia nativa AES padrão internacional de segurança",
      "Compatibilidade universal (abre com senha no Chrome, Edge, Adobe Acrobat, iPhone e Android)",
      "Zero envio de senha ou documento a servidores terceiros",
      "Ideal para cumprimento das exigências de segurança da LGPD"
    ],
    faqs: [
      {
        question: "Se eu esquecer a senha, é possível recuperar o PDF?",
        answer: "Não. Como a criptografia é real e executada localmente sem armazenamento em servidores, não existe cópia de recuperação da sua senha. Guarde-a com cuidado."
      }
    ]
  },
  {
    slug: "desproteger-pdf",
    name: "Desproteger PDF (Remover Senha)",
    shortDescription: "Remova a senha e as travas de restrição de documentos PDF para leitura e impressão livre.",
    fullDescription: "Remova senhas de abertura e restrições de impressão ou cópia de arquivos PDF dos quais você tem a senha. Salve uma cópia livre e desprotegida para não precisar digitar a senha toda vez que for consultar o documento.",
    category: "desenvolvedor",
    keywords: ["desproteger pdf", "remover senha pdf", "desbloquear pdf online", "tirar senha pdf gratis", "unlock pdf"],
    icon: "Unlock",
    href: "/desproteger-pdf",
    metaTitle: "Desproteger PDF Online — Remover Senha de PDF Grátis | CrieGrátis",
    metaDescription: "Remova senhas e restrições de PDF online grátis. Desbloqueie documentos para ler e imprimir sem restrições com total privacidade.",
    h1: "Desproteger PDF e Remover Senha",
    badge: "Novo",
    isPopular: true,
    usageSteps: [
      "Faça upload do arquivo PDF protegido.",
      "Digite a senha correta de abertura do documento (se houver).",
      "Clique em 'Desproteger e Baixar PDF Livre'.",
      "O documento é regravado sem criptografia e baixado imediatamente."
    ],
    features: [
      "Elimina a necessidade de redigitar a senha a cada abertura",
      "Libera permissões de cópia de texto, anotações e impressão",
      "Processamento 100% privado no navegador",
      "Detecção automática de senhas válidas"
    ],
    faqs: [
      {
        question: "Preciso saber a senha do PDF para desbloqueá-lo?",
        answer: "Sim. Se o PDF possui uma senha de abertura criptografada, é necessário digitá-la uma única vez para autenticar o documento e gerar a cópia limpa desprotegida."
      }
    ]
  },
  {
    slug: "organizar-pdf",
    name: "Organizar Páginas do PDF",
    shortDescription: "Reordene, gire e exclua páginas de arquivos PDF no navegador.",
    fullDescription: "Organize visualmente seus documentos PDF. Mude a ordem das páginas, gire páginas invertidas e elimine folhas desnecessárias com facilidade e privacidade 100% no seu dispositivo.",
    category: "desenvolvedor",
    keywords: ["organizar pdf", "reordenar paginas pdf", "mudar ordem pdf", "excluir paginas pdf", "organizador de pdf"],
    icon: "Files",
    href: "/organizar-pdf",
    metaTitle: "Organizar Páginas de PDF Online Grátis | CrieGrátis",
    metaDescription: "Mude a ordem das páginas do seu PDF, gire ou remova folhas indesejadas online e grátis. Processado 100% no seu computador sem upload.",
    h1: "Organizar Páginas do PDF Online",
    badge: "Novo",
    usageSteps: [
      "Selecione ou arraste seu arquivo PDF.",
      "Use as setas para mover as páginas para a esquerda ou direita.",
      "Gire ou exclua páginas específicas se necessário.",
      "Clique em 'Salvar e Baixar PDF' para exportar o novo arquivo organizado."
    ],
    features: [
      "Reordenação visual e intuitiva de páginas",
      "Giro e rotação de 90° por página",
      "Exclusão seletiva de folhas avulsas",
      "Privacidade total sem envio de arquivos a servidores"
    ],
    faqs: [
      {
        question: "Meus arquivos são salvos na nuvem?",
        answer: "Não. Todo o processo de reorganização é feito exclusivamente na memória do seu navegador web."
      }
    ]
  },
  {
    slug: "assinar-pdf",
    name: "Assinar PDF Online",
    shortDescription: "Desenhe sua assinatura ou rubrica e carimbe documentos PDF grátis.",
    fullDescription: "Assine contratos, procurações e termos em PDF diretamente pelo celular ou computador. Desenhe sua rubrica digital com touch ou mouse e aplique na página desejada.",
    category: "desenvolvedor",
    keywords: ["assinar pdf", "assinatura digital pdf", "assinar contrato online", "rubrica pdf", "assinar pdf gratis"],
    icon: "PenTool",
    href: "/assinar-pdf",
    metaTitle: "Assinar PDF Online Grátis pelo Celular ou PC — Sem Cadastro",
    metaDescription: "Assine contratos e documentos PDF grátis pelo celular ou computador em segundos. Desenhe sua assinatura sem marca d'água e com privacidade total.",
    h1: "Assinar PDF Online Grátis",
    badge: "Novo",
    usageSteps: [
      "Faça upload do contrato ou documento em PDF.",
      "Desenhe sua assinatura na caixa de assinatura usando o mouse ou o dedo na tela.",
      "Selecione a página e a posição onde a assinatura deve ser inserida.",
      "Clique em 'Aplicar Assinatura no PDF' e baixe seu documento assinado."
    ],
    features: [
      "Desenho fluido com caneta preta ou azul",
      "Fundo 100% transparente para a assinatura",
      "Seleção dinâmica da página e posicionamento na folha",
      "Sigilo bancário e jurídico (nada sai do seu aparelho)"
    ],
    faqs: [
      {
        question: "A assinatura feita no navegador tem validade?",
        answer: "A ferramenta insere a imagem da assinatura desenhada no PDF. Ela não emite certificado digital nem comprova a identidade de quem assinou. Verifique com o destinatário qual tipo de assinatura ele exige."
      },
      {
        question: "Posso assinar um PDF pelo celular?",
        answer: "Sim! Você pode desenhar sua assinatura ou rubrica diretamente na tela do celular com o dedo e posicionar em qualquer página do documento."
      },
      {
        question: "É seguro assinar contratos e documentos aqui?",
        answer: "Sim. O processamento é 100% local no seu navegador — seu PDF e sua assinatura nunca são enviados para servidores externos."
      }
    ]
  },
  {
    slug: "preencher-formulario-pdf",
    name: "Preencher Formulário PDF",
    shortDescription: "Preencha campos de formulários PDF e achate o arquivo contra edições.",
    fullDescription: "Preencha formulários interativos em PDF e faça o achatamento (flattening) para proteger o documento contra modificações posteriores por terceiros.",
    category: "desenvolvedor",
    keywords: ["preencher pdf", "formulario pdf online", "achatar pdf", "flatten pdf", "editar formulario pdf"],
    icon: "FileText",
    href: "/preencher-formulario-pdf",
    metaTitle: "Preencher e Achatar Formulários PDF Online | CrieGrátis",
    metaDescription: "Preencha campos interativos de formulários em PDF e achate (flatten) o documento para evitar alterações. 100% gratuito e privado.",
    h1: "Preencher Formulário PDF Online",
    badge: "Novo",
    usageSteps: [
      "Carregue seu formulário em formato PDF.",
      "Preencha os valores nos campos detectados automaticamente.",
      "Ative a opção de achatar campos (flatten) para torná-los permanentes.",
      "Exporte e baixe o formulário preenchido com segurança."
    ],
    features: [
      "Detecção automática de campos AcroForm",
      "Opção de bloqueio definitivo (flatten) de respostas",
      "Suporte a preenchimento rápido em celulares e computadores",
      "Sem cadastro e sem envio de dados a servidores"
    ],
    faqs: [
      {
        question: "O que é achatar (flatten) um formulário PDF?",
        answer: "É o processo de fundir os campos de texto preenchidos na própria página do documento, transformando formulários editáveis em texto fixo protegido."
      }
    ]
  },
  {
    slug: "censurar-pdf",
    name: "Censurar e Redigir PDF",
    shortDescription: "Aplique tarjas pretas sobre CPFs, dados bancários e nomes em PDFs.",
    fullDescription: "Cubra informações sensíveis e gere um novo PDF com páginas convertidas em imagens, sem a camada de texto original. Confira cada tarja antes de compartilhar.",
    category: "desenvolvedor",
    keywords: ["censurar pdf", "tarja preta pdf", "redigir pdf", "ocultar dados pdf", "proteger dados sensiveis pdf"],
    icon: "EyeOff",
    href: "/censurar-pdf",
    metaTitle: "Censurar PDF Online Grátis — Tarja Preta para Ocultar Dados",
    metaDescription: "Oculte CPFs, nomes e dados sensíveis em PDFs com tarja preta grátis. Exporta páginas sem camada de texto para ninguém copiar o conteúdo oculto.",
    h1: "Censurar PDF Online Grátis (Tarja Preta)",
    badge: "Novo",
    usageSteps: [
      "Envie o arquivo PDF que contém dados confidenciais.",
      "Adicione tarjas pretas ou brancas ajustando tamanho e posição.",
      "Escolha a página específica onde cada informação deve ser ocultada.",
      "Clique em 'Aplicar Censura e Salvar' para baixar o PDF protegido."
    ],
    features: [
      "Novo PDF com páginas convertidas em imagens",
      "Suporte a múltiplas tarjas por página",
      "Cores preta e branca para combinar com o fundo do documento",
      "Processamento no navegador, sem envio do documento"
    ],
    faqs: [
      {
        question: "Alguém consegue remover a tarja preta depois?",
        answer: "O PDF exportado não inclui a camada de texto original. Ainda assim, confira visualmente todas as páginas e evite compartilhar o arquivo original."
      },
      {
        question: "É seguro censurar documentos com CPF e dados bancários aqui?",
        answer: "Sim. Tudo é processado localmente no seu navegador — o arquivo não é enviado para nenhum servidor."
      }
    ]
  },
  {
    slug: "ocr-pdf",
    name: "Extrair Texto de PDF",
    shortDescription: "Extraia textos de arquivos PDF e documentos no navegador.",
    fullDescription: "Extraia o conteúdo textual de arquivos PDF de forma rápida e precisa. Copie o texto completo com 1 clique ou faça download de um arquivo .TXT organizado.",
    category: "desenvolvedor",
    keywords: ["extrair texto pdf", "pdf para texto", "converter pdf em txt", "copiar texto de pdf"],
    icon: "FileCode",
    href: "/ocr-pdf",
    metaTitle: "Extrair Texto de PDF Online Grátis | CrieGrátis",
    metaDescription: "Extraia todo o texto de documentos PDF com velocidade e precisão no seu navegador. Copie ou baixe o conteúdo em TXT sem limites.",
    h1: "Extrair Texto de PDF",
    badge: "Novo",
    usageSteps: [
      "Carregue o arquivo PDF que você deseja ler.",
      "A ferramenta analisa e extrai todos os fluxos de texto na memória.",
      "Edite ou revise o texto na área de visualização integrada.",
      "Copie para a área de transferência ou baixe como arquivo .TXT."
    ],
    features: [
      "Extração ultrarrápida no próprio computador",
      "Contagem em tempo real de palavras e caracteres",
      "Editor integrado para ajuste imediato do texto",
      "Download direto em arquivo .TXT"
    ],
    faqs: [
      {
        question: "Funciona com PDFs digitalizados ou imagens?",
        answer: "Não. A ferramenta extrai a camada de texto existente no PDF. Páginas que são apenas imagens precisam de reconhecimento óptico de caracteres (OCR), que não está disponível aqui."
      }
    ]
  },
  {
    slug: "comparar-pdf",
    name: "Comparar PDFs Lado a Lado",
    shortDescription: "Compare duas versões de um PDF e identifique alterações.",
    fullDescription: "Ferramenta essencial para advogados, engenheiros e revisores. Compare dois arquivos PDF (Versão A e Versão B), analise contagem de páginas, tamanho e metadados estruturais.",
    category: "desenvolvedor",
    keywords: ["comparar pdf", "pdf diff", "diferença entre pdfs", "comparador de contratos pdf", "comparar duas versoes pdf"],
    icon: "GitCompare",
    href: "/comparar-pdf",
    metaTitle: "Comparar Dois PDFs Online Grátis Lado a Lado (Sem Cadastro)",
    metaDescription: "Compare duas versões de um PDF grátis e descubra diferenças de páginas, tamanho e estrutura em segundos, sem enviar arquivos para servidores.",
    h1: "Comparar Arquivos PDF Online",
    badge: "Novo",
    usageSteps: [
      "Carregue o primeiro arquivo PDF (Versão Original A).",
      "Carregue o segundo arquivo PDF (Nova Versão B).",
      "Consulte o relatório estrutural comparando páginas, peso e títulos.",
      "Verifique instantaneamente se os arquivos são idênticos ou foram alterados."
    ],
    features: [
      "Análise comparativa em tempo real",
      "Detecção de diferenças no número de páginas e tamanho",
      "Inspeção de títulos e autores originais",
      "Segurança total para minutas e documentos confidenciais"
    ],
    faqs: [
      {
        question: "Posso comparar contratos sigilosos?",
        answer: "Sim! Como o comparador roda 100% no seu dispositivo, nenhuma página de contrato é transmitida pela internet."
      }
    ]
  },
  {
    slug: "pdf-preto-e-branco",
    name: "Converter PDF para Preto e Branco",
    shortDescription: "Transforme PDFs coloridos em escala de cinza para economizar tinta.",
    fullDescription: "Converta documentos PDF coloridos em tons de cinza ou monocromático de alto contraste. Reduza o gasto de tinta de impressora e padronize arquivos para tribunais e cartórios.",
    category: "desenvolvedor",
    keywords: ["pdf preto e branco", "pdf escala de cinza", "grayscale pdf", "converter pdf para pb", "economizar tinta pdf"],
    icon: "Printer",
    href: "/pdf-preto-e-branco",
    metaTitle: "Converter PDF para Preto e Branco Online Grátis | CrieGrátis",
    metaDescription: "Converta PDFs coloridos para escala de cinza e preto e branco. Economize tinta de impressão e gere arquivos leves sem enviar dados para a nuvem.",
    h1: "Converter PDF para Preto e Branco",
    badge: "Novo",
    usageSteps: [
      "Selecione o arquivo PDF colorido que deseja converter.",
      "Escolha entre o perfil de escala de cinza padrão ou alto contraste.",
      "Clique em 'Converter para Preto & Branco'.",
      "Baixe seu novo PDF monocromático otimizado."
    ],
    features: [
      "Dois perfis de contraste para impressão ou leitura digital",
      "Mantém a nitidez perfeita de textos e vetores",
      "Economia expressiva de cartuchos e toners de impressora",
      "Processamento local via WebAssembly sem filas"
    ],
    faqs: [
      {
        question: "Por que converter um PDF para escala de cinza?",
        answer: "Economiza tinta colorida na impressão, reduz o peso do documento e atende às exigências de sistemas públicos que exigem peças em preto e branco."
      }
    ]
  },
  {
    slug: "cortar-pdf",
    name: "Cortar Margens de PDF",
    shortDescription: "Remova bordas e margens brancas excessivas de páginas PDF.",
    fullDescription: "Ajuste e corte margens de documentos PDF para facilitar a leitura em smartphones, tablets e leitores digitais como o Kindle, eliminando espaços vazios desnecessários.",
    category: "desenvolvedor",
    keywords: ["cortar pdf", "crop pdf", "cortar margem pdf", "remover bordas pdf", "ajustar pagina pdf"],
    icon: "Crop",
    href: "/cortar-pdf",
    metaTitle: "Cortar Margens de PDF Online Grátis | CrieGrátis",
    metaDescription: "Remova margens brancas e corte bordas de páginas PDF online. Ideal para ler em tablets e Kindles. 100% gratuito e processado no navegador.",
    h1: "Cortar Margens de PDF Online",
    badge: "Novo",
    usageSteps: [
      "Faça upload do documento PDF que deseja recortar.",
      "Defina as margens em pontos a serem cortadas (topo, base, laterais).",
      "Clique em 'Cortar Margens de Todas as Páginas'.",
      "Faça o download do PDF com área de leitura maximizada."
    ],
    features: [
      "Ajuste milimétrico de margens superior, inferior e laterais",
      "Aplica o recorte em todas as páginas simultaneamente",
      "Sem perda de qualidade vetorial ou das fontes",
      "Execução 100% client-side"
    ],
    faqs: [
      {
        question: "O texto original perde qualidade ao ser recortado?",
        answer: "Não. A ferramenta apenas reajusta a caixa visível (CropBox) da página, preservando a resolução nativa e a nitidez das fontes."
      }
    ]
  },
  {
    slug: "folha-timbrada-pdf",
    name: "Folha Timbrada / Sobrepor PDF",
    shortDescription: "Aplique cabeçalho e papel timbrado corporativo sobre páginas de PDF.",
    fullDescription: "Sobreponha papel timbrado com seu logotipo, cabeçalho e rodapé oficial em todas as páginas de propostas comerciais, orçamentos e relatórios em PDF com 1 clique.",
    category: "desenvolvedor",
    keywords: ["folha timbrada pdf", "papel timbrado pdf", "sobrepor pdf", "carimbar pdf", "adicionar cabecalho pdf", "colocar logo em pdf", "marca d agua pdf"],
    icon: "Layers",
    href: "/folha-timbrada-pdf",
    metaTitle: "Papel Timbrado em PDF Online Grátis — Colocar Logo e Cabeçalho",
    metaDescription: "Coloque papel timbrado ou logotipo (PNG, JPG, PDF) em todas as páginas do seu PDF grátis. Pré-visualização em tempo real, sem marca d'água.",
    h1: "Colocar Papel Timbrado ou Logo em PDF Grátis",
    badge: "Atualizado",
    usageSteps: [
      "Selecione o documento base (relatório, contrato ou proposta em PDF).",
      "Envie o arquivo timbrado em PDF ou a imagem do seu logotipo (PNG transparente, JPG, WebP).",
      "Personalize a posição, dimensões, opacidade e clique em 'Aplicar'.",
      "Confira a pré-visualização em tempo real e baixe seu documento corporativo pronto para envio."
    ],
    features: [
      "Suporte a folhas timbradas em PDF ou logotipos em imagem (PNG transparente, JPG, WebP)",
      "Pré-visualizador interativo do PDF gerado em tempo real",
      "Posicionamento flexível (cabeçalho, rodapé ou marca d'água centralizada com transparência)",
      "Processamento 100% privado no navegador sem envio de arquivos para a nuvem"
    ],
    faqs: [
      {
        question: "Posso usar a mesma folha timbrada ou logotipo em documentos com muitas páginas?",
        answer: "Sim! A folha timbrada ou logotipo é aplicado com precisão em todas as páginas ou apenas na primeira página, conforme você configurar."
      },
      {
        question: "Posso usar uma imagem PNG com fundo transparente?",
        answer: "Sim! O sistema preserva a transparência total de arquivos PNG, permitindo posicionar sua logomarca no cabeçalho ou como marca d'água suave no centro da página."
      }
    ]
  },
  {
    slug: "metadados-pdf",
    name: "Visualizador e Limpador de Metadados PDF",
    shortDescription: "Inspecione e remova metadados ocultos de arquivos PDF.",
    fullDescription: "Examine e remova dados ocultos de documentos PDF (autor original, software utilizado, data de criação, título e produtor) garantindo privacidade total antes do compartilhamento público.",
    category: "desenvolvedor",
    keywords: ["metadados pdf", "limpar metadados pdf", "remover autor pdf", "ver metadados pdf", "anonimizar pdf"],
    icon: "Shield",
    href: "/metadados-pdf",
    metaTitle: "Ver e Limpar Metadados de PDF Online Grátis | CrieGrátis",
    metaDescription: "Inspecione e remova títulos, nomes de autores e rastros de softwares de arquivos PDF. Anonimize seus documentos com segurança no navegador.",
    h1: "Visualizador e Limpador de Metadados PDF",
    badge: "Novo",
    usageSteps: [
      "Carregue o arquivo PDF para inspecionar seus metadados.",
      "Visualize as informações de autor, software de criação e datas registradas.",
      "Altere os campos que desejar ou clique em 'Limpar Todos os Rastros'.",
      "Salve e baixe seu PDF higienizado e anônimo."
    ],
    features: [
      "Inspeção completa de propriedades e dados XMP/Info",
      "Opção de limpeza em lote de todos os identificadores em 1 clique",
      "Permite alterar autor, título e palavras-chave",
      "Processado inteiramente no navegador para privacidade garantida"
    ],
    faqs: [
      {
        question: "Por que é importante limpar metadados de PDFs?",
        answer: "Arquivos PDF gravam automaticamente o nome do usuário do computador, caminho de pastas e programa utilizado. Limpá-los evita vazamentos de informações corporativas ou pessoais."
      }
    ]
  },
  {
    slug: "foto-3x4",
    name: "Criador de Foto 3x4 para Documentos",
    shortDescription: "Enquadre selfies e fotos com guia biométrica e gere folha 10x15 pronta para imprimir.",
    fullDescription: "Enquadre sua foto na proporção 3x4 e gere uma folha PDF de 10x15cm com 6 fotos para imprimir em tamanho real. Confirme os requisitos do documento com o órgão responsável.",
    category: "imagens",
    keywords: ["foto 3x4", "foto 3x4 online", "foto documento rg", "folha 10x15 foto 3x4", "como fazer foto 3x4"],
    icon: "User",
    href: "/foto-3x4",
    metaTitle: "Foto 3x4 Online Grátis — Fazer pelo Celular e Imprimir (10x15 e A4)",
    metaDescription: "Faça sua foto 3x4 grátis pelo celular em segundos! Enquadre com guia biométrica e baixe a foto individual ou folha 10x15 com 6 fotos pronta para imprimir.",
    h1: "Fazer Foto 3x4 Online Grátis",
    badge: "Novo",
    usageSteps: [
      "Envie uma selfie ou foto com boa iluminação.",
      "Ajuste os controles de zoom e posição alinhando os olhos com as guias biométricas.",
      "Use uma foto com fundo adequado ao documento desejado.",
      "Gere a folha PDF 10x15cm com 6 fotos 3x4 e imprima em tamanho real."
    ],
    features: [
      "Guia biométrica pontilhada para alinhamento dos olhos e queixo",
      "Geração de folha 10x15cm padrão com 6 fotos 3x4 com linhas de corte",
      "Opção de exportar foto 3x4 individual para cadastros online",
      "Folha PDF com tamanho físico de 10x15cm"
    ],
    faqs: [
      {
        question: "Qual o tamanho exato de uma foto 3x4 em pixels?",
        answer: "No padrão profissional de 300 DPI para impressão nítida, a foto 3x4 possui 354 x 472 pixels."
      },
      {
        question: "Como imprimir a folha 10x15 com 6 fotos 3x4 no tamanho certo?",
        answer: "Ao imprimir o PDF gerado, selecione a opção 'Tamanho Real' ou 'Escala 100%' nas configurações da impressora ou leve o arquivo a uma loja de revelação fotográfica no formato 10x15 cm."
      },
      {
        question: "Posso fazer foto 3x4 usando uma selfie do celular?",
        answer: "Sim! Tire uma selfie em um local bem iluminado, de frente para a câmera e com fundo neutro (parede clara). Depois, use as guias na tela para alinhar os olhos e o queixo."
      }
    ]
  },
  {
    slug: "inverter-cores-imagem",
    name: "Inverter Cores de Imagem (Negativo)",
    shortDescription: "Inverta cores de fotos ou transforme fundos escuros em claros para impressão.",
    fullDescription: "Inverta as cores de imagens instantaneamente. Revele filmes e negativos de fotos analógicas ou inverta esquemas e plantas de fundo preto para economizar tinta ao imprimir.",
    category: "imagens",
    keywords: ["inverter cores", "negativo de foto", "foto negativa para positiva", "inverter cores imagem online", "reverter cores"],
    icon: "Sliders",
    href: "/inverter-cores-imagem",
    metaTitle: "Inverter Cores de Imagem Online Grátis - Negativo para Positivo | CrieGrátis",
    metaDescription: "Inverta as cores de qualquer foto no navegador. Transforme negativos em fotos positivas ou inverta diagramas para impressão econômica.",
    h1: "Inverter Cores de Imagem Online",
    badge: "Novo",
    usageSteps: [
      "Selecione a foto ou imagem com negativo a ser invertida.",
      "Escolha o modo de inversão: todas as cores (negativo RGB) ou luminosidade.",
      "Visualize o resultado transformado em tempo real.",
      "Baixe a imagem invertida em alta qualidade."
    ],
    features: [
      "Manipulação direta de canais de cor RGB no Canvas",
      "Modo negativo fotográfico e modo inversão de luz preto/branco",
      "Pré-visualização lado a lado instantânea",
      "Download em resolução total sem compressão"
    ],
    faqs: [
      {
        question: "Como funciona a revelação de negativos antigos?",
        answer: "Basta fotografar o negativo antigo contra uma fonte de luz branca (ou tela de tablet) e carregar a foto aqui: as cores serão invertidas restaurando a imagem positiva original."
      }
    ]
  },
  {
    slug: "ajustar-foto",
    name: "Ajuste de Brilho, Contraste e Nitidez",
    shortDescription: "Melhore a iluminação e aplique nitidez em fotos desbotadas ou escuras.",
    fullDescription: "Editor fotográfico rápido e leve no navegador. Ajuste brilho, contraste, saturação de cores e aplique filtro de nitidez (unsharp mask) para recuperar fotos apagadas.",
    category: "imagens",
    keywords: ["ajustar foto", "aumentar nitidez foto", "clarear foto escura", "aumentar contraste", "editor de foto online"],
    icon: "Sliders",
    href: "/ajustar-foto",
    metaTitle: "Ajuste de Brilho, Contraste e Nitidez de Fotos | CrieGrátis",
    metaDescription: "Ajuste brilho, contraste, cores e nitidez de suas fotos online e grátis. Melhore fotos escuras em tempo real direto no seu navegador.",
    h1: "Ajuste de Brilho, Contraste e Nitidez",
    badge: "Novo",
    usageSteps: [
      "Envie a foto que você deseja retocar.",
      "Mova os controles deslizantes de brilho, contraste, saturação e nitidez.",
      "Acompanhe o resultado renderizado a 60 FPS na tela.",
      "Clique em 'Baixar Foto' para salvar a imagem tratada."
    ],
    features: [
      "Controle fino de exposição e nitidez em tempo real",
      "Filtro de convolução Unsharp Mask para recuperar detalhes desfocados",
      "Sem perda de fidelidade ou marca d'água",
      "Privacidade absoluta sem envio de fotos para a nuvem"
    ],
    faqs: [
      {
        question: "O ajuste de nitidez melhora fotos borradas?",
        answer: "Sim! O algoritmo Unsharp Mask realça as bordas e contornos dos objetos, trazendo maior definição visual a fotos com foco suave."
      }
    ]
  },
  {
    slug: "mockup-dispositivos",
    name: "Gerador de Mockup de Telas e Dispositivos",
    shortDescription: "Emoldure prints e fotos em smartphones e janelas de navegadores elegantes.",
    fullDescription: "Crie mockups profissionais para portfólios, apresentações e redes sociais. Encaixe seus prints de tela dentro de molduras de smartphones modernos ou janelas minimalistas de navegador com sombras suaves e gradientes.",
    category: "imagens",
    keywords: ["gerador mockup", "mockup iphone", "mockup navegador", "mockup telas gratis", "device mockup generator"],
    icon: "Globe",
    href: "/mockup-dispositivos",
    metaTitle: "Gerador de Mockup de Dispositivos Online Grátis | CrieGrátis",
    metaDescription: "Crie mockups incríveis de celulares e navegadores para suas fotos e prints. Adicione fundos modernos e sombras elegantes em 1 clique.",
    h1: "Gerador de Mockup de Dispositivos Online",
    badge: "Novo",
    usageSteps: [
      "Envie o print da tela do seu app ou site.",
      "Selecione o dispositivo desejado: Janela de Navegador ou Smartphone.",
      "Escolha o estilo de cenário de fundo (gradientes modernos ou PNG transparente).",
      "Baixe a imagem final em alta resolução pronta para divulgar."
    ],
    features: [
      "Molduras elegantes de navegador com botões e barra de URL",
      "Moldura de celular moderno com Dynamic Island e acabamento metálico",
      "Fundos gradientes contemporâneos e suporte a transparência",
      "Exportação em PNG cristalino para apresentações"
    ],
    faqs: [
      {
        question: "Posso exportar o mockup com fundo transparente?",
        answer: "Sim! Basta selecionar a opção 'Transparente (PNG)' para sobrepor seu mockup em qualquer slide ou design no Canva/Photoshop."
      }
    ]
  },
  {
    slug: "colagem-de-fotos",
    name: "Criador de Colagem de Fotos",
    shortDescription: "Monte colagens e grades com 2, 3 ou 4 fotos lado a lado.",
    fullDescription: "Junte várias fotos em uma só imagem com facilidade. Escolha entre modelos lado a lado, verticais, trípticos e grade 2x2 com controle de espaçamento e cantos arredondados.",
    category: "imagens",
    keywords: ["colagem de fotos", "juntar fotos", "grade de fotos", "foto lado a lado", "montagem de fotos"],
    icon: "Grid",
    href: "/colagem-de-fotos",
    metaTitle: "Criador de Colagem de Fotos Online Grátis | CrieGrátis",
    metaDescription: "Faça montagens e colagens com 2, 3 ou 4 fotos online e grátis. Ajuste espaçamentos e cantos arredondados no seu navegador.",
    h1: "Criador de Colagem de Fotos Online",
    badge: "Novo",
    usageSteps: [
      "Selecione de 2 a 4 imagens para compor sua montagem.",
      "Escolha o modelo de grade desejado (lado a lado, vertical, 3 fotos ou 2x2).",
      "Personalize o espaçamento entre as imagens e o raio dos cantos.",
      "Baixe sua colagem finalizada em alta definição."
    ],
    features: [
      "Enquadramento automático proporcional de cada foto",
      "Espaçamento e bordas arredondadas customizáveis",
      "Cores de fundo personalizadas para a moldura",
      "Sem marcas d'água e sem necessidade de cadastro"
    ],
    faqs: [
      {
        question: "As fotos perdem qualidade na colagem?",
        answer: "Não. A ferramenta gera um canvas em alta definição (1200x900px ou superior) preservando a nitidez de cada foto original."
      }
    ]
  },
  {
    slug: "paleta-de-cores-imagem",
    name: "Extrator de Paleta de Cores de Imagem",
    shortDescription: "Descubra e copie as cores dominantes de qualquer foto com códigos HEX e CSS.",
    fullDescription: "Analise qualquer imagem e descubra sua paleta de cores dominante. Copie códigos de cores em HEX e RGB com um clique e exporte variáveis CSS prontas para projetos de design e web.",
    category: "imagens",
    keywords: ["paleta de cores imagem", "extrair cores da foto", "color palette extractor", "pegar cores de imagem", "hex da foto"],
    icon: "Palette",
    href: "/paleta-de-cores-imagem",
    metaTitle: "Extrator de Paleta de Cores de Fotos Online | CrieGrátis",
    metaDescription: "Extraia as cores principais de qualquer foto ou logotipo. Obtenha códigos HEX, RGB e variáveis CSS prontas no seu navegador.",
    h1: "Extrator de Paleta de Cores de Imagem",
    badge: "Novo",
    usageSteps: [
      "Envie a foto, paisagem ou logotipo que deseja analisar.",
      "O algoritmo quantiza e identifica as 6 cores predominantes.",
      "Clique em qualquer amostra para copiar o código HEX instantaneamente.",
      "Copie as variáveis CSS prontas para colar na folha de estilos do seu site."
    ],
    features: [
      "Algoritmo de quantização e agrupamento de cores ultrarrápido",
      "Cartões visuais com amostras, códigos HEX e RGB",
      "Geração automática de variáveis CSS (:root)",
      "Copiar com 1 clique para a área de transferência"
    ],
    faqs: [
      {
        question: "Como funciona a detecção das cores?",
        answer: "A ferramenta analisa os pixels da imagem no Canvas do seu navegador e agrupa as tonalidades mais frequentes em níveis representativos."
      }
    ]
  },
  {
    slug: "remover-exif",
    name: "Remover Dados EXIF e Localização de Fotos",
    shortDescription: "Apague GPS, modelo do celular e data de fotos antes de publicar.",
    fullDescription: "Proteja sua privacidade e anonimize suas fotos. Limpe coordenadas de GPS, modelo da câmera ou smartphone, datas de captura e perfis de cor antes de postar imagens em classificados ou redes sociais.",
    category: "imagens",
    keywords: ["remover exif", "apagar gps de foto", "limpar metadados foto", "privacidade foto", "remover dados de foto"],
    icon: "Shield",
    href: "/remover-exif",
    metaTitle: "Remover Dados EXIF e GPS de Fotos Online | CrieGrátis",
    metaDescription: "Apague coordenadas de GPS, modelo do celular e data de fotos online e grátis. Anonimize suas imagens antes de compartilhar na internet.",
    h1: "Remover Dados EXIF e Localização de Fotos",
    badge: "Novo",
    usageSteps: [
      "Faça upload da foto que deseja anonimizar.",
      "A ferramenta recria a matriz de pixels descartando blocos EXIF sensíveis.",
      "Confira os alertas de localização GPS e dados ocultados.",
      "Baixe a nova foto 100% limpa e segura."
    ],
    features: [
      "Eliminação completa de rastreamento por geolocalização GPS",
      "Remove modelo da câmera, abertura, ISO e timestamp",
      "Mantém resolução e fidelidade visual originais",
      "Processamento estritamente local no seu computador ou celular"
    ],
    faqs: [
      {
        question: "Por que devo remover o EXIF antes de vender produtos online?",
        answer: "Fotos tiradas em casa com smartphones contêm a latitude e longitude exatas de onde você mora. Limpar o EXIF protege sua residência e família contra rastreamento de terceiros."
      }
    ]
  },
  {
    slug: "pixel-art",
    name: "Conversor de Imagem para Pixel Art",
    shortDescription: "Transforme fotos em ilustrações retrô 8-bit com controle de blocos.",
    fullDescription: "Converta qualquer foto em uma arte estilo retrô 8-bit ou arcade vintage. Ajuste o tamanho dos blocos de pixels e limite os níveis de cores para criar avatares e ilustrações nostálgicas.",
    category: "imagens",
    keywords: ["pixel art", "converter foto para pixel art", "efeito 8 bit foto", "foto estilo videogame", "pixelar imagem"],
    icon: "Gamepad2",
    href: "/pixel-art",
    metaTitle: "Conversor de Foto para Pixel Art 8-Bit Online | CrieGrátis",
    metaDescription: "Transforme fotos em pixel art retrô e estilo videogame 8-bit online e grátis. Controle tamanho de pixels e paletas arcade no seu navegador.",
    h1: "Conversor de Imagem para Pixel Art",
    badge: "Novo",
    usageSteps: [
      "Selecione uma foto, avatar ou desenho.",
      "Ajuste o controle de 'Tamanho do Pixel' para definir o nível de blocos retrô.",
      "Escolha a paleta de cores (GameBoy 4 níveis, NES 8-bit ou Arcade).",
      "Faça o download do seu Pixel Art em formato PNG cristalino."
    ],
    features: [
      "Downsampling e upscaling com interpolação desativada para blocos perfeitos",
      "Filtro de posterização para simular consoles clássicos",
      "Pré-visualização dinâmica a 60 FPS",
      "Exportação em PNG nítido sem borrões"
    ],
    faqs: [
      {
        question: "Quais fotos funcionam melhor no efeito Pixel Art?",
        answer: "Retratos com bom contraste, fotos de bichos de estimação e paisagens com cores distintas geram os resultados mais impressionantes."
      }
    ]
  },
  {
    slug: "grade-instagram",
    name: "Divisor de Grid e Carrossel para Instagram",
    shortDescription: "Divida fotos em carrossel contínuo de 3 partes ou grade 3x3 de feed.",
    fullDescription: "Crie carrosséis panorâmicos contínuos e grades de fotos gigantes para o feed do Instagram. Fatie qualquer foto em 3 partes perfeitas ou 9 quadrados (grid 3x3) com numeração da ordem de postagem.",
    category: "imagens",
    keywords: ["grade instagram", "cortar foto carrossel instagram", "grid 3x3 instagram", "dividir foto instagram", "fatiar foto"],
    icon: "Grid3X3",
    href: "/grade-instagram",
    metaTitle: "Divisor de Foto para Grid e Carrossel do Instagram | CrieGrátis",
    metaDescription: "Fatie fotos panorâmicas em carrossel contínuo ou grade 3x3 para o feed do Instagram. Grátis, sem limites e com download em alta qualidade.",
    h1: "Divisor de Grid e Carrossel para Instagram",
    badge: "Novo",
    usageSteps: [
      "Envie a foto panorâmica ou imagem do seu feed.",
      "Selecione o formato desejado: Carrossel Infinito (3 partes) ou Grade 3x3 (9 quadrados).",
      "Acompanhe a ordem numerada recomendada para publicação.",
      "Baixe cada fatia individualmente ou use o botão 'Baixar Todas as Fatias'."
    ],
    features: [
      "Cálculo matemático exato de proporções para o feed do Instagram",
      "Fatias numeradas na sequência correta de postagem",
      "Botão de download de todas as fatias em sequência rápida",
      "Preserva a resolução máxima original sem perda de qualidade"
    ],
    faqs: [
      {
        question: "Em qual ordem devo postar a grade 3x3 no Instagram?",
        answer: "Poste da última fatia (#9) para a primeira (#1). Assim, à medida que você publica no Instagram, a foto gigante se forma perfeitamente na visualização do seu perfil."
      }
    ]
  },
  {
    slug: "efeito-tilt-shift",
    name: "Gerador de Efeito Tilt-Shift (Miniatura)",
    shortDescription: "Simule lentes tilt-shift e transforme fotos reais em maquetes em miniatura.",
    fullDescription: "Aplique o clássico efeito fotográfico de lente Tilt-Shift com foco seletivo horizontal e desfoque gradiente superior e inferior, criando a ilusão ótica de maquetes e cenários em miniatura.",
    category: "imagens",
    keywords: ["tilt shift", "efeito miniatura", "lente tilt shift", "efeito maquete foto", "foco seletivo foto"],
    icon: "Focus",
    href: "/efeito-tilt-shift",
    metaTitle: "Gerador de Efeito Tilt-Shift (Miniatura) Online | CrieGrátis",
    metaDescription: "Transforme fotos aéreas e paisagens urbanas em miniaturas com efeito de lente Tilt-Shift. Ajuste faixa de foco e desfoque no navegador.",
    h1: "Gerador de Efeito Tilt-Shift (Miniatura)",
    badge: "Novo",
    usageSteps: [
      "Carregue uma foto (preferencialmente tirada de um ângulo alto ou vista aérea).",
      "Ajuste a posição vertical e a largura da faixa de foco nítida.",
      "Ajuste a intensidade do desfoque (blur) e a saturação de cor.",
      "Baixe sua foto com a fantástica ilusão de miniatura em alta resolução."
    ],
    features: [
      "Máscara de gradiente óptico com transição suave e realista",
      "Reforço automático de saturação característico de brinquedos e dioramas",
      "Ajuste em tempo real de altura e largura do foco",
      "Download em resolução total sem marcas d'água"
    ],
    faqs: [
      {
        question: "Por que as fotos parecem brinquedos no efeito Tilt-Shift?",
        answer: "Nosso cérebro associa uma profundidade de campo muito estreita a objetos minúsculos vistos de perto. Ao desfocar o topo e a base da foto, simulamos essa mesma ilusão ótica de macrofotografia."
      }
    ]
  },
  {
    slug: "juntar-frente-verso-documento",
    name: "Juntar Frente e Verso de Documento (RG/CNH)",
    shortDescription: "Coloque frente e verso do RG, CNH ou documento em uma única folha PDF ou JPG.",
    fullDescription: "Junte as fotos da frente e do verso do seu RG, CNH ou comprovante em uma única página A4 (PDF ou JPG) pronto para enviar em cadastros, bancos e faculdades.",
    category: "imagens",
    keywords: ["juntar frente e verso rg", "frente e verso cnh pdf", "juntar duas fotos em uma folha", "rg frente e verso pdf"],
    icon: "FileText",
    href: "/juntar-frente-verso-documento",
    metaTitle: "Juntar Frente e Verso de RG/CNH em 1 Folha (PDF ou JPG) Grátis",
    metaDescription: "Coloque frente e verso do seu RG ou CNH em uma única folha A4 (PDF ou JPG) grátis no navegador. Ideal para cadastros, bancos e faculdades.",
    h1: "Juntar Frente e Verso de Documento (RG/CNH)",
    badge: "Novo",
    usageSteps: [
      "Envie a foto da frente do documento (RG, CNH ou cartão).",
      "Envie a foto do verso do documento.",
      "Escolha entre disposição vertical ou lado a lado e o formato (PDF ou JPG).",
      "Clique em gerar e baixe o arquivo pronto."
    ],
    features: [
      "Exportação em PDF (A4) ou Imagem JPG",
      "Opção de layout um em cima do outro ou lado a lado",
      "Processamento 100% local — seus documentos não saem do aparelho"
    ],
    faqs: [
      {
        question: "É seguro juntar meu RG ou CNH aqui?",
        answer: "Sim. Todo o processamento acontece localmente no seu navegador; nenhuma imagem é enviada para servidores."
      }
    ]
  },
  {
    slug: "reduzir-pdf",
    name: "Reduzir Tamanho de PDF (Até 1MB / 2MB)",
    shortDescription: "Comprima arquivos PDF grandes para caber no limite de portais, concursos e RH.",
    fullDescription: "Diminua o peso de arquivos PDF diretamente no navegador com metas prontas (até 1 MB, até 2 MB ou compressão máxima) para enviar em sistemas de governo, faculdades e e-mails.",
    category: "desenvolvedor",
    keywords: ["reduzir pdf", "comprimir pdf 1mb", "diminuir tamanho pdf", "compactar pdf online gratis"],
    icon: "Minimize2",
    href: "/reduzir-pdf",
    metaTitle: "Reduzir Tamanho de PDF Online Grátis (Até 1MB / 2MB)",
    metaDescription: "Comprima arquivos PDF grandes grátis direto no navegador para enviar em concursos, RH e portais com limite de tamanho.",
    h1: "Reduzir Tamanho de PDF Online Grátis",
    badge: "Novo",
    usageSteps: [
      "Selecione o arquivo PDF que deseja diminuir.",
      "Escolha a meta de compressão (Até 1 MB, Até 2 MB ou Máxima).",
      "Clique em 'Reduzir Tamanho do PDF' e baixe o arquivo otimizado."
    ],
    features: [
      "Metas práticas para limites de portais (1 MB e 2 MB)",
      "Comparativo de tamanho original vs. reduzido",
      "Sigilo total: o PDF não sai do seu computador ou celular"
    ],
    faqs: [
      {
        question: "O PDF reduzido funciona em portais de concurso e governo?",
        answer: "Sim, o arquivo final é um PDF padrão compatível com qualquer navegador ou sistema de upload."
      }
    ]
  },
  {
    slug: "foto-passaporte-visto",
    name: "Foto para Passaporte, Visto e OAB",
    shortDescription: "Enquadre fotos nos padrões 5x5 cm (Visto EUA), 35x45 mm (Passaporte/Schengen) e 5x7 cm.",
    fullDescription: "Crie fotos biométricas para passaporte, visto americano (5x5 cm), espaço Schengen (35x45 mm) e OAB/conselhos (5x7 cm) com folha 10x15 pronta para imprimir.",
    category: "imagens",
    keywords: ["foto passaporte", "foto 5x5 visto eua", "foto 35x45mm", "foto 5x7 oab", "foto visto americano gratis"],
    icon: "User",
    href: "/foto-passaporte-visto",
    metaTitle: "Foto para Passaporte, Visto EUA (5x5) e OAB (5x7) Grátis",
    metaDescription: "Faça foto para passaporte (35x45mm), visto americano (5x5cm) ou OAB (5x7cm) grátis online. Baixe em JPG ou folha 10x15 PDF.",
    h1: "Foto para Passaporte, Visto e OAB Online Grátis",
    badge: "Novo",
    usageSteps: [
      "Envie uma foto bem iluminada com fundo branco/neutro.",
      "Escolha o padrão desejado (5x5 cm, 35x45 mm ou 5x7 cm).",
      "Alinhe o rosto na guia biométrica e baixe em JPG ou folha 10x15 PDF."
    ],
    features: [
      "Padrões oficiais: 5x5 cm, 35x45 mm e 5x7 cm",
      "Guia biométrica para alinhamento do rosto",
      "Exportação em JPG individual ou folha 10x15 cm em PDF"
    ],
    faqs: [
      {
        question: "Qual tamanho escolher para Visto Americano (EUA)?",
        answer: "O padrão exigido para o visto americano é 5x5 cm (600x600 pixels) com fundo branco."
      }
    ]
  },
  {
    slug: "gerador-orcamento-pdf",
    name: "Gerador de Orçamento em PDF",
    shortDescription: "Crie orçamentos e propostas comerciais em PDF prontos para enviar no WhatsApp.",
    fullDescription: "Monte orçamentos profissionais em PDF em segundos: adicione seus dados, cliente, itens com quantidade e valor, e baixe o documento pronto para enviar.",
    category: "desenvolvedor",
    keywords: ["gerador de orcamento pdf", "fazer orcamento online gratis", "modelo orcamento pdf", "proposta comercial pdf"],
    icon: "FileText",
    href: "/gerador-orcamento-pdf",
    metaTitle: "Gerador de Orçamento Online Grátis em PDF (Pronto para WhatsApp)",
    metaDescription: "Crie orçamentos e propostas comerciais em PDF grátis e sem cadastro. Adicione itens, valores, validade e baixe na hora.",
    h1: "Gerador de Orçamento Online Grátis em PDF",
    badge: "Novo",
    usageSteps: [
      "Preencha os dados da sua empresa/nome e do cliente.",
      "Adicione os itens ou serviços com quantidade e valor unitário.",
      "Clique em 'Baixar Orçamento em PDF' para salvar e enviar."
    ],
    features: [
      "Cálculo automático do valor total em Reais (R$)",
      "Layout limpo em folha A4 pronto para imprimir ou enviar no WhatsApp",
      "Sem marca d'água e sem necessidade de login"
    ],
    faqs: [
      {
        question: "Posso gerar quantos orçamentos quiser?",
        answer: "Sim, o gerador é 100% gratuito e ilimitado."
      }
    ]
  },
  {
    slug: "gerador-recibo-declaracao-pdf",
    name: "Gerador de Recibo, Declaração e Procuração PDF",
    shortDescription: "Gere recibo simples, declaração de residência ou procuração particular em PDF grátis.",
    fullDescription: "Crie documentos rápidos em PDF pronto para imprimir ou assinar digitalmente: Recibo de Pagamento, Declaração de Residência e Procuração Simples.",
    category: "desenvolvedor",
    keywords: ["gerador de recibo pdf", "declaracao de residencia pdf", "procuracao simples pdf", "recibo online gratis"],
    icon: "FileText",
    href: "/gerador-recibo-declaracao-pdf",
    metaTitle: "Gerador de Recibo, Declaração de Residência e Procuração em PDF Grátis",
    metaDescription: "Gere recibo simples, declaração de residência ou procuração em PDF grátis no navegador. Pronto para imprimir ou assinar online.",
    h1: "Gerador de Recibo, Declaração e Procuração em PDF",
    badge: "Novo",
    usageSteps: [
      "Escolha o tipo de documento (Recibo, Declaração de Residência ou Procuração).",
      "Preencha os nomes, documentos e detalhes.",
      "Baixe o PDF pronto e, se precisar, assine digitalmente."
    ],
    features: [
      "3 modelos prontos em uma única ferramenta",
      "Formatação padrão A4 pronta para impressão",
      "Integração direta com a ferramenta de Assinar PDF Online"
    ],
    faqs: [
      {
        question: "Posso assinar o PDF gerado pelo celular?",
        answer: "Sim! Após baixar o PDF, você pode usar nossa ferramenta Assinar PDF Online para desenhar sua assinatura na tela."
      }
    ]
  },
  ...NEW_TOOLS,
];

export function getToolBySlug(slug: string): ToolInfo | undefined {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return undefined;
  if (tool.article) return tool;
  const extra = TOOL_ARTICLES[slug];
  return extra ? { ...tool, article: extra } : tool;
}

export function getToolsByCategory(category: string): ToolInfo[] {
  return TOOLS.filter((tool) => tool.category === category);
}

export function searchTools(query: string): ToolInfo[] {
  const q = query.toLowerCase().trim();
  if (!q) return TOOLS;

  return TOOLS.filter((tool) => {
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.shortDescription.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });
}
