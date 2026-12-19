// Guias editoriais exibidos abaixo de cada ferramenta (ver ToolLayout).
export interface ToolArticleSection { heading: string; paragraphs: string[] }

export const TOOL_ARTICLES: Record<string, ToolArticleSection[]> = {
  "foto-3x4-folha-a4": [
    {
      "heading": "O que é uma foto 3x4 e onde ela é pedida",
      "paragraphs": [
        "A foto 3x4 mede 3 centímetros de largura por 4 de altura e é uma das mais pedidas em documentos e cadastros no Brasil: carteira de identidade, carteira de trabalho, matrícula em escolas e faculdades, inscrição em concursos e processos seletivos. Como cada órgão pode ter regras próprias de fundo, vestimenta e enquadramento, confirme as exigências antes de imprimir.",
        "Esta ferramenta monta uma folha A4 com várias cópias da sua foto já no tamanho físico correto, para você imprimir em casa ou em uma gráfica e recortar."
      ]
    },
    {
      "heading": "Como imprimir sem distorcer o tamanho",
      "paragraphs": [
        "O erro mais comum é imprimir com a opção de ajustar à página. Essa opção reduz ou amplia o arquivo e as fotos deixam de medir 3x4 cm. No diálogo de impressão, escolha tamanho real ou escala de 100%, sem margens extras.",
        "Depois de imprimir, meça uma das fotos com régua. Se tiver 3 cm de largura e 4 cm de altura, está correto. Se estiver menor ou maior, volte e revise a configuração da impressora."
      ]
    },
    {
      "heading": "Papel e acabamento",
      "paragraphs": [
        "Para documentos, papel fotográfico brilhante ou fosco de boa gramatura dá um resultado mais fiel do que papel sulfite comum. Se for entregar em uma instituição, pergunte se ela exige papel fotográfico. Algumas aceitam impressão simples, outras não.",
        "Recorte com régua e estilete ou com uma guilhotina de papel, seguindo as bordas da foto. Cortes tortos são motivo comum de a foto ser recusada."
      ]
    },
    {
      "heading": "Dicas para uma boa foto de origem",
      "paragraphs": [
        "Use uma foto nítida, tirada de frente, com o rosto inteiro visível e boa iluminação, sem sombras fortes no rosto. Evite filtros, óculos escuros, bonés e reflexos. Prefira um fundo liso e claro, a não ser que o documento peça outra cor.",
        "Uma imagem com mais resolução gera uma impressão mais nítida. Uma foto de 3x4 cm impressa a 300 DPI precisa de cerca de 354 por 472 pixels, e quanto mais pixels além disso, melhor."
      ]
    }
  ],
  "foto-3x4": [
    {
      "heading": "Para que serve esta ferramenta",
      "paragraphs": [
        "Ela transforma uma selfie ou uma foto comum em uma folha de 10x15 cm com 6 fotos 3x4 e linhas de corte, o tamanho de uma foto revelada comum. Você também pode exportar uma foto 3x4 individual para cadastros online que pedem arquivo de imagem.",
        "Tudo é feito no seu navegador. A foto não precisa ser enviada para nenhum servidor."
      ]
    },
    {
      "heading": "Como tirar uma boa foto com o celular",
      "paragraphs": [
        "Fique de frente para uma janela ou fonte de luz, para iluminar o rosto de forma uniforme. Posicione a câmera na altura dos olhos, a cerca de um braço de distância, e peça a alguém para tirar a foto se possível. Mantenha expressão neutra, boca fechada e olhar para a câmera.",
        "Escolha um fundo liso, sem objetos nem sombras. Para documentos brasileiros costuma-se usar fundo claro, mas confirme a cor exigida pelo órgão. Evite filtros de beleza, que alteram o rosto e podem causar recusa."
      ]
    },
    {
      "heading": "Usando as guias de alinhamento",
      "paragraphs": [
        "As linhas pontilhadas ajudam a centralizar os olhos e o queixo. Use o zoom e o movimento da imagem para que o rosto fique centralizado, com a cabeça inteira dentro do quadro e um pequeno espaço acima do cabelo.",
        "Antes de gerar, confira se a foto não está cortada nos ombros de forma estranha e se o rosto não ficou pequeno demais no quadro."
      ]
    },
    {
      "heading": "Passaporte, visto e outros formatos",
      "paragraphs": [
        "Passaporte, visto e alguns documentos internacionais usam medidas diferentes de 3x4. Se for esse o seu caso, use a ferramenta de foto para passaporte e visto do site, e verifique as regras do país de destino.",
        "Para qualquer documento oficial, as regras do órgão que vai receber a foto valem mais do que qualquer ferramenta. Esta página ajuda com o recorte e o tamanho, mas não garante a aceitação."
      ]
    }
  ],
  "folha-timbrada-pdf": [
    {
      "heading": "O que é aplicar folha timbrada em um PDF",
      "paragraphs": [
        "Folha timbrada é o papel com logotipo, nome e dados da empresa usado em propostas, contratos, orçamentos e relatórios. Esta ferramenta pega um documento em PDF e aplica sobre as páginas o seu timbre, que pode ser um PDF A4 já pronto ou uma imagem do logotipo.",
        "Assim você escreve o documento no editor de sua preferência e só adiciona a identidade visual no final, sem refazer o layout."
      ]
    },
    {
      "heading": "Timbre em PDF ou logotipo em imagem",
      "paragraphs": [
        "Se você tem a folha timbrada em PDF, ela é usada como fundo das páginas. Se tem apenas o logotipo, envie uma imagem PNG, JPG ou WebP e escolha a posição: topo à esquerda, ao centro ou à direita, rodapé ao centro ou marca d'água no meio da página.",
        "Para o melhor resultado com logotipos, prefira PNG com fundo transparente. Com JPG, o fundo branco da imagem pode cobrir parte do texto quando o logotipo fica sobre ele."
      ]
    },
    {
      "heading": "Ajustes que fazem diferença",
      "paragraphs": [
        "Controle o tamanho, a opacidade e as margens do logotipo. Uma marca d'água fica melhor com opacidade baixa, para não atrapalhar a leitura. No cabeçalho, mantenha o tamanho pequeno o bastante para não invadir o texto.",
        "Você também pode aplicar o timbre em todas as páginas ou só na primeira, como é comum em cartas e ofícios. A pré-visualização mostra a primeira página antes de baixar o arquivo final."
      ]
    },
    {
      "heading": "Dicas e limites",
      "paragraphs": [
        "O documento base aceita PDFs de até 50 MB. Documentos com texto muito próximo das bordas podem ficar sobrepostos ao timbre, e nesse caso vale ajustar as margens no arquivo original antes de aplicar.",
        "Confira sempre a pré-visualização antes de enviar o documento a um cliente. Como o processamento acontece no seu navegador, o arquivo original não é enviado a nenhum servidor."
      ]
    }
  ],
  "documento-frente-verso-pdf": [
    {
      "heading": "Frente e verso na mesma folha",
      "paragraphs": [
        "Muitos cadastros pedem o documento em um único arquivo, com a frente e o verso na mesma página. Esta ferramenta junta duas imagens em uma folha A4, empilhadas ou lado a lado, e gera um PDF para enviar ou imprimir.",
        "É útil para RG, CNH, carteira de trabalho, cartões e qualquer documento com duas faces."
      ]
    },
    {
      "heading": "Como fotografar ou digitalizar bem",
      "paragraphs": [
        "Coloque o documento sobre uma superfície plana e escura, com boa luz e sem reflexo. Enquadre o documento inteiro, com as quatro bordas visíveis, e fotografe de cima, para não deformar o formato.",
        "Se tiver um aplicativo de digitalização, ele corrige a perspectiva e o contraste automaticamente. Confira se todos os números e textos estão legíveis antes de continuar."
      ]
    },
    {
      "heading": "Vertical ou lado a lado",
      "paragraphs": [
        "A disposição vertical (um em cima do outro) aproveita melhor a folha para documentos mais largos. Lado a lado funciona bem para documentos mais altos ou quando você quer cada face um pouco maior. Use a prévia para escolher.",
        "Em ambos os casos o arquivo final é A4. Para impressão, use tamanho real."
      ]
    },
    {
      "heading": "Antes de enviar o arquivo",
      "paragraphs": [
        "Verifique qual formato e tamanho de arquivo o destinatário aceita, porque alguns sistemas limitam o peso do PDF. Se precisar enviar o documento a uma empresa, uma boa prática é adicionar uma marca d'água informando a finalidade, o que ajuda a evitar o uso indevido.",
        "O PDF gerado é uma cópia simples e não substitui uma cópia autenticada em cartório, quando esta for exigida."
      ]
    }
  ],
  "juntar-frente-verso-documento": [
    {
      "heading": "Quando você precisa juntar frente e verso",
      "paragraphs": [
        "Bancos, faculdades, empresas e plataformas online costumam pedir a cópia do RG ou da CNH com as duas faces em um único arquivo. Juntar as fotos em uma folha A4 resolve isso sem programas de edição e deixa o envio mais organizado.",
        "Você pode exportar em PDF, indicado para envio por e-mail e cadastros, ou em JPG, útil quando o sistema só aceita imagem."
      ]
    },
    {
      "heading": "Passo a passo para um bom resultado",
      "paragraphs": [
        "Envie primeiro a foto da frente e depois a do verso. Dá para arrastar os arquivos para as áreas indicadas ou clicar para escolher. Escolha a disposição e o formato e gere o arquivo.",
        "Se uma das fotos ficou ruim, remova e envie outra. A ferramenta não muda as imagens, apenas as posiciona na folha com margem e espaçamento."
      ]
    },
    {
      "heading": "Segurança dos seus documentos",
      "paragraphs": [
        "Documentos pessoais são sensíveis. Aqui, as fotos são processadas no seu próprio navegador e não são enviadas para nossos servidores. Mesmo assim, evite usar computadores públicos e apague o arquivo baixado quando não precisar mais dele.",
        "Ao enviar o documento para terceiros, informe a finalidade. Uma marca d'água com o nome da empresa e a data, como em uso exclusivo para o cadastro, reduz o risco de reaproveitamento."
      ]
    },
    {
      "heading": "Problemas comuns",
      "paragraphs": [
        "Se a imagem ficar cortada, verifique se a foto original mostrava o documento inteiro. Se o arquivo ficar pesado demais para o site que vai recebê-lo, gere em JPG ou reduza o PDF com a ferramenta de reduzir PDF do site. Se o texto estiver ilegível, refaça a foto com mais luz e mais perto."
      ]
    }
  ],
  "inverter-texto": [
    {
      "heading": "O que a ferramenta faz",
      "paragraphs": [
        "O Inverter Texto oferece quatro modos: inverter os caracteres, de modo que a frase fique escrita de trás para frente, inverter a ordem das palavras, inverter a ordem das linhas e escrever de cabeça para baixo usando caracteres Unicode que lembram letras viradas.",
        "O resultado aparece na hora, e você copia com um clique para colar em mensagens, biografias e publicações."
      ]
    },
    {
      "heading": "Diferença entre os modos",
      "paragraphs": [
        "Inverter caracteres transforma Olá mundo em odnum álO. Inverter palavras mantém cada palavra, mas troca a ordem, de modo que fica mundo Olá. Inverter linhas é útil para listas, pois o último item vira o primeiro. O modo de cabeça para baixo usa símbolos parecidos com letras giradas.",
        "As quebras de linha e a pontuação são preservadas, então listas e parágrafos continuam organizados."
      ]
    },
    {
      "heading": "Para que as pessoas usam",
      "paragraphs": [
        "Os usos vão de brincadeiras e biografias criativas em redes sociais até testes de programação, como verificar palíndromos, e estudos de texto. Também serve para inverter listas rapidamente sem reordenar manualmente.",
        "O texto de cabeça para baixo costuma funcionar em WhatsApp, Instagram e outras plataformas, porque usa caracteres padrão Unicode."
      ]
    },
    {
      "heading": "Limitações que vale conhecer",
      "paragraphs": [
        "Nem toda letra tem um equivalente virado em Unicode, então alguns caracteres podem aparecer diferentes do esperado no modo de cabeça para baixo. A aparência também varia conforme a fonte do aplicativo.",
        "Evite usar texto invertido em mensagens importantes, porque leitores de tela e buscadores têm dificuldade para interpretá-lo. Para conteúdo que precisa ser lido por todos, mantenha o texto normal."
      ]
    }
  ],
  "jpg-para-png": [
    {
      "heading": "JPG e PNG: qual a diferença",
      "paragraphs": [
        "O JPG usa compressão com perda para gerar arquivos pequenos e é ideal para fotografias. O PNG usa compressão sem perda e suporta transparência, e por isso é preferido para logotipos, ícones, capturas de tela e imagens com texto.",
        "Converter um arquivo JPG para PNG deixa o formato compatível com sistemas que só aceitam PNG, mas não restaura a qualidade perdida na compressão original."
      ]
    },
    {
      "heading": "Quando converter faz sentido",
      "paragraphs": [
        "Vale converter quando um site, aplicativo ou impressora exige PNG, quando você vai editar a imagem várias vezes e não quer perder mais qualidade a cada salvamento, ou quando precisa de um formato de uso mais comum em designs e apresentações.",
        "Se o objetivo for reduzir o tamanho do arquivo, a conversão para PNG não ajuda, pois o PNG de uma foto costuma ficar bem maior que o JPG."
      ]
    },
    {
      "heading": "O que esperar do resultado",
      "paragraphs": [
        "A imagem converte com as mesmas dimensões e a mesma aparência. O PNG resultante não terá transparência automática: o fundo continua o mesmo do JPG. Para tornar um fundo branco transparente, use depois a ferramenta de remover fundo branco do site.",
        "Arquivos muito grandes podem demorar um pouco mais para converter em celulares antigos, porque tudo acontece no seu aparelho."
      ]
    },
    {
      "heading": "Como converter pelo celular",
      "paragraphs": [
        "Abra a página no navegador do celular, toque na área de envio e escolha a foto da galeria ou da câmera. Confira a prévia e toque em baixar PNG. O arquivo vai para a pasta de downloads do aparelho, e a imagem não é enviada a nenhum servidor."
      ]
    }
  ],
  "remover-fundo-branco": [
    {
      "heading": "Como funciona a remoção",
      "paragraphs": [
        "A ferramenta identifica pixels brancos ou muito claros e os torna transparentes, e você controla o quanto ela deve considerar claro por uma régua de tolerância. Ela não usa inteligência artificial para reconhecer objetos: trabalha pela cor.",
        "Por isso funciona muito bem em logotipos, ícones, desenhos, carimbos e assinaturas feitas em papel branco, e não é indicada para fotos de pessoas ou objetos com fundos complexos."
      ]
    },
    {
      "heading": "Passo a passo para um bom resultado",
      "paragraphs": [
        "Carregue uma imagem com fundo branco liso e boa iluminação. Comece com a tolerância baixa e aumente aos poucos, observando o resultado sobre a grade xadrez, que representa a transparência. Pare quando o fundo sumir sem apagar partes do desenho.",
        "Baixe em PNG, que é o formato que mantém a transparência. O JPG não suporta esse recurso."
      ]
    },
    {
      "heading": "Assinaturas escaneadas",
      "paragraphs": [
        "Para uma assinatura, escreva com caneta preta ou azul escura em papel branco e fotografe ou escaneie com boa luz, sem sombras. Um traço mais forte facilita a separação do fundo.",
        "Depois de remover o fundo, a assinatura pode ser inserida em documentos, apresentações e PDFs. Lembre que uma imagem de assinatura não tem valor de assinatura digital certificada."
      ]
    },
    {
      "heading": "Limitações",
      "paragraphs": [
        "Se o desenho tiver partes brancas dentro dele, como letras brancas dentro de um logo colorido, essas áreas também podem ficar transparentes quando a tolerância é alta. Nesses casos, reduza a tolerância ou edite a imagem em um programa mais completo.",
        "Sombras e fundos amarelados por causa de papel envelhecido ou luz ruim exigem mais tolerância e podem afetar as bordas."
      ]
    }
  ],
  "calculadora-de-dias": [
    {
      "heading": "Como funciona o cálculo",
      "paragraphs": [
        "A calculadora conta os dias corridos entre duas datas e também mostra quantos são dias de semana, quantos são fins de semana, quantas semanas completas cabem no período, uma estimativa em meses e o total de horas.",
        "É útil para contagem regressiva de viagens e eventos, prazos de contratos, metas de projeto e períodos de garantia."
      ]
    },
    {
      "heading": "Contagem inclusiva e exclusiva",
      "paragraphs": [
        "Na contagem exclusiva, o dia inicial não entra. De 1º a 31 de janeiro, o resultado é de 30 dias. Na contagem inclusiva, o último dia também entra, e o mesmo período resulta em 31 dias.",
        "Para contratos, prazos e aniversários de datas, vale combinar qual critério usar, porque a diferença de um dia pode mudar o resultado. A ferramenta permite marcar a opção de incluir a data final."
      ]
    },
    {
      "heading": "Dias corridos e dias úteis",
      "paragraphs": [
        "Este cálculo considera todos os dias do calendário. Muitos prazos legais e comerciais são contados apenas em dias úteis, sem sábados, domingos e feriados. Para esses casos, use a calculadora de dias úteis do site.",
        "Prazos judiciais têm regras próprias definidas em lei e podem variar conforme o tipo de processo. Para eles, confirme sempre com um profissional."
      ]
    },
    {
      "heading": "Exemplos de uso",
      "paragraphs": [
        "Para saber quantos dias faltam para uma viagem, coloque a data de hoje e a da viagem. Para verificar o tempo de um contrato, use a data de assinatura e a de término. Para planejar uma meta de 90 dias, use os atalhos de somar dias à data inicial e confira a data final."
      ]
    }
  ],
  "calculadora-dias-uteis": [
    {
      "heading": "O que são dias úteis",
      "paragraphs": [
        "Em geral, dias úteis são os dias de funcionamento normal do comércio e dos serviços: de segunda a sexta-feira, sem feriados. Prazos de entrega, de pagamento e de compensação bancária são frequentemente contados assim.",
        "A ferramenta tem dois modos: calcular quantos dias úteis existem entre duas datas e somar uma quantidade de dias úteis a uma data para descobrir quando o prazo termina."
      ]
    },
    {
      "heading": "Quais feriados são considerados",
      "paragraphs": [
        "O cálculo exclui sábados e domingos e inclui feriados nacionais fixos, como Confraternização Universal, Tiradentes, Dia do Trabalho, Independência, Nossa Senhora Aparecida, Finados, Proclamação da República, Consciência Negra e Natal, além de datas móveis como Sexta-feira Santa, Carnaval e Corpus Christi.",
        "Carnaval e Corpus Christi são tratados como dias não úteis, o que é comum no comércio e em bancos, embora em muitos lugares sejam ponto facultativo. A lista de feriados do período aparece no resultado para você conferir."
      ]
    },
    {
      "heading": "Feriados locais não entram",
      "paragraphs": [
        "Feriados estaduais e municipais, como o aniversário da cidade ou o dia do padroeiro, variam de lugar para lugar e não estão incluídos. Se o seu prazo depende deles, desconte esses dias manualmente.",
        "O mesmo vale para recessos de empresas e pontes de feriado."
      ]
    },
    {
      "heading": "Prazos legais e contratuais",
      "paragraphs": [
        "Em contratos, confira como o texto define dia útil e se o primeiro dia conta. Para prazos de processos e de órgãos públicos, as regras de contagem seguem normas específicas, e vale confirmar com um advogado ou com o órgão.",
        "Para uso do dia a dia, como entrega de pedidos, boletos e prazos de fornecedores, a calculadora dá uma boa referência."
      ]
    }
  ],
  "calculadora-de-desconto": [
    {
      "heading": "As três contas que a ferramenta faz",
      "paragraphs": [
        "No modo direto, você informa o preço e a porcentagem e vê quanto vai pagar e quanto economiza. No modo reverso, informa o preço original e o preço com desconto e descobre a porcentagem aplicada. No terceiro, informa o preço final e a porcentagem e descobre o preço original.",
        "Os valores aparecem no formato de reais, e os atalhos de 10%, 20% e 50% agilizam as contas mais comuns."
      ]
    },
    {
      "heading": "As fórmulas",
      "paragraphs": [
        "Preço final = preço original × (1 − desconto ÷ 100). Por exemplo, um produto de R$ 200 com 20% de desconto custa 200 × 0,80 = R$ 160, com economia de R$ 40.",
        "Para descobrir a porcentagem: (original − final) ÷ original × 100. Um item de R$ 200 que saiu por R$ 150 teve 25% de desconto. Para descobrir o preço original: final ÷ (1 − desconto ÷ 100). Um item que custa R$ 80 com 20% de desconto custava R$ 100."
      ]
    },
    {
      "heading": "Descontos que se acumulam",
      "paragraphs": [
        "Dois descontos seguidos não se somam. Um desconto de 10% seguido de outro de 10% resulta em 19% no total, e não em 20%, porque o segundo incide sobre o valor que já caiu. É comum em cupons somados a promoções.",
        "Ao comparar ofertas, calcule sempre o preço final e não apenas a porcentagem."
      ]
    },
    {
      "heading": "Cuidados em promoções",
      "paragraphs": [
        "Em liquidações e na Black Friday, compare o preço com o praticado nas semanas anteriores, e não apenas com o preço de tabela. Confira também frete, taxas e parcelamento com juros, que podem anular o desconto.",
        "Use a calculadora para checar o desconto anunciado. Às vezes a porcentagem divulgada é diferente da real."
      ]
    }
  ],
  "calculadora-divisao-lucros": [
    {
      "heading": "Para que serve a calculadora",
      "paragraphs": [
        "A ferramenta divide um lucro entre sócios ou parceiros conforme as porcentagens ou cotas combinadas, e permite reservar uma parte do lucro antes da distribuição, para caixa da empresa, reinvestimento ou emergências.",
        "Você adiciona quantos sócios precisar, e cada um recebe o valor em reais, com uma barra que mostra visualmente a proporção."
      ]
    },
    {
      "heading": "Como o cálculo é feito",
      "paragraphs": [
        "Primeiro separa-se a reserva: lucro × percentual da reserva. O restante é o valor distribuível, dividido entre os sócios conforme suas porcentagens.",
        "Exemplo: lucro líquido de R$ 50.000 com reserva de 10% separa R$ 5.000. Sobram R$ 45.000 para distribuir. Com sócios de 60% e 40%, um recebe R$ 27.000 e o outro R$ 18.000."
      ]
    },
    {
      "heading": "Defina as regras antes",
      "paragraphs": [
        "O ideal é registrar no contrato social ou em um acordo entre sócios como o lucro será dividido, quanto fica de reserva e com que frequência há distribuição. Isso evita conflitos e mostra que a divisão foi combinada antes do resultado.",
        "Às vezes a divisão não é igual à participação no capital, por exemplo quando um sócio atua mais no dia a dia. Nesses casos, defina isso por escrito."
      ]
    },
    {
      "heading": "Aspectos legais e contábeis",
      "paragraphs": [
        "A calculadora faz apenas a conta. A forma de distribuir lucros, os impostos envolvidos e os limites dependem do tipo de empresa e do regime tributário, e devem ser confirmados com o contador.",
        "Use os valores como apoio para a conversa com sócios e com o contador, e não como parecer contábil."
      ]
    }
  ]
};
