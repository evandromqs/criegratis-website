import type { ToolInfo } from "./tools";

type Draft = Omit<ToolInfo, "href" | "badge">;
const drafts: Draft[] = [
  {
    slug: "criar-papel-timbrado", name: "Criar Papel Timbrado com Logo", category: "imagens", icon: "FileText",
    shortDescription: "Crie uma folha A4 com logotipo e dados de contato.", fullDescription: "Monte um papel timbrado em PDF a partir do seu logotipo, nome e informações de contato, com prévia antes de baixar.",
    keywords: ["criar papel timbrado", "papel timbrado com logo", "folha timbrada pdf"], metaTitle: "Criar Papel Timbrado com Logo Online Grátis", metaDescription: "Crie papel timbrado A4 com logotipo, nome da empresa e dados de contato. Veja a prévia na hora e baixe o PDF grátis, sem precisar de cadastro.", h1: "Criar Papel Timbrado com Logo",
    usageSteps: ["Envie o logotipo e preencha o nome e contato.", "Confira a prévia da página A4.", "Baixe o papel timbrado em PDF."], features: ["Prévia A4", "Logotipo opcional", "Rodapé de contato", "PDF gerado no navegador"],
    faqs: [{ question: "Preciso ter um PDF pronto?", answer: "Não. Esta ferramenta cria uma folha nova. Se você já tem um documento, use a ferramenta de aplicar folha timbrada em PDF." }],
  },
  {
    slug: "numerar-paginas-pdf", name: "Numerar Páginas de PDF", category: "texto", icon: "FileText",
    shortDescription: "Adicione números no rodapé de todas as páginas.", fullDescription: "Numere páginas de um PDF com posição e número inicial configuráveis, preservando o conteúdo original.",
    keywords: ["numerar paginas pdf", "numero de pagina pdf", "adicionar numeros pdf"], metaTitle: "Numerar Páginas de PDF Online Grátis", metaDescription: "Adicione números de página ao PDF escolhendo a posição e o número inicial. O arquivo é processado no seu navegador e não é enviado a servidores.", h1: "Numerar Páginas de PDF",
    usageSteps: ["Escolha o PDF.", "Defina a posição e o número inicial.", "Gere e baixe o documento numerado."], features: ["Três posições no rodapé", "Número inicial ajustável", "Mantém as páginas originais", "Sem upload"],
    faqs: [{ question: "Posso começar a numeração em outro número?", answer: "Sim. Informe o número que deve aparecer na primeira página." }],
  },
  {
    slug: "marca-dagua-pdf", name: "Adicionar Marca d'Água em PDF", category: "texto", icon: "FileText",
    shortDescription: "Inclua texto semitransparente em todas as páginas.", fullDescription: "Coloque uma marca d'água textual em um PDF com tamanho, cor e transparência ajustáveis.",
    keywords: ["marca d agua pdf", "colocar marca d agua pdf", "pdf confidencial"], metaTitle: "Colocar Marca d'Água em PDF Online", metaDescription: "Adicione marca d'água de texto, como RASCUNHO ou CONFIDENCIAL, a todas as páginas de um PDF. Ajuste cor e opacidade e baixe o arquivo pronto.", h1: "Adicionar Marca d'Água em PDF",
    usageSteps: ["Selecione o PDF.", "Digite o texto e ajuste a aparência.", "Baixe a cópia com marca d'água."], features: ["Texto personalizado", "Cor e opacidade", "Todas as páginas", "Processamento local"],
    faqs: [{ question: "A marca d'água impede cópia?", answer: "Não. É uma identificação visual e não substitui proteção por senha ou controles de acesso." }],
  },
  {
    slug: "pdf-para-jpg", name: "Converter PDF para JPG ou PNG", category: "imagens", icon: "FileImage",
    shortDescription: "Salve páginas de PDF como imagens JPG ou PNG.", fullDescription: "Renderize páginas de um PDF como imagens, com escolha de formato e qualidade, para usar em apresentações ou compartilhamentos.",
    keywords: ["pdf para jpg", "pdf para png", "converter pdf em imagem", "salvar pagina pdf jpg"], metaTitle: "Converter PDF para JPG ou PNG Online Grátis", metaDescription: "Converta páginas de PDF em imagens JPG ou PNG no navegador. Escolha a página e a resolução e baixe o resultado sem cadastro e sem enviar o arquivo.", h1: "Converter PDF para JPG ou PNG",
    usageSteps: ["Carregue o PDF.", "Escolha página e formato.", "Converta e baixe a imagem."], features: ["JPG e PNG", "Página selecionável", "Qualidade ajustável", "Sem enviar o arquivo"],
    faqs: [{ question: "A imagem mantém texto selecionável?", answer: "Não. A página é transformada em pixels. Para manter texto editável, use o PDF original." }],
  },
  {
    slug: "adicionar-texto-pdf", name: "Adicionar Texto em PDF", category: "texto", icon: "Type",
    shortDescription: "Escreva sobre uma página de PDF sem campos de formulário.", fullDescription: "Insira uma anotação de texto em uma página de PDF, posicionando por medidas simples e conferindo o resultado.",
    keywords: ["adicionar texto pdf", "escrever em pdf", "preencher pdf sem formulario"], metaTitle: "Adicionar Texto em PDF Online Grátis", metaDescription: "Escreva sobre uma página de PDF que não tem campos preenchíveis. Ajuste posição e tamanho do texto, confira a prévia e baixe o arquivo atualizado.", h1: "Adicionar Texto em PDF",
    usageSteps: ["Selecione o PDF e a página.", "Escreva o texto e ajuste a posição.", "Baixe o PDF com a anotação."], features: ["Texto sobre PDF comum", "Tamanho e posição ajustáveis", "Página selecionável", "Sem upload"],
    faqs: [{ question: "Isso altera o texto original?", answer: "Não. A ferramenta acrescenta texto sobre a página; não substitui trechos existentes." }],
  },
  {
    slug: "ajustar-pdf-a4", name: "Ajustar PDF para A4", category: "texto", icon: "Scaling",
    shortDescription: "Centralize páginas de outro tamanho em folhas A4.", fullDescription: "Redimensione páginas de um PDF proporcionalmente para caber em folhas A4, com margens configuráveis.",
    keywords: ["pdf para a4", "ajustar pdf a4", "redimensionar pagina pdf"], metaTitle: "Ajustar Páginas de PDF para A4 Online", metaDescription: "Coloque as páginas de um PDF em formato A4 com escala proporcional e margens ajustáveis, sem distorcer o conteúdo, para imprimir sem cortes.", h1: "Ajustar PDF para A4",
    usageSteps: ["Selecione o PDF.", "Escolha a margem.", "Gere páginas A4 e baixe."], features: ["Escala proporcional", "Margens ajustáveis", "Conteúdo centralizado", "Sem upload"],
    faqs: [{ question: "O conteúdo fica distorcido?", answer: "Não. A página mantém suas proporções, podendo deixar espaços em branco nas bordas." }],
  },
  {
    slug: "foto-3x4-folha-a4", name: "Foto 3x4 para Imprimir em A4", category: "imagens", icon: "Image",
    shortDescription: "Monte uma folha A4 com várias fotos 3x4.", fullDescription: "Recorte uma foto na proporção 3x4 e monte uma folha A4 com cópias no tamanho físico correto para impressão.",
    keywords: ["foto 3x4 a4", "imprimir foto 3x4 em folha a4", "varias fotos 3x4 a4"], metaTitle: "Foto 3x4 em Folha A4 para Imprimir", metaDescription: "Monte uma folha A4 com várias fotos 3x4 cm no tamanho real. Ajuste o enquadramento, confira a prévia e baixe o PDF pronto para imprimir e recortar.", h1: "Foto 3x4 para Imprimir em A4",
    usageSteps: ["Escolha uma foto.", "Ajuste o enquadramento em 3x4.", "Baixe o PDF A4 e imprima em escala 100%."], features: ["Folha A4", "Várias cópias 3x4", "Prévia do corte", "PDF pronto para imprimir"],
    faqs: [{ question: "Como manter 3x4 cm na impressão?", answer: "Imprima em tamanho real ou escala 100%, sem a opção ajustar à página." }],
  },
  {
    slug: "foto-3x4-para-inscricao", name: "Preparar Foto 3x4 para Inscrição", category: "imagens", icon: "Image",
    shortDescription: "Exporte foto 3x4 digital dentro do limite em KB.", fullDescription: "Recorte uma foto em proporção 3x4 e ajuste a qualidade JPG para cumprir o limite de tamanho do formulário.",
    keywords: ["foto 3x4 200kb", "foto 3x4 inscricao", "reduzir foto 3x4 kb"], metaTitle: "Foto 3x4 Digital para Inscrição em KB", metaDescription: "Prepare uma foto 3x4 digital em JPG e ajuste o tamanho do arquivo ao limite em KB exigido pelo formulário de inscrição ou cadastro.", h1: "Preparar Foto 3x4 para Inscrição",
    usageSteps: ["Selecione a foto e informe o limite em KB.", "Confira o corte e o tamanho final.", "Baixe o JPG para enviar."], features: ["Corte 3x4", "Limite em KB", "Prévia", "Processamento local"],
    faqs: [{ question: "A ferramenta garante aceitação da foto?", answer: "Não. Confira também fundo, iluminação, enquadramento e regras específicas do órgão ou formulário." }],
  },
  {
    slug: "criar-assinatura-png", name: "Criar Assinatura em PNG Transparente", category: "imagens", icon: "PenTool",
    shortDescription: "Desenhe com mouse ou dedo e baixe PNG transparente.", fullDescription: "Crie uma imagem de assinatura manuscrita com fundo transparente para inserir em documentos e apresentações.",
    keywords: ["assinatura png transparente", "criar assinatura online", "desenhar assinatura png"], metaTitle: "Criar Assinatura PNG Transparente Online", metaDescription: "Desenhe sua assinatura com o mouse ou o dedo e baixe uma imagem PNG de fundo transparente para usar em documentos. Grátis, direto no navegador.", h1: "Criar Assinatura PNG Transparente",
    usageSteps: ["Desenhe no quadro com mouse ou dedo.", "Apague e refaça se necessário.", "Baixe a imagem PNG transparente."], features: ["Mouse e toque", "Fundo transparente", "Cor ajustável", "Download PNG"],
    faqs: [{ question: "É uma assinatura digital certificada?", answer: "Não. É uma imagem de assinatura manuscrita e não oferece certificado digital nem validação de identidade." }],
  },
  {
    slug: "documento-frente-verso-pdf", name: "Documento Frente e Verso na Mesma Folha", category: "imagens", icon: "Files",
    shortDescription: "Reúna fotos da frente e do verso em um PDF A4.", fullDescription: "Combine duas imagens de um documento em uma única folha A4, lado a lado ou empilhadas, para envio ou impressão.",
    keywords: ["rg frente e verso pdf", "documento frente verso mesma folha", "frente e verso pdf a4"], metaTitle: "RG Frente e Verso na Mesma Folha PDF", metaDescription: "Reúna as imagens da frente e do verso de um documento em uma página A4 e baixe o PDF. Tudo é feito no seu navegador, sem enviar arquivos.", h1: "Documento Frente e Verso em PDF",
    usageSteps: ["Envie uma imagem da frente e outra do verso.", "Escolha a disposição e confira a prévia.", "Baixe o PDF A4."], features: ["Uma folha A4", "Duas imagens", "Prévia antes de baixar", "Arquivos ficam no dispositivo"],
    faqs: [{ question: "O PDF substitui uma cópia autenticada?", answer: "Não. Verifique o formato e os requisitos pedidos por quem receberá o documento." }],
  },
  {
    "slug": "placa-pix-pdf",
    "name": "Gerador de Placa Pix em PDF",
    "category": "imagens",
    "icon": "QrCode",
    "shortDescription": "Crie uma placa Pix com QR Code pronta para imprimir.",
    "fullDescription": "Gere uma placa Pix personalizada em PDF A4 com o nome do recebedor, sua chave e um QR Code em três temas de cor, pronta para imprimir e colocar no balcão. Tudo é feito no seu navegador, sem cadastro.",
    "keywords": [
      "placa pix pdf",
      "gerador placa pix imprimir",
      "qr code pix balcao",
      "placa pix para imprimir"
    ],
    "metaTitle": "Gerador de Placa Pix em PDF para Imprimir Grátis",
    "metaDescription": "Crie sua placa Pix com QR Code em PDF A4 e imprima para o balcão. Escolha o tema de cor, informe a chave e baixe sem cadastro, direto no navegador.",
    "h1": "Gerador de Placa Pix em PDF",
    "usageSteps": [
      "Digite o nome do estabelecimento ou do recebedor, do jeito que você quer que apareça na placa.",
      "Informe a chave Pix: CPF, CNPJ, e-mail, telefone ou chave aleatória.",
      "Escolha um dos três temas de cor (azul, verde ou preto) para combinar com a sua loja.",
      "Clique em baixar e abra o PDF para conferir se o nome e o QR Code estão corretos.",
      "Antes de imprimir, leia o QR Code com o aplicativo do seu banco e confirme o nome do recebedor.",
      "Imprima em tamanho real (100%) em folha A4 e deixe a placa em um lugar bem iluminado."
    ],
    "features": [
      "QR Code Pix gerado automaticamente",
      "Placa em PDF A4 pronta para imprimir",
      "Três temas de cor",
      "Aceita CPF, CNPJ, e-mail, telefone e chave aleatória",
      "Gerada no navegador, sem guardar sua chave"
    ],
    "faqs": [
      {
        "question": "Funciona com qualquer chave Pix?",
        "answer": "Sim. Você pode usar CPF, CNPJ, e-mail, telefone ou chave aleatória. A chave precisa estar cadastrada e ativa no seu banco."
      },
      {
        "question": "O QR Code da placa muda o valor da cobrança?",
        "answer": "Não. A placa usa um QR Code estático para receber pagamentos para a sua chave. Quem paga digita o valor no aplicativo do banco."
      },
      {
        "question": "A placa guarda ou envia minha chave para algum servidor?",
        "answer": "Não. O PDF é montado no seu navegador e a chave não é salva no site. Mesmo assim, evite usar a ferramenta em computadores públicos."
      },
      {
        "question": "Posso trocar a chave Pix depois de imprimir?",
        "answer": "Se você trocar ou excluir a chave no banco, o QR Code antigo deixa de funcionar. Gere e imprima uma placa nova sempre que mudar de chave."
      },
      {
        "question": "Preciso plastificar a placa?",
        "answer": "Não é obrigatório. Se plastificar, prefira acabamento fosco, porque o brilho da plastificação reflete a luz e atrapalha a leitura do QR Code pela câmera."
      },
      {
        "question": "Como saber se a placa está correta antes de colocar no balcão?",
        "answer": "Leia o QR Code com o aplicativo de outro banco ou com outro celular e confira se o nome do recebedor mostrado no app é o do seu negócio."
      }
    ],
    "article": [
      {
        "heading": "Para que serve uma placa Pix",
        "paragraphs": [
          "A placa Pix reúne em uma folha o nome do recebedor e um QR Code para o cliente pagar sem precisar digitar a chave. Para quem atende no balcão, na feira, em um evento ou em um serviço de porta em porta, isso reduz erros de digitação e deixa o pagamento mais rápido.",
          "O modelo gerado aqui é um QR Code estático: ele aponta sempre para a mesma chave Pix. O cliente abre o aplicativo do banco, lê o código, informa o valor e confirma o pagamento. O valor da compra não faz parte da placa."
        ]
      },
      {
        "heading": "Como escolher a chave que vai na placa",
        "paragraphs": [
          "Se você é pessoa física, pode usar o CPF, o telefone, o e-mail ou uma chave aleatória. Quem tem CNPJ costuma preferir a chave do CNPJ, que mostra ao cliente o nome da empresa e passa mais confiança. A chave aleatória é uma boa opção quando você não quer expor dados pessoais na placa.",
          "Seja qual for a escolha, confira se a chave está ativa no seu banco. Chaves excluídas ou transferidas para outra instituição podem fazer o pagamento falhar no momento em que o cliente tenta pagar."
        ]
      },
      {
        "heading": "Dicas de impressão e de posicionamento",
        "paragraphs": [
          "Imprima em tamanho real, sem a opção de ajustar à página, para o QR Code manter o tamanho e o contraste. Papel branco comum já funciona bem. Evite reduzir a placa, porque códigos muito pequenos exigem que o cliente chegue o celular bem perto.",
          "Coloque a placa na altura dos olhos, em um lugar com boa iluminação e sem reflexo direto. Se o balcão é muito movimentado, mantenha uma placa à vista do cliente e outra perto do caixa."
        ]
      },
      {
        "heading": "Cuidados de segurança",
        "paragraphs": [
          "Teste sempre o QR Code antes de imprimir: leia com o aplicativo de outro banco e confira o nome do recebedor. Se aparecer um nome diferente do esperado, revise a chave digitada.",
          "Depois que a placa estiver no ponto de venda, olhe de vez em quando se ninguém colou outro QR Code por cima do seu. Esse golpe existe e é simples de evitar com uma conferência rápida."
        ]
      }
    ]
  },
  {
    "slug": "declaracao-conteudo-correios",
    "name": "Declaração de Conteúdo Correios PDF",
    "category": "texto",
    "icon": "FileText",
    "shortDescription": "Preencha e gere a Declaração de Conteúdo em PDF.",
    "fullDescription": "Monte a Declaração de Conteúdo para envios pelos Correios ou por transportadoras quando não há nota fiscal. Preencha remetente, destinatário e itens, veja o total calculado e baixe o PDF pronto para imprimir, assinar e colar na encomenda.",
    "keywords": [
      "declaracao de conteudo correios pdf",
      "declaracao de conteudo online",
      "enviar encomenda sem nota fiscal",
      "declaracao de conteudo para imprimir"
    ],
    "metaTitle": "Declaração de Conteúdo Correios em PDF Grátis | Preencher Online",
    "metaDescription": "Preencha remetente, destinatário e itens e baixe a Declaração de Conteúdo dos Correios em PDF para imprimir e assinar. Grátis, sem cadastro e no navegador.",
    "h1": "Declaração de Conteúdo Correios em PDF",
    "usageSteps": [
      "Preencha os dados do remetente: nome, CPF ou CNPJ, endereço, cidade e CEP.",
      "Preencha os dados do destinatário com o endereço completo e o CEP correto.",
      "Adicione cada item da encomenda com descrição, quantidade e valor. Use o botão de adicionar para incluir mais linhas.",
      "Confira o total calculado e revise a grafia dos nomes e endereços.",
      "Baixe o PDF, imprima, assine e cole ou coloque a declaração na encomenda, conforme a orientação da agência."
    ],
    "features": [
      "Remetente, destinatário e lista de itens",
      "Soma automática dos valores",
      "PDF pronto para imprimir e assinar",
      "Sem cadastro e sem envio de dados",
      "Funciona no celular e no computador"
    ],
    "faqs": [
      {
        "question": "Quando preciso da Declaração de Conteúdo?",
        "answer": "Quando você envia uma encomenda pelos Correios ou por uma transportadora sem nota fiscal, em geral como pessoa física. Confirme as regras atuais do serviço de envio que você vai usar."
      },
      {
        "question": "Empresas podem usar a Declaração de Conteúdo?",
        "answer": "Em geral não. Quem vende como empresa deve emitir a nota fiscal da mercadoria. A declaração costuma ser indicada para envios de pessoas físicas, como presentes, trocas e vendas ocasionais."
      },
      {
        "question": "Preciso assinar o documento?",
        "answer": "Sim. Imprima, confira os dados e assine antes de entregar a encomenda. A assinatura é do remetente."
      },
      {
        "question": "Posso colocar o valor real dos itens?",
        "answer": "Deve colocar. Informe a descrição e o valor verdadeiros dos itens. Dados inexatos podem causar problemas com a indenização em caso de extravio e com a fiscalização."
      },
      {
        "question": "Posso enviar qualquer item com essa declaração?",
        "answer": "Não. Existem itens proibidos ou restritos pelas regras dos Correios e das transportadoras. Consulte a lista do serviço antes de postar."
      },
      {
        "question": "Meus dados ficam salvos no site?",
        "answer": "Não. O PDF é gerado no seu navegador e os dados do remetente e do destinatário não são enviados nem armazenados por nós."
      }
    ],
    "article": [
      {
        "heading": "O que é a Declaração de Conteúdo",
        "paragraphs": [
          "A Declaração de Conteúdo é um documento em que o remetente informa o que está dentro da encomenda: quem envia, quem recebe e a lista de itens com quantidade e valor. Ela é usada quando o envio não vai acompanhado de nota fiscal, por exemplo em vendas entre pessoas, trocas e presentes.",
          "Além de servir como controle do que foi despachado, o documento ajuda a identificar o conteúdo em caso de inspeção ou de problema no transporte."
        ]
      },
      {
        "heading": "Como preencher cada parte",
        "paragraphs": [
          "No remetente e no destinatário, informe nome completo, documento, endereço, cidade, estado e CEP. Um CEP errado é uma das causas mais comuns de atraso, então vale conferir no site dos Correios antes de gerar o PDF.",
          "Na lista de itens, descreva cada produto de forma clara, como camiseta de algodão ou fone de ouvido sem fio, em vez de termos vagos como presente ou diversos. Informe a quantidade e o valor de cada item. A ferramenta soma o total para você."
        ]
      },
      {
        "heading": "Erros que causam problemas na postagem",
        "paragraphs": [
          "Os problemas mais frequentes são endereço incompleto, valor muito abaixo do real, descrição genérica e falta de assinatura. Todos são fáceis de evitar com uma revisão antes de imprimir.",
          "Outro ponto é o tipo de item. Líquidos, baterias, produtos inflamáveis e outros itens restritos têm regras próprias. Consulte as condições do serviço escolhido antes de embalar."
        ]
      },
      {
        "heading": "Impressão e entrega",
        "paragraphs": [
          "Imprima em folha A4 comum, em tamanho real. Se o envio exigir mais de uma via, imprima as cópias necessárias. Proteja a declaração em um envelope plástico ou cole de forma que ela não se solte ou se molhe durante o transporte, e confirme na agência como ela deve acompanhar a encomenda."
        ]
      }
    ]
  },
  {
    "slug": "gerador-curriculo-pdf",
    "name": "Gerador de Currículo em PDF",
    "category": "texto",
    "icon": "FileText",
    "shortDescription": "Crie um currículo limpo e compatível com sistemas ATS.",
    "fullDescription": "Monte um currículo simples e legível em PDF A4, com texto selecionável, sem colunas nem imagens, que leitores de currículo e sistemas de recrutamento (ATS) conseguem interpretar. Preencha os campos e baixe na hora.",
    "keywords": [
      "gerador de curriculo pdf",
      "fazer curriculo online gratis",
      "curriculo ats pdf",
      "modelo de curriculo simples"
    ],
    "metaTitle": "Gerador de Currículo em PDF Grátis | Modelo Simples e ATS",
    "metaDescription": "Crie um currículo em PDF com layout limpo e texto selecionável, compatível com sistemas ATS. Preencha os campos e baixe grátis, sem cadastro.",
    "h1": "Gerador de Currículo em PDF",
    "usageSteps": [
      "Digite seu nome completo e o cargo que você procura.",
      "Preencha a linha de contato com cidade, telefone, e-mail e, se tiver, o LinkedIn.",
      "Escreva um resumo profissional curto, de duas a quatro linhas.",
      "Liste suas experiências, da mais recente para a mais antiga, com empresa, cargo, período e resultados.",
      "Preencha formação acadêmica e habilidades, e baixe o PDF."
    ],
    "features": [
      "Layout de uma coluna, sem tabelas nem imagens",
      "Texto selecionável, lido por sistemas ATS",
      "Uma página A4 em fonte padrão",
      "Seções claras: resumo, experiência, formação e habilidades",
      "Gerado no navegador, sem cadastro"
    ],
    "faqs": [
      {
        "question": "O que é um currículo compatível com ATS?",
        "answer": "É um currículo com estrutura simples e texto real, sem colunas, tabelas, ícones ou imagens com texto. Assim, o software de recrutamento consegue ler cada seção corretamente."
      },
      {
        "question": "O PDF gerado tem texto selecionável?",
        "answer": "Sim. O texto é escrito no PDF e pode ser copiado e lido por sistemas automáticos, ao contrário de um currículo salvo como imagem."
      },
      {
        "question": "Posso colocar foto no currículo?",
        "answer": "Este modelo não inclui foto. Em geral, vagas no Brasil não exigem foto e ela pode atrapalhar a leitura em alguns sistemas."
      },
      {
        "question": "Quantas páginas o currículo deve ter?",
        "answer": "Este gerador monta uma única página A4. Para a maioria das vagas, uma página com informações objetivas é suficiente. Seja direto nos textos."
      },
      {
        "question": "Preciso informar CPF, RG ou estado civil?",
        "answer": "Não é necessário. Informe apenas o que ajuda na seleção: contato, experiência, formação e habilidades. Dados pessoais sensíveis podem ser pedidos mais tarde, se necessário."
      },
      {
        "question": "Meus dados são enviados para algum servidor?",
        "answer": "Não. O currículo é montado no seu navegador e o PDF é baixado direto para o seu dispositivo."
      }
    ],
    "article": [
      {
        "heading": "Por que um currículo simples funciona melhor",
        "paragraphs": [
          "Muitas empresas usam sistemas de recrutamento que leem o currículo antes de uma pessoa. Esses sistemas se atrapalham com colunas, caixas de texto, ícones e imagens, e podem misturar ou ignorar partes do conteúdo. Um currículo de uma coluna, com títulos claros, é lido na ordem correta.",
          "Para quem lê, o resultado também é melhor. Um recrutador gasta poucos segundos na primeira olhada. Seções bem separadas e frases curtas fazem essas informações aparecerem logo."
        ]
      },
      {
        "heading": "Como escrever cada seção",
        "paragraphs": [
          "No resumo profissional, diga quem você é, em que área atua e o que busca, em até quatro linhas. Evite adjetivos soltos como dedicado e proativo, e prefira fatos: tempo de experiência, áreas e ferramentas.",
          "Na experiência, comece pelo cargo mais recente. Para cada função, informe empresa, cargo e período, e descreva resultados em vez de tarefas. Frases como reduzi o tempo de atendimento em 20% dizem mais do que responsável pelo atendimento.",
          "Em formação, coloque curso, instituição e ano de conclusão ou previsão. Em habilidades, liste ferramentas, idiomas e conhecimentos que sejam úteis para a vaga."
        ]
      },
      {
        "heading": "Adapte o currículo para cada vaga",
        "paragraphs": [
          "Leia a descrição da vaga e use as mesmas palavras quando elas forem verdadeiras no seu caso. Se a vaga pede atendimento ao cliente e Excel e você tem as duas habilidades, escreva exatamente isso. Os sistemas ATS costumam procurar essas palavras-chave.",
          "Mantenha o texto honesto. Informações inventadas aparecem em entrevistas e em verificações de referência, e podem custar a vaga."
        ]
      },
      {
        "heading": "Antes de enviar",
        "paragraphs": [
          "Abra o PDF baixado e confira nomes, datas e contatos. Revise a ortografia e peça para alguém ler. Envie o arquivo com um nome claro, como curriculo-nome-sobrenome.pdf, e confirme que o e-mail e o telefone informados estão corretos."
        ]
      }
    ]
  },
  {
    "slug": "gerador-contrato-prestacao-servicos",
    "name": "Contrato de Prestação de Serviços PDF",
    "category": "texto",
    "icon": "FileText",
    "shortDescription": "Gere um contrato simples de prestação de serviços em PDF.",
    "fullDescription": "Preencha os dados do contratante e do contratado, o serviço, o prazo, o valor e a cidade do foro para gerar um contrato particular simples em PDF, com campos de assinatura, para autônomos, freelancers e MEIs.",
    "keywords": [
      "contrato prestacao de servicos pdf",
      "modelo contrato simples",
      "gerador contrato freelancer",
      "contrato de servico para mei"
    ],
    "metaTitle": "Contrato de Prestação de Serviços em PDF Grátis | Modelo Simples",
    "metaDescription": "Gere um contrato simples de prestação de serviços em PDF com objeto, prazo, valor e foro. Para autônomos, freelancers e MEIs. Grátis e sem cadastro.",
    "h1": "Gerador de Contrato de Prestação de Serviços",
    "usageSteps": [
      "Informe o nome e o CPF ou CNPJ do contratante, que é quem contrata o serviço.",
      "Informe o nome e o CPF ou CNPJ do contratado, que é quem presta o serviço.",
      "Descreva o serviço (objeto) com o máximo de clareza possível.",
      "Defina o prazo de entrega, o valor total e a cidade do foro.",
      "Baixe o PDF, revise o texto, imprima e assine nas duas pontas."
    ],
    "features": [
      "Quatro cláusulas básicas: objeto, prazo, valor e foro",
      "Campos para contratante e contratado",
      "Linhas de assinatura para as duas partes",
      "PDF A4 gerado no navegador",
      "Sem cadastro e sem envio de dados"
    ],
    "faqs": [
      {
        "question": "O contrato tem validade jurídica?",
        "answer": "Um contrato particular assinado pelas partes pode ter validade entre elas, desde que os dados e o combinado estejam claros. Este modelo é simples e não substitui a orientação de um advogado em casos de valor alto ou de risco."
      },
      {
        "question": "Preciso de testemunhas?",
        "answer": "Não é obrigatório para o contrato valer, mas, em geral, contratos assinados por duas testemunhas têm mais força para cobrança. Você pode incluir os nomes e as assinaturas manualmente no papel."
      },
      {
        "question": "Que cláusulas o modelo inclui?",
        "answer": "Objeto, prazo, valor e pagamento e foro, além das linhas de assinatura. Para algo mais completo, como multa, rescisão, confidencialidade e direitos autorais, acrescente as cláusulas à mão ou com ajuda de um advogado."
      },
      {
        "question": "MEI pode usar este contrato?",
        "answer": "Pode. O MEI deve também observar as regras de emissão de nota fiscal, especialmente quando o cliente é uma empresa."
      },
      {
        "question": "Posso editar o texto do PDF depois?",
        "answer": "O PDF não é editável. Se precisar mudar algo, volte, ajuste os campos e gere outro arquivo."
      },
      {
        "question": "Meus dados são guardados?",
        "answer": "Não. O contrato é montado no seu navegador e baixado direto para o seu dispositivo. Nada é enviado ao servidor."
      }
    ],
    "article": [
      {
        "heading": "Quando vale a pena ter um contrato por escrito",
        "paragraphs": [
          "Mesmo em serviços pequenos, registrar o combinado evita mal-entendidos. Um contrato por escrito diz o que será entregue, até quando e por quanto, e serve de referência se houver atraso, discordância sobre o escopo ou falta de pagamento.",
          "Isso vale para freelancers de design, programação, redação e fotografia, para reformas, aulas particulares, manutenção e qualquer serviço entre duas partes."
        ]
      },
      {
        "heading": "O que cada cláusula do modelo significa",
        "paragraphs": [
          "O objeto é a descrição do serviço. Seja específico: em vez de criar um site, escreva criar um site institucional de cinco páginas, com formulário de contato. Quanto mais detalhado, menos espaço para dúvidas.",
          "O prazo diz quando o serviço será entregue. O valor registra o total a pagar, e vale combinar também a forma de pagamento e as datas, mesmo que fora do documento. O foro indica a cidade onde um eventual conflito seria resolvido na Justiça."
        ]
      },
      {
        "heading": "O que este modelo não cobre",
        "paragraphs": [
          "O modelo é propositalmente enxuto. Ele não trata de multa por atraso, cancelamento, revisões, confidencialidade, propriedade do que foi criado ou responsabilidades de cada lado. Dependendo do serviço, essas cláusulas fazem diferença.",
          "Se o valor for alto, se o serviço for recorrente ou se houver risco, procure um advogado para um contrato sob medida. Este gerador ajuda a organizar o básico."
        ]
      },
      {
        "heading": "Depois de gerar o PDF",
        "paragraphs": [
          "Leia o texto inteiro antes de assinar e confira nomes, documentos, valor e prazo. Imprima duas vias, uma para cada parte, e assine as duas. Guarde uma cópia digitalizada junto com comprovantes de pagamento e conversas sobre o serviço."
        ]
      }
    ]
  },
  {
    "slug": "capa-abnt-pdf",
    "name": "Gerador de Capa e Folha de Rosto ABNT",
    "category": "texto",
    "icon": "FileText",
    "shortDescription": "Gere capa e folha de rosto nas normas ABNT em PDF.",
    "fullDescription": "Crie a capa e a folha de rosto de um trabalho acadêmico com os elementos na ordem da ABNT: instituição, autor, título, subtítulo, nota de natureza, cidade e ano, em fonte Times de 12 pontos, centralizados em folha A4.",
    "keywords": [
      "capa abnt pdf",
      "gerador capa abnt",
      "folha de rosto abnt online",
      "capa de trabalho academico"
    ],
    "metaTitle": "Gerador de Capa e Folha de Rosto ABNT em PDF Grátis",
    "metaDescription": "Gere capa e folha de rosto de trabalho acadêmico no padrão ABNT, com instituição, autor, título, cidade e ano. Baixe em PDF grátis, sem cadastro.",
    "h1": "Gerador de Capa e Folha de Rosto ABNT",
    "usageSteps": [
      "Digite o nome da instituição de ensino e o nome do autor.",
      "Escreva o título do trabalho e, se houver, o subtítulo.",
      "Informe a cidade e o ano da entrega.",
      "Edite a nota de natureza da folha de rosto: tipo de trabalho, objetivo, instituição e orientador.",
      "Marque se quer incluir a folha de rosto e baixe o PDF."
    ],
    "features": [
      "Capa e folha de rosto no mesmo PDF",
      "Fonte Times, tamanho 12 para o texto e 14 para o título",
      "Elementos centralizados em A4",
      "Nota de natureza editável",
      "Gerado no navegador, sem cadastro"
    ],
    "faqs": [
      {
        "question": "Este gerador segue a norma ABNT?",
        "answer": "Ele organiza os elementos da capa e da folha de rosto na ordem usual da NBR 14724. Como cada instituição pode ter regras próprias, confira o manual de trabalhos da sua escola ou universidade."
      },
      {
        "question": "Onde coloco o nome do orientador?",
        "answer": "Na nota de natureza da folha de rosto, que você pode editar. Escreva o tipo de trabalho, o objetivo, a instituição e, no final, o nome do orientador."
      },
      {
        "question": "As páginas da capa e da folha de rosto recebem número?",
        "answer": "Elas contam na numeração, mas o número não aparece nelas. Em geral, o número passa a ser exibido a partir da primeira página do texto. Confirme com o manual da sua instituição."
      },
      {
        "question": "Posso juntar a capa ao resto do trabalho?",
        "answer": "Sim. Baixe o PDF da capa e use a ferramenta de juntar PDF para unir ao arquivo do seu trabalho."
      },
      {
        "question": "Qual fonte e tamanho devo usar?",
        "answer": "A norma indica fonte legível, como Times ou Arial, em tamanho 12 para o texto. O gerador usa Times, com o título em tamanho 14."
      },
      {
        "question": "Meus dados são guardados?",
        "answer": "Não. A capa é montada no seu navegador e o arquivo é baixado direto para o seu dispositivo."
      }
    ],
    "article": [
      {
        "heading": "O que são capa e folha de rosto",
        "paragraphs": [
          "A capa é a proteção externa do trabalho e a primeira informação que o leitor vê. Já a folha de rosto vem logo depois e repete os dados principais com informações a mais, como a natureza do trabalho e o orientador. Ambas fazem parte dos elementos pré-textuais.",
          "Juntas, elas identificam quem fez o trabalho, de que se trata, para qual instituição e quando foi entregue."
        ]
      },
      {
        "heading": "A ordem dos elementos na capa",
        "paragraphs": [
          "Na capa, a ordem usual da ABNT é: nome da instituição, nome do autor, título, subtítulo (se houver), cidade e ano. O gerador posiciona esses elementos centralizados, com instituição no topo, autor logo abaixo, título no meio da página e cidade e ano no rodapé.",
          "Escreva a cidade da instituição onde o trabalho será apresentado e o ano de entrega, com quatro dígitos."
        ]
      },
      {
        "heading": "O que vai na folha de rosto",
        "paragraphs": [
          "Na folha de rosto aparecem o nome do autor, o título, o subtítulo, a nota de natureza e, no rodapé, cidade e ano. A nota de natureza é um pequeno texto que informa o tipo do trabalho, o objetivo, a instituição e a área, por exemplo: Trabalho de conclusão de curso apresentado ao curso de Administração da instituição como requisito parcial para a obtenção do título de bacharel. Orientador: nome do professor.",
          "No gerador, esse texto é editável, e você pode adaptá-lo ao seu caso."
        ]
      },
      {
        "heading": "Confira as regras da sua instituição",
        "paragraphs": [
          "A ABNT define a base, mas muitas universidades têm modelos próprios, com margens, fontes ou elementos extras. Se o seu curso tem um manual ou modelo oficial, compare com o PDF gerado e ajuste o que for preciso. Em caso de dúvida, pergunte ao seu orientador antes de entregar."
        ]
      }
    ]
  },
];

export const NEW_TOOLS: ToolInfo[] = drafts.map((draft) => ({ ...draft, href: `/${draft.slug}`, badge: "Novo" }));
