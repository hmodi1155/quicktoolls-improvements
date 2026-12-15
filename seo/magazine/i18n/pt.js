"use strict";
module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "Como assinar um PDF sem imprimir (grátis e privado)",
    meta: "Assine contratos, aluguéis e formulários PDF online sem imprimir nem escanear. Desenhe ou digite sua assinatura com privacidade no navegador.",
    intro: "Imprimir um PDF apenas para assinar à caneta e digitalizar de volta desperdiça papel, reduz a nitidez do documento e atrasa aprovações. Você pode adicionar uma assinatura desenhada ou digitada diretamente em qualquer página de um PDF em segundos, sem instalar o Adobe Acrobat nem enviar contratos confidenciais a servidores externos.",
    sections: [
      {
        h2: "Quando uma assinatura eletrônica em PDF é aceita",
        p: [
          "Para documentos comerciais e pessoais do dia a dia — contratos de aluguel, acordos de confidencialidade (NDA), contratos freelance, autorizações e formulários de RH — uma assinatura eletrônica com aparência manuscrita inserida no PDF é amplamente aceita nos EUA (ESIGN Act), Reino Unido, Canadá, Austrália e UE (assinatura eletrônica simples do eIDAS).",
          "Apenas atos jurídicos especializados (como escrituras em cartório ou licitações públicas que exigem certificado criptográfico) pedem um certificado digital PKI. Para todo o resto, posicionar uma assinatura limpa diretamente na linha de assinatura é rápido e reconhecido."
        ]
      },
      {
        h2: "Passo a passo: assine um PDF no navegador",
        steps: [
          "Abra a ferramenta Assinar PDF do Quicktoolls e arraste seu arquivo PDF para a área de envio (até 50 MB, processado localmente).",
          "Escolha o número exato da página onde está a linha de assinatura e selecione o tamanho desejado (Pequeno, Médio ou Grande) e a posição (Inferior esquerdo, Inferior central ou Inferior direito).",
          "Desenhe sua assinatura no painel branco com mouse, trackpad, dedo ou caneta stylus — ou digite seu nome no campo de assinatura digitada para gerar uma assinatura em itálico elegante. Alterne entre tinta preta ou azul conforme precisar.",
          "Clique em Assinar PDF e baixar. A ferramenta recorta o espaço em branco excedente ao redor da assinatura, respeita páginas giradas e salva uma nova cópia assinada sem alterar o arquivo original."
        ]
      },
      {
        h2: "Assinatura desenhada vs. digitada vs. com certificado",
        table: {
          headers: ["Tipo de assinatura", "Melhores usos", "Privacidade e configuração", "Exige certificado?"],
          rows: [
            ["Desenhada na tela", "Contratos, aluguéis, formulários escolares e de RH", "100% no navegador, zero uploads", "Não"],
            ["Texto em itálico digitado", "Assinatura rápida em teclados de desktop", "100% no navegador, acessível", "Não"],
            ["Baseada em certificado (PKI)", "Processos públicos, escrituras autenticadas", "Exige token ou smartcard de AC paga", "Sim"]
          ]
        }
      },
      {
        h2: "Exemplo prático: assinar um contrato de aluguel de 4 páginas",
        p: [
          "Suponha que o proprietário envie por e-mail um contrato de aluguel em PDF de 4 páginas com o campo de assinatura do inquilino no canto inferior direito da página 4. Em vez de procurar uma impressora, abra o arquivo em Assinar PDF, defina o número da página como 4, escolha Inferior direito e tamanho Médio, desenhe sua assinatura em tinta azul (destacando-a visualmente do texto preto impresso) e baixe o PDF assinado pronto para responder por e-mail."
        ]
      }
    ],
    faq: [
      ["Assinar um PDF online envia meu contrato para um servidor?", "Não. O Quicktoolls incorpora sua assinatura localmente dentro do navegador usando o motor PDF integrado, garantindo que contratos confidenciais nunca saiam do seu dispositivo."],
      ["Posso assinar um PDF no iPhone ou celular Android?", "Sim. O painel de assinatura aceita toque e caneta stylus em navegadores móveis sem precisar instalar aplicativo."],
      ["Assinar vai sobrescrever meu PDF original?", "Não. O navegador baixa um novo arquivo terminado em -signed.pdf mantendo seu documento original intacto."],
      ["E se a página do meu PDF estiver girada de lado?", "A ferramenta lê a rotação e a caixa de recorte de cada página para que sua assinatura fique na posição vertical correta."]
    ],
    conclusion: "Dispense a impressora e o scanner na próxima vez que receber um formulário. Abra a ferramenta gratuita Assinar PDF do Quicktoolls, adicione sua assinatura desenhada ou digitada localmente e envie um PDF nítido em menos de um minuto."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Como extrair texto de um PDF escaneado grátis (OCR)",
    meta: "Transforme páginas PDF escaneadas e fotos em texto editável com OCR gratuito no navegador para inglês, árabe, espanhol e hindi.",
    intro: "Se você já tentou selecionar texto dentro de um PDF escaneado e percebeu que a página inteira é uma imagem fixa, você precisa de Reconhecimento Óptico de Caracteres (OCR). O OCR moderno no navegador permite extrair texto editável de PDFs escaneados e fotos de documentos com privacidade, sem enviar arquivos sensíveis para uma API na nuvem.",
    sections: [
      {
        h2: "Por que não dá para copiar texto de PDFs escaneados",
        p: [
          "Os PDFs existem em dois tipos: PDFs gerados digitalmente (exportados do Word ou Google Docs, que guardam caracteres reais de texto) e PDFs baseados em imagem (criados por scanners ou câmeras de celular, que armazenam apenas pixels).",
          "Como PDFs baseados em imagem não têm camada de texto, a busca com Ctrl+F e o copiar/colar não funcionam. O OCR analisa o formato dos pixels, identifica linhas e letras e gera texto simples que você pode editar, citar ou traduzir."
        ]
      },
      {
        h2: "Passo a passo: extraia texto com OCR local no navegador",
        steps: [
          "Abra o OCR PDF do Quicktoolls e selecione seu PDF escaneado (até 10 páginas, 20 MB) ou uma foto nítida em PNG, JPG ou WebP do documento.",
          "Escolha o idioma principal do documento (inglês, árabe, espanhol ou hindi). Selecionar o modelo de idioma certo melhora drasticamente a precisão.",
          "Clique em Extrair texto do PDF. Na primeira execução, o navegador baixa o modelo de idioma local diretamente do Quicktoolls e executa o Tesseract WebAssembly no seu dispositivo.",
          "Revise o texto extraído página por página e clique em Copiar ou Baixar TXT para salvar um arquivo .txt editável."
        ]
      },
      {
        h2: "Dicas para maximizar a precisão do OCR",
        table: {
          headers: ["Fator da digitalização", "Configuração recomendada", "Por que importa"],
          rows: [
            ["Resolução", "200–300 DPI", "Texto pequeno de 9–10 pt fica borrado abaixo de 150 DPI"],
            ["Iluminação e contraste", "Luz uniforme, texto escuro no branco", "Sombras e dobras criam caracteres falsos"],
            ["Orientação", "Vertical (0°)", "Endireite páginas de lado primeiro com Girar PDF"],
            ["Modelo de idioma", "Corresponder ao alfabeto principal", "Evita erros em acentos, árabe ou devanágari"]
          ]
        }
      },
      {
        h2: "Exemplo prático: copiar cláusulas de uma fatura ou contrato escaneado",
        p: [
          "Em vez de redigitar uma fatura de equipamentos escaneada de 3 páginas em uma planilha, passe o arquivo pelo OCR PDF com o idioma adequado. Em segundos você obtém blocos separados por página para colar direto no Excel, Notion ou Word — e se o documento estiver girado, endireite-o antes com Girar páginas PDF para uma leitura mais precisa."
        ]
      }
    ],
    faq: [
      ["Meus documentos escaneados são enviados a um servidor OCR externo?", "Não. Tanto a renderização do PDF quanto o OCR do Tesseract rodam localmente na aba do seu navegador via WebAssembly."],
      ["Posso aplicar OCR em uma foto JPG ou PNG em vez de PDF?", "Sim. A ferramenta aceita arquivos PDF e imagens PNG, JPG ou WebP diretamente."],
      ["Por que o OCR às vezes erra anotações manuscritas?", "Os modelos LSTM do Tesseract são treinados principalmente em fontes impressas; letra de forma legível funciona razoavelmente bem, mas letra cursiva normalmente pede revisão manual."],
      ["Isso gera um PDF pesquisável ou texto editável?", "Gera texto simples limpo e editável que você pode copiar ou baixar como arquivo .txt."]
    ],
    conclusion: "Pare de redigitar páginas escaneadas manualmente. Passe sua digitalização na ferramenta gratuita OCR PDF do Quicktoolls e extraia texto editável com privacidade no navegador."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "Como remover metadados de um PDF antes de compartilhar",
    meta: "Remova nomes de autor ocultos, tags de software, datas e metadados XMP de qualquer PDF localmente no navegador antes de enviar.",
    intro: "Todo PDF exportado do Word, Pré-Visualização do macOS ou Adobe InDesign carrega silenciosamente metadados ocultos: seu nome completo, usuário corporativo, software de edição, datas de criação e fluxos XML (XMP) embutidos. Antes de enviar uma candidatura anônima, proposta comercial ou relatório público, limpar esses metadados leva apenas segundos.",
    sections: [
      {
        h2: "Quais metadados ocultos ficam dentro de um PDF?",
        p: [
          "Os PDFs guardam propriedades do documento em dois locais distintos: o dicionário Info clássico (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) e os fluxos modernos XML XMP /Metadata anexados ao catálogo ou a páginas individuais.",
          "Muitos limpadores online simples apenas apagam o dicionário Info — ou pior, gravam o nome do próprio site em Creator e Producer — deixando os fluxos XMP intactos. Uma limpeza de verdade remove tanto o dicionário Info quanto os fluxos XMP sem injetar tags substitutas."
        ]
      },
      {
        h2: "Passo a passo: limpe metadados de PDF com privacidade",
        steps: [
          "Abra o Removedor de Metadados PDF do Quicktoolls e selecione ou arraste seu arquivo PDF.",
          "Clique em Remover metadados PDF. A ferramenta analisa o dicionário Info e os fluxos XMP localmente no seu navegador.",
          "Baixe a cópia limpa (-metadata-clean.pdf) e confira o resumo na tela indicando quais campos foram removidos.",
          "Abra o PDF baixado no Adobe Reader, Chrome ou Pré-Visualização e pressione Ctrl+D (Cmd+D no Mac) para confirmar que as Propriedades do documento estão vazias."
        ]
      },
      {
        h2: "O que a remoção de metadados apaga — e o que não apaga",
        table: {
          headers: ["Elemento de dados", "Removido?", "Observações"],
          rows: [
            ["Autor, Título, Assunto, Palavras-chave", "Sim", "Apagado do dicionário Info"],
            ["Criador, Produtor e datas/horários", "Sim", "Salvo com updateMetadata: false"],
            ["Fluxos XML XMP /Metadata", "Sim", "Excluídos do catálogo e das páginas"],
            ["Texto visível, cabeçalhos, imagens", "Não", "Exige edição manual ou tarjamento (redaction)"]
          ]
        }
      },
      {
        h2: "Exemplo prático: enviar um artigo acadêmico anônimo ou proposta",
        p: [
          "Revisões por pares duplo-cegas e licitações competitivas costumam desclassificar arquivos que revelam o nome do autor ou da empresa nas Propriedades do documento. Passar o arquivo final pelo Removedor de Metadados PDF garante que seu nome de usuário e tags do software sumam mantendo o layout visual intacto."
        ]
      }
    ],
    faq: [
      ["Remover metadados altera a aparência ou impressão do meu PDF?", "Não. Conteúdo visual, fontes e layout permanecem idênticos; apenas dicionários ocultos de propriedades e fluxos XMP são removidos."],
      ["O Quicktoolls adiciona o próprio nome como Produtor do PDF?", "Não. O arquivo é salvo com a atualização automática de metadados desativada para não gravar nenhum Creator, Producer ou data substituta."],
      ["Remover metadados é o mesmo que tarjar texto confidencial?", "Não. A remoção de metadados limpa apenas propriedades ocultas do arquivo; nomes, logotipos ou comentários visíveis na página ainda precisam ser removidos antes de exportar."],
      ["Meus arquivos são enviados para algum servidor?", "Não. Todo o processamento do PDF acontece localmente no seu navegador."]
    ],
    conclusion: "Proteja sua privacidade antes de clicar em Enviar. Passe seu documento finalizado no Removedor de Metadados PDF do Quicktoolls para limpar propriedades ocultas em segundos."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Como achatar um formulário PDF preenchível antes de enviar",
    meta: "Trave campos preenchidos de formulários PDF em conteúdo estático para que as respostas não sejam editadas nem sumam em outros leitores.",
    intro: "Você já preencheu um formulário em PDF, enviou por e-mail e recebeu o aviso de que chegou totalmente em branco? Isso acontece porque diferentes leitores de PDF renderizam campos interativos AcroForm de modo inconsistente — e ainda os deixam editáveis. Achatar o PDF grava suas respostas permanentemente na página.",
    sections: [
      {
        h2: "Por que formulários PDF interativos falham entre leitores",
        p: [
          "Formulários PDF interativos armazenam suas respostas em objetos separados (widgets AcroForm) flutuando sobre a página. Quando alguém abre o arquivo na Pré-Visualização da Apple, em um navegador móvel ou no software RIP de uma gráfica, campos não achatados podem aparecer vazios, desalinhados ou editáveis por engano.",
          "O achatamento mescla cada campo de texto, caixa de seleção, botão de opção e menu suspenso diretamente nos gráficos da página para que o documento fique igual em qualquer dispositivo."
        ]
      },
      {
        h2: "Passo a passo: achate um formulário PDF em segundos",
        steps: [
          "Termine de preencher seu formulário PDF e salve-o no seu dispositivo.",
          "Abra o Achatar PDF do Quicktoolls e arraste o PDF preenchido para o seletor de arquivos.",
          "Clique em Achatar PDF. A ferramenta verifica a existência de campos AcroForm, converte-os em conteúdo estático e informa o número exato de campos travados.",
          "Abra o arquivo -flattened.pdf baixado e confirme que suas respostas aparecem com nitidez e não podem mais ser clicadas ou editadas."
        ]
      },
      {
        h2: "PDF achatado vs. PDF protegido por senha",
        table: {
          headers: ["Recurso", "PDF achatado", "PDF com senha"],
          rows: [
            ["Trava os valores do formulário", "Sim (permanente)", "Apenas se o leitor respeitar permissões"],
            ["Corrige campos em branco em leitores", "Sim", "Não"],
            ["Exige senha para abrir", "Não", "Opcional (senha de usuário)"],
            ["Ideal para", "Formulários de RH, fiscais e clientes", "Criptografar arquivos sigilosos"]
          ]
        }
      },
      {
        h2: "Exemplo prático: travar um formulário fiscal ou de cadastro",
        p: [
          "Depois de preencher os dados da empresa em um formulário W-9 ou ficha cadastral preenchível, assine-o com Assinar PDF e passe-o pelo Achatar PDF. Destinatários no Windows, macOS e celular verão exatamente os mesmos dados travados, sem risco de alguém sobrescrever um número fiscal ou caixa marcada."
        ]
      }
    ],
    faq: [
      ["Campos de um PDF achatado podem ser editados depois?", "Não. O achatamento transforma os widgets do formulário em conteúdo estático de forma permanente; mantenha sempre seu PDF editável original caso precise revisar algo."],
      ["E se eu enviar um PDF sem campos interativos?", "O Quicktoolls identifica que não há campos AcroForm e avisa você em vez de modificar o arquivo sem necessidade."],
      ["Achatar remove links ou comentários de nota adesiva?", "O achatamento atua especificamente sobre campos interativos de formulário; links comuns da página e anotações fora do formulário podem continuar interativos."],
      ["Meu formulário preenchido é enviado para um servidor?", "Não. Tudo roda localmente no seu navegador para manter seus dados pessoais e financeiros no seu dispositivo."]
    ],
    conclusion: "Garanta que seus formulários cheguem exatamente como foram preenchidos. Use a ferramenta gratuita Achatar PDF do Quicktoolls para travar campos interativos localmente antes de enviar ou imprimir."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Como dividir um PDF grande para anexar em e-mail",
    meta: "Divida PDFs pesados em partes menores de 5 MB, 10 MB ou 20 MB para Gmail, Outlook e portais de envio, com privacidade no navegador.",
    intro: "Nada atrasa mais um prazo do que um e-mail voltar com o erro 'O anexo excede o limite máximo permitido'. Quando comprimir um PDF pesado de várias páginas não basta — ou quando você não pode perder qualidade de imagem — dividir o PDF por tamanho alvo permite enviar páginas nítidas dentro de qualquer limite.",
    sections: [
      {
        h2: "Limites comuns de anexos em e-mails e portais",
        table: {
          headers: ["Serviço / Plataforma", "Tamanho máx. de anexo", "Alvo de divisão recomendado"],
          rows: [
            ["Gmail (envio)", "25 MB no total", "15–18 MB (considera sobrecarga Base64)"],
            ["Outlook / Microsoft 365", "20 MB padrão", "12–15 MB"],
            ["Yahoo Mail", "25 MB no total", "15–18 MB"],
            ["Portais de vagas, vistos e universidades", "2 MB – 10 MB", "2 MB, 5 MB ou 8 MB"]
          ]
        }
      },
      {
        h2: "Por que os limites de e-mail são menores do que parecem",
        p: [
          "Os protocolos de e-mail codificam anexos binários em Base64, o que aumenta o tamanho de um PDF em cerca de 33%. Um PDF de 19 MB vira ~25,3 MB em trânsito e pode falhar em uma caixa postal com limite de 25 MB. Escolher um alvo 25–30% abaixo do teto oficial evita devoluções."
        ]
      },
      {
        h2: "Passo a passo: divida um PDF por megabytes alvo",
        steps: [
          "Abra o Dividir PDF por Tamanho do Quicktoolls e selecione seu PDF grande (até 150 MB).",
          "Digite o tamanho alvo por parte em megabytes — por exemplo, 5 MB para portais rígidos ou 15 MB para Gmail/Outlook (decimais como 0.5 MB ou 2.5 MB são aceitos).",
          "Clique em Dividir PDF por tamanho. O navegador agrupa páginas sequenciais em partes sem recomprimir nem borrar o conteúdo.",
          "Baixe as partes individualmente ou clique em Baixar tudo (ZIP) para salvar todas as partes numeradas de uma vez."
        ]
      },
      {
        h2: "Exemplo prático: enviar um portfólio de arquitetura de 38 MB pelo Outlook",
        p: [
          "Se seu portfólio de 24 páginas tem 38 MB e o Outlook limita anexos a 20 MB, informe 12 MB como tamanho alvo. O Quicktoolls divide o PDF em três partes sequenciais limpas (parte 1, parte 2, parte 3) exibindo os intervalos exatos de páginas para enviar em três e-mails organizados."
        ]
      }
    ],
    faq: [
      ["Dividir um PDF por tamanho reduz a qualidade de imagens ou texto?", "Não. As páginas são copiadas sem perda para arquivos PDF menores, sem renderizar novamente nem borrar imagens."],
      ["Por que uma parte ficou ligeiramente acima do tamanho alvo?", "Se uma única página contém uma digitalização em altíssima resolução maior que o alvo definido, ela não pode ser dividida mais; a ferramenta a coloca em uma parte própria e avisa você."],
      ["Quando devo comprimir um PDF em vez de dividir?", "Se um portal aceita apenas um arquivo abaixo de 200 KB ou 1 MB, use Comprimir PDF para 200KB; se puder enviar vários arquivos mantendo qualidade máxima de impressão, divida por tamanho."],
      ["Meus arquivos PDF são enviados durante a divisão?", "Não. Toda a divisão e criação do ZIP acontecem localmente no seu navegador."]
    ],
    conclusion: "Acabe com erros de anexo grande sem abrir mão da qualidade do documento. Use o Dividir PDF por Tamanho do Quicktoolls para separar PDFs pesados em partes prontas para envio em segundos."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "Como numerar páginas de um PDF pulando a capa",
    meta: "Numere páginas de PDF na margem superior ou inferior, comece de qualquer número e pule a capa — grátis e privado no navegador.",
    intro: "Depois de juntar vários PDFs em um único relatório, TCC ou proposta comercial, as páginas raramente têm numeração contínua — e quase ninguém quer um '1' estampado na capa. Você pode adicionar números de página limpos e bem alinhados a qualquer PDF pulando a capa em menos de um minuto.",
    sections: [
      {
        h2: "Por que capas não devem ser numeradas",
        p: [
          "Normas acadêmicas e editoriais (ABNT, APA, MLA, Chicago e relatórios corporativos) deixam a capa sem número para manter o visual limpo, iniciando a numeração na página 2 — seja como '1' (primeira página de conteúdo) ou '2' (segunda página do documento).",
          "Quando você reúne capítulos exportados de diferentes programas usando Juntar PDFs, aplicar uma nova numeração ao final cria uma sequência única e profissional."
        ]
      },
      {
        h2: "Passo a passo: numere páginas de PDF pulando a página 1",
        steps: [
          "Abra Adicionar Números de Página ao PDF no Quicktoolls e arraste seu PDF combinado para o seletor.",
          "Defina o Número inicial como 1 (ou 2 se quiser que a segunda página apareça como '2').",
          "Escolha a Posição desejada: Inferior central, Inferior direito, Superior central ou Superior direito.",
          "Marque Pular primeira página (capa) e clique em Adicionar números de página para baixar o PDF numerado."
        ]
      },
      {
        h2: "Como escolher a melhor posição para os números de página",
        table: {
          headers: ["Tipo de documento", "Posição recomendada", "Configuração da capa"],
          rows: [
            ["Relatórios e propostas comerciais", "Inferior direito", "Pular primeira página, começar em 1"],
            ["Trabalhos acadêmicos (ABNT / APA)", "Superior direito", "Pular capa conforme norma"],
            ["Manuais e apostilas impressas", "Inferior central", "Pular capa, começar em 1"],
            ["Anexos e processos jurídicos", "Inferior direito", "Numerar todas as páginas a partir de 1"]
          ]
        }
      },
      {
        h2: "Exemplo prático: montar uma apresentação trimestral de 15 páginas",
        p: [
          "Junte capa, resumo executivo e anexo financeiro com Juntar PDFs e abra Adicionar Números de Página ao PDF. Escolha Inferior direito, ative Pular primeira página e comece em 1. Tanto páginas em retrato quanto em paisagem ficam alinhadas porque a ferramenta lê a rotação e a caixa de recorte de cada página."
        ]
      }
    ],
    faq: [
      ["Os números de página vão sobrepor o texto do meu rodapé atual?", "Os números são inseridos na margem externa de 24 pt. Vale conferir a primeira e a última página numerada se o documento já tiver rodapés muito próximos da borda."],
      ["Funciona em PDFs com páginas em retrato e paisagem misturadas?", "Sim. A ferramenta lê as dimensões visíveis e a rotação de cada página para manter os números na posição correta."],
      ["Posso começar a numeração a partir de um número maior que 1?", "Sim. Digite qualquer número inteiro (como 15 para o Capítulo 2) no campo Número inicial."],
      ["Meu PDF é enviado para um servidor?", "Não. A numeração de páginas roda localmente no seu navegador."]
    ],
    conclusion: "Dê um acabamento impecável a relatórios e propostas combinadas. Abra Adicionar Números de Página ao PDF no Quicktoolls para numerar com limpeza e preservar a capa."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "Como converter fotos HEIC do iPhone para JPG no Windows",
    meta: "Converta fotos HEIC e HEIF do iPhone para JPG padrão no Windows ou qualquer navegador — converta até 20 fotos em lote com privacidade.",
    intro: "Os iPhones salvam fotos em HEIC (High Efficiency Image Container) por padrão para economizar espaço, mas PCs com Windows, editores antigos e muitos sites governamentais ou de vagas ainda rejeitam arquivos .heic. Você pode converter até 20 fotos HEIC para JPG diretamente no navegador sem pagar extensões do Windows nem enviar fotos privadas.",
    sections: [
      {
        h2: "Por que o Windows e portais web rejeitam arquivos HEIC",
        p: [
          "O formato HEIC usa o codec HEVC (H.265), que envolve licenciamento de patentes. Por isso, o Windows exige uma Extensão de Vídeo HEVC separada para visualizar HEIC nativamente, e a maioria dos formulários web ainda aceita apenas .jpg, .png e .webp.",
          "Converter HEIC para JPG garante compatibilidade universal em qualquer sistema operacional, cliente de e-mail, CMS e quiosque de impressão."
        ]
      },
      {
        h2: "Passo a passo: converta HEIC para JPG em lote com privacidade",
        steps: [
          "Abra o Conversor HEIC para JPG do Quicktoolls e arraste até 20 fotos .heic ou .heif para a área de arquivos.",
          "Escolha a qualidade JPG desejada: Arquivo menor (78%), Equilibrada (88% — recomendada para a maioria das fotos) ou Alta qualidade (94%).",
          "Clique em Converter HEIC para JPG. O decodificador WebAssembly local integrado converte cada imagem direto no seu dispositivo.",
          "Baixe as fotos uma a uma ou clique em Baixar todos os JPGs (ZIP) para salvar o lote inteiro de uma só vez."
        ]
      },
      {
        h2: "HEIC vs. JPG: comparação rápida",
        table: {
          headers: ["Característica", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Tamanho típico do arquivo", "30–50% menor que JPG", "Um pouco maior, bem otimizado"],
            ["Suporte no Windows e portais", "Limitado sem extensões", "Universal (100% compatível)"],
            ["E-mail e redes sociais", "Frequentemente convertido", "Funciona em qualquer lugar na hora"],
            ["Melhor para", "Economizar espaço no iPhone", "Upload, impressão e compartilhamento"]
          ]
        }
      },
      {
        h2: "Dica extra: evite que futuras transferências do iPhone saiam em HEIC",
        p: [
          "No iPhone, acesse Ajustes → Fotos → Transferir para Mac ou PC e escolha Automático. Ao conectar o celular ao Windows via USB, o iOS transferirá arquivos JPG compatíveis automaticamente — e para os arquivos HEIC que já estão no computador, o Quicktoolls converte tudo em segundos."
        ]
      }
    ],
    faq: [
      ["Minhas fotos pessoais do iPhone são enviadas a um servidor na nuvem?", "Não. O Quicktoolls executa o decodificador HEIC localmente no navegador usando WebAssembly, então suas fotos nunca saem do dispositivo."],
      ["Posso converter várias fotos HEIC de uma vez?", "Sim. Selecione até 20 arquivos HEIC ou HEIF (até 30 MB cada) e baixe individualmente ou em um único arquivo ZIP."],
      ["Converter HEIC para JPG reduz a qualidade da foto?", "Nos níveis Equilibrada (88%) ou Alta qualidade (94%), a diferença visual é praticamente imperceptível ao olho humano."],
      ["Funciona também no Mac, Chromebook e Android?", "Sim. Funciona em qualquer navegador moderno de computador ou celular."]
    ],
    conclusion: "Precisa das suas fotos do iPhone em JPG agora? Abra o Conversor HEIC para JPG gratuito do Quicktoolls e converta tudo em lote com privacidade em segundos."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "Como converter imagens AVIF para JPG para qualquer app",
    meta: "Salvou uma imagem da web em .avif e o Word, Photoshop ou CMS não abre? Converta AVIF para JPG padrão com privacidade no navegador.",
    intro: "Sites modernos entregam cada vez mais imagens em AVIF porque esse formato reduz drasticamente o peso da página. O problema surge quando você salva a imagem no computador e descobre que Microsoft Word, PowerPoint, versões antigas do Photoshop ou ferramentas de e-mail não abrem .avif. Converter AVIF para JPG resolve isso na hora.",
    sections: [
      {
        h2: "Por que imagens baixadas da web são salvas como .avif",
        p: [
          "O AVIF (AV1 Image File Format) gera arquivos menores que JPEG e WebP, fazendo com que CDNs como a Cloudflare e grandes e-commerces entreguem esse formato automaticamente para Chrome, Edge, Firefox e Safari.",
          "Embora os navegadores decodifiquem AVIF nativamente, muitos programas de desktop, pacotes Office e gráficas ainda esperam arquivos JPEG ou PNG padrão."
        ]
      },
      {
        h2: "Passo a passo: converta AVIF para JPG localmente",
        steps: [
          "Abra o Conversor AVIF para JPG do Quicktoolls e arraste seu arquivo .avif para o seletor.",
          "Ajuste o controle de qualidade JPG (85–92% preserva detalhes nítidos para apresentações e publicação web).",
          "Clique em Converter para JPG. Como o navegador já possui decodificador AVIF nativo, a conversão é instantânea e sem uploads.",
          "Confira a prévia e clique em Baixar JPG para salvar sua imagem compatível."
        ]
      },
      {
        h2: "AVIF vs. WebP vs. JPG",
        table: {
          headers: ["Formato", "Compressão", "Transparência", "Suporte em apps e desktop"],
          rows: [
            ["AVIF", "Arquivos menores", "Sim", "Em expansão (incompatível em apps antigos)"],
            ["WebP", "Muito boa", "Sim", "Forte em navegadores, misto em apps Office"],
            ["JPG", "Boa", "Não (fundo branco)", "Universal em todo app e dispositivo"]
          ]
        }
      },
      {
        h2: "Exemplo prático: inserir foto de produto no PowerPoint ou Word",
        p: [
          "Se o site de um fornecedor salva fotos de produtos como .avif e o PowerPoint recusa inseri-las, converta cada arquivo em AVIF para JPG com 90% de qualidade. Recortes com fundo transparente recebem automaticamente um fundo branco limpo, integrando-se bem em slides brancos."
        ]
      }
    ],
    faq: [
      ["O que acontece com áreas transparentes ao converter AVIF para JPG?", "O formato JPEG não suporta transparência, então os pixels transparentes são preenchidos com fundo branco limpo em vez de ficarem pretos."],
      ["Esta ferramenta funciona offline depois que a página carrega?", "Sim. Ela usa o decodificador AVIF nativo do navegador e HTML5 canvas, sem acionar nenhum servidor externo."],
      ["Posso também redimensionar a imagem após converter?", "Sim. Abra o Redimensionador de Imagens em Pixels se precisar de medidas exatas para um blog ou formulário."],
      ["Por que meu navegador disse que não consegue abrir um arquivo AVIF?", "Verifique se você usa uma versão atual do Chrome, Edge, Firefox ou Safari (16+), que já incluem decodificação nativa de AVIF."]
    ],
    conclusion: "Não fique mais travado com um download .avif que não abre. Converta qualquer imagem AVIF para JPG universal com privacidade usando o Conversor AVIF para JPG do Quicktoolls."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Como redimensionar fotos para sites sem perder qualidade",
    meta: "Veja as dimensões em pixels e formatos ideais (WebP, JPG, PNG) para redimensionar fotos, acelerar sites e melhorar os Core Web Vitals.",
    intro: "Subir uma foto bruta de 4000×3000 tirada no celular direto em um blog ou loja virtual pode adicionar 4 MB desnecessários a uma única página — prejudicando os Core Web Vitals (LCP) do Google e as conversões no celular. Redimensionar para o tamanho máximo real exibido no layout mantém as fotos nítidas com uma fração do peso.",
    sections: [
      {
        h2: "Dimensões em pixels recomendadas para usos comuns na web",
        table: {
          headers: ["Uso / Posição", "Largura recomendada", "Proporção", "Melhor formato"],
          rows: [
            ["Banner hero em largura total", "1600–1920 px", "16:9", "WebP ou JPG (80–85%)"],
            ["Imagem no corpo de post de blog", "1200 px", "16:9 ou 4:3", "WebP ou JPG (82%)"],
            ["Foto de produto em e-commerce", "1000–1200 px", "1:1", "WebP ou JPG (85%)"],
            ["Open Graph / prévia social", "1200 × 630 px", "1.91:1", "JPG ou PNG"],
            ["Avatar / foto de perfil", "400 × 400 px", "1:1", "WebP ou PNG"]
          ]
        }
      },
      {
        h2: "3 regras para redimensionar com nitidez e sem distorção",
        p: [
          "1. Preserve sempre a proporção: nunca force uma foto 4:3 em uma caixa 16:9 esticando pixels — recorte antes se precisar de outra proporção.",
          "2. Nunca amplie imagens pequenas: aumentar uma miniatura de 400 px para 1200 px só cria borrões e arquivos maiores.",
          "3. Redimensione uma única vez a partir do original: salvar um JPEG várias vezes recodifica blocos de compressão a cada salvamento."
        ]
      },
      {
        h2: "Passo a passo: redimensione imagens em pixels localmente",
        steps: [
          "Abra o Redimensionador de Imagens por Pixels do Quicktoolls e arraste sua foto original.",
          "Digite a Largura máxima desejada (ex.: 1200) e deixe Altura máxima em branco para manter a proporção ou defina um limite máximo.",
          "Escolha o Formato de saída (WebP para páginas mais leves, JPG para compatibilidade universal, PNG para gráficos nítidos de interface) e ajuste a Qualidade.",
          "Clique em Redimensionar imagem para conferir as dimensões e o tamanho exatos e baixe o arquivo pronto."
        ]
      }
    ],
    faq: [
      ["O que acontece se eu informar a largura e deixar a altura em branco?", "O Quicktoolls calcula automaticamente a altura proporcional exata para que sua foto nunca fique esticada."],
      ["A ferramenta vai ampliar uma foto menor que a largura desejada?", "Não. Ela nunca amplia imagens menores, evitando resultados borrados ou pixelados."],
      ["Devo escolher WebP, JPG ou PNG para meu site?", "Use WebP (80–85% de qualidade) na maioria das fotos web — costuma ser 25–35% menor que JPG com qualidade visual equivalente. Use PNG apenas para ícones nítidos ou capturas que exigem bordas sem perda."],
      ["Minhas imagens são enviadas para algum servidor?", "Não. O redimensionamento acontece localmente no canvas do seu navegador."]
    ],
    conclusion: "Imagens mais leves significam melhor ranqueamento e visitantes mais satisfeitos. Redimensione suas fotos com precisão em pixels usando o Redimensionador de Imagens por Pixels do Quicktoolls."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Como colocar marca d'água em fotos antes de postar",
    meta: "Adicione marcas d'água de texto limpas e sutis em fotos para portfólios, anúncios e imóveis — grátis e com privacidade no navegador.",
    intro: "Seja ao enviar provas para clientes, anunciar produtos artesanais ou publicar fotos de imóveis, uma marca d'água sutil protege seus créditos sem estragar a foto. Veja como aplicar marcas d'água profissionais localmente sem instalar editores pesados.",
    sections: [
      {
        h2: "Onde posicionar a marca d'água para que funcione",
        p: [
          "Uma marca d'água minúscula escondida no canto inferior pode ser recortada em dois segundos. Por outro lado, uma faixa opaca chamativa no meio da imagem atrapalha compradores legítimos.",
          "O ponto ideal é uma marca d'água de texto semitransparente (20–35% de opacidade) posicionada levemente fora do centro sobre uma área com detalhes ou repetida suavemente em mosaico em provas de clientes."
        ]
      },
      {
        h2: "Passo a passo: adicione marca d'água de texto no navegador",
        steps: [
          "Abra a ferramenta Marca d'Água em Imagens do Quicktoolls e selecione sua foto.",
          "Digite o nome da marca, domínio (ex.: © estudio.exemplo) ou 'PROVA' no campo de texto.",
          "Ajuste tamanho da fonte, opacidade (comece em 25–35%), cor e posição (canto, centro ou mosaico) acompanhando a prévia ao vivo.",
          "Clique em Aplicar marca d'água e baixar para salvar uma cópia protegida sem alterar a foto original."
        ]
      },
      {
        h2: "Configurações de marca d'água por tipo de uso",
        table: {
          headers: ["Caso de uso", "Opacidade", "Posição", "Texto recomendado"],
          rows: [
            ["Fotos de portfólio / blog", "20–30%", "Inferior direito (com margem)", "© SuaMarca.com"],
            ["Provas para clientes", "30–40%", "Centro ou Mosaico", "PROVA — NÃO IMPRIMIR"],
            ["Imóveis / anúncios", "25–35%", "Centro inferior", "Nome da Imobiliária"],
            ["Prévia de produtos digitais", "35–45%", "Diagonal / Mosaico", "APENAS PRÉVIA"]
          ]
        }
      }
    ],
    faq: [
      ["Colocar marca d'água altera meu arquivo original?", "Não. O navegador exporta uma nova imagem com marca d'água e nunca sobrescreve o arquivo original."],
      ["Devo usar texto branco ou preto na marca d'água?", "Texto branco com 25–35% de opacidade funciona bem sobre fundos escuros ou variados; texto escuro fica melhor em céus claros ou fundos brancos de estúdio."],
      ["Também posso colocar marca d'água em um PDF?", "Sim. Use Adicionar Marca d'Água em PDF do Quicktoolls para documentos PDF de várias páginas (inclusive com suporte Unicode e árabe)."],
      ["Minhas fotos são enviadas a um servidor?", "Não. Tudo é desenhado localmente no seu navegador."]
    ],
    conclusion: "Proteja suas fotografias e imagens de produtos antes de publicar. Adicione uma marca d'água personalizada em segundos com a ferramenta Marca d'Água em Imagens do Quicktoolls."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Imagem em Base64 Data URI: quando usar (e quando evitar)",
    meta: "Saiba converter imagens em Base64 Data URI para HTML e CSS, entenda o aumento de 33% no tamanho e veja quando embutir imagens ajuda.",
    intro: "Converter uma imagem em Base64 Data URI permite incorporá-la diretamente dentro de uma tag HTML <img> ou em um CSS background-image, eliminando uma requisição de rede extra. Em ícones minúsculos de interface, isso pode acelerar a renderização; em fotos grandes, infla sua folha de estilos e prejudica o cache. Saber o limite economiza milissegundos reais.",
    sections: [
      {
        h2: "Como funciona um Base64 Data URI",
        p: [
          "Um Data URI codifica os bytes binários da imagem em caracteres ASCII imprimíveis precedidos pelo tipo MIME, como data:image/png;base64,iVBORw0KGgo.... Como o navegador já recebe os bytes dentro da resposta HTML ou CSS, ele exibe a imagem na hora sem uma segunda ida HTTP.",
          "A contrapartida: a codificação Base64 aumenta o tamanho dos dados em cerca de 33% (cada 3 bytes binários viram 4 caracteres ASCII), e imagens embutidas não podem ficar em cache separadamente do arquivo HTML ou CSS."
        ]
      },
      {
        h2: "Quando incorporar inline vs. servir arquivos de imagem normais",
        table: {
          headers: ["Tipo de recurso", "Tamanho típico", "Usar Base64 Data URI?", "Por quê"],
          rows: [
            ["Ícones minúsculos de UI / marcadores", "< 2 KB", "Sim (ótima opção)", "Evita sobrecarga de requisição extra"],
            ["Relatórios ou e-mails HTML de arquivo único", "< 20 KB", "Sim", "Autocontido, sem links quebrados"],
            ["Banners hero e fotografias", "> 20 KB", "Não", "Infla HTML/CSS e quebra o cache do navegador"],
            ["Logotipos vetoriais", "Qualquer", "Prefira <svg> inline", "Menor e mais nítido que PNG em Base64"]
          ]
        }
      },
      {
        h2: "Passo a passo: gere trechos HTML e CSS prontos para colar",
        steps: [
          "Abra o Conversor de Imagem para Base64 do Quicktoolls e arraste seu ícone ou imagem pequena (até 10 MB).",
          "Compare o tamanho original exato do arquivo com o tamanho do texto Base64 exibido automaticamente.",
          "Copie o Data URI completo, a string Base64 pura ou os trechos prontos de CSS background-image e HTML <img>.",
          "Precisa inspecionar uma string Base64 existente? Cole no painel inferior Data URI → imagem para visualizar e baixar o arquivo decodificado."
        ]
      }
    ],
    faq: [
      ["Por que o Base64 é cerca de 33% maior que a imagem original?", "O Base64 representa cada 3 bytes (24 bits) de dados binários como 4 caracteres ASCII (6 bits cada), gerando uma expansão de 4:3 (~33,3%) antes do gzip ou Brotli."],
      ["Base64 funciona em assinaturas de e-mail HTML?", "Alguns clientes de e-mail (como o Gmail na web) bloqueiam URIs data: por segurança. Teste no cliente de destino ou hospede logotipos públicos via HTTPS."],
      ["Posso decodificar um Base64 Data URI de volta para PNG ou JPG?", "Sim. Cole qualquer string data:image/...;base64,... no painel inferior do Conversor de Imagem para Base64 para visualizar e baixar com a extensão correta."],
      ["Minha imagem é enviada para algum servidor na conversão?", "Não. A conversão usa a API local FileReader do seu navegador."]
    ],
    conclusion: "Precisa de um Data URI rápido para HTML ou CSS — ou quer inspecionar uma imagem codificada? Use o Conversor de Imagem para Base64 do Quicktoolls localmente no navegador."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "Como decodificar e inspecionar tokens JWT com segurança",
    meta: "Decodifique cabeçalhos, payloads e claims exp/nbf/iat de JSON Web Tokens localmente no navegador e evite falhas de segurança em JWT.",
    intro: "Quando uma API retorna 401 Unauthorized de repente, inspecionar o JSON Web Token (JWT) costuma revelar o motivo em segundos: um claim exp expirado, um aud divergente ou um escopo ausente. Como payloads JWT são apenas codificados em Base64URL — e não criptografados — decodifique-os sempre localmente no navegador, nunca colando tokens de produção em servidores remotos.",
    sections: [
      {
        h2: "Anatomia de um JSON Web Token (Header.Payload.Signature)",
        p: [
          "Um JWT assinado padrão (JWS) tem três segmentos codificados em Base64URL separados por pontos: o Header (definindo alg e typ), o Payload (contendo claims registrados como iss, sub, aud, exp, nbf, iat e claims customizados) e a Signature (que valida criptograficamente a integridade).",
          "Um token criptografado (JWE) possui cinco segmentos separados por pontos e não pode ser lido sem a chave de descriptografia."
        ]
      },
      {
        h2: "Passo a passo: inspecione um JWT localmente sem fazer upload",
        steps: [
          "Abra o Decodificador JWT do Quicktoolls e cole seu token (com ou sem o prefixo 'Bearer ').",
          "Examine os blocos JSON formatados de Header e Payload e use Copiar header ou Copiar payload conforme precisar.",
          "Confira a tabela de claims registrados: timestamps de exp, nbf e iat são convertidos automaticamente para datas legíveis ISO 8601 em UTC, sinalizando tokens expirados ou ainda inativos.",
          "Fique atento ao alerta vermelho alg: 'none', que indica um token sem assinatura e inseguro."
        ]
      },
      {
        h2: "Claims registrados mais comuns em JWT",
        table: {
          headers: ["Claim", "Significado", "Dica de depuração"],
          rows: [
            ["exp", "Expiration Time (segundos Unix)", "Compare com o horário UTC atual; diferença de relógio gera 401"],
            ["nbf", "Not Before (segundos Unix)", "Token inválido até este timestamp passar"],
            ["iat", "Issued At (segundos Unix)", "Útil para verificar idade do token e tempo de renovação"],
            ["iss / aud", "Issuer / Audience", "Precisam bater exatamente com seu provedor de auth e ID da API"],
            ["sub", "Subject (ID do usuário)", "Identifica o usuário autenticado ou conta de serviço"]
          ]
        }
      },
      {
        h2: "Lembrete crítico de segurança: decodificar não é verificar",
        p: [
          "Qualquer pessoa pode decodificar o header e o payload de um JWT — e falsificar um payload sem assinatura. Um decodificador no navegador apenas comprova que o token é estruturalmente legível. Seu backend deve sempre validar a assinatura criptográfica com o segredo confiável ou chave pública JWKS e rejeitar explicitamente alg: 'none'."
        ]
      }
    ],
    faq: [
      ["É seguro colar um JWT no Decodificador JWT do Quicktoolls?", "A decodificação roda 100% localmente em JavaScript sem requisições de rede. Mesmo assim, boa prática de segurança é usar tokens de homologação ou expirados em vez de tokens admin ativos de produção em qualquer site."],
      ["Por que meu JWT tem 5 partes separadas por pontos em vez de 3?", "Um token com 5 partes é um JWE (JSON Web Encryption) criptografado, não um JWS assinado; portanto, seu payload está criptografado e ilegível sem a chave privada."],
      ["Por que exp mostra segundos em vez de milissegundos?", "A RFC 7519 define valores NumericDate (exp, nbf, iat) em segundos Unix desde 1970-01-01T00:00:00Z, e não em milissegundos de JavaScript."],
      ["Esta ferramenta consegue validar minha assinatura HMAC ou RSA?", "Não. A verificação de assinatura requer seu segredo privado ou endpoint JWKS e deve ser feita no backend ou na sua suíte de testes local."]
    ],
    conclusion: "Depure cabeçalhos de autenticação mais rápido sem vazar tokens para terceiros. Cole seu token no Decodificador JWT do Quicktoolls para inspeção local instantânea."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "Guia rápido de Regex em JavaScript com exemplos práticos",
    meta: "Domine expressões regulares em JavaScript com exemplos reais de e-mails, URLs, grupos de captura e flags (g, i, m, s, u) testando ao vivo.",
    intro: "Expressões regulares podem transformar 40 linhas frágeis de manipulação de strings em um único padrão limpo — ou quebrar casos extremos silenciosamente se uma flag estiver errada. Este guia prático de regex em JavaScript reúne os padrões que desenvolvedores usam no dia a dia, com dicas para testar ao vivo.",
    sections: [
      {
        h2: "Flags essenciais de Regex em JavaScript",
        table: {
          headers: ["Flag", "Nome", "O que altera"],
          rows: [
            ["g", "Global", "Encontra todas as ocorrências em vez de parar na primeira"],
            ["i", "Case-insensitive", "Trata A e a da mesma forma"],
            ["m", "Multiline", "^ e $ casam com início/fim de cada linha, não só da string inteira"],
            ["s", "dotAll", "Permite que . case com quebras de linha (\\n)"],
            ["u", "Unicode", "Ativa propriedades Unicode (\\p{L}) e pares substitutos de emojis"]
          ]
        }
      },
      {
        h2: "6 padrões Regex de JavaScript prontos para copiar",
        steps: [
          "Data ISO (YYYY-MM-DD): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — usa grupos de captura nomeados.",
          "Validação de slug de URL: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — garante letras minúsculas, dígitos e hifens simples.",
          "Cor Hex (#RGB ou #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Extrair todas as hashtags (seguro para Unicode com flag u): #[\\p{L}\\p{N}_]+.",
          "Validação básica de e-mail: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (deixe a validação completa de entrega para o e-mail de confirmação).",
          "Palavras repetidas seguidas: \\b(\\w+)\\s+\\1\\b (com flags gi) — detecta erros como 'de de'."
        ]
      },
      {
        h2: "Passo a passo: teste padrões com segurança antes de publicar",
        p: [
          "Abra o Testador de Regex do Quicktoolls, informe seu padrão, marque as flags exatas (g, i, m, s, u) e cole um texto realista de várias linhas. As ocorrências são destacadas em tempo real e tanto os grupos numerados ($1, $2) quanto os nomeados aparecem em uma tabela clara para conferir posições antes de levar o código para produção."
        ]
      },
      {
        h2: "Como evitar backtracking catastrófico (ReDoS)",
        p: [
          "Nunca aninhe quantificadores ambíguos como (a+)+$ em entradas de usuários não confiáveis — uma única string malformada pode travar o event loop do Node.js. Prefira classes explícitas como [^\\s@]+ e mantenha seus padrões ancorados."
        ]
      }
    ],
    faq: [
      ["Por que minha regex só casa uma vez quando desmarco a flag g?", "Sem a flag global (g), o RegExp.exec() do JavaScript para após a primeira ocorrência — espelhando o comportamento de String.prototype.match() em JS."],
      ["Quando devo ativar a flag u (Unicode)?", "Ative u sempre que trabalhar com alfabetos não latinos (árabe, hindi, CJK), letras acentuadas ou emojis; sem u, o JavaScript divide emojis de 4 bytes em duas unidades UTF-16."],
      ["O Testador de Regex do Quicktoolls usa o mesmo motor do navegador?", "Sim. Ele usa o motor RegExp nativo de JavaScript do seu navegador, então sintaxe e grupos nomeados correspondem exatamente ao JS real."],
      ["Meus textos de teste são enviados a um servidor?", "Não. Tudo é executado localmente no seu navegador."]
    ],
    conclusion: "Valide cada grupo de captura e caso extremo antes do commit. Teste seus padrões ao vivo no Testador de Regex do Quicktoolls."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Timestamp Unix: segundos vs. milissegundos explicados",
    meta: "Corrija bugs de datas em 1970 ou no ano 56000 entendendo segundos Unix (10 dígitos) vs. milissegundos JS (13 dígitos), UTC e ISO 8601.",
    intro: "Se seu aplicativo já exibiu a data de cadastro de um usuário como 20 de janeiro de 1970 — ou o ano 56.942 — você esbarrou no clássico erro de unidade em timestamps Unix. Segundos (10 dígitos) e milissegundos (13 dígitos) parecem muito semelhantes em logs JSON, mas trocá-los quebra expirações, gráficos e tokens JWT.",
    sections: [
      {
        h2: "Segundos vs. milissegundos em linguagens e APIs populares",
        table: {
          headers: ["Plataforma / Padrão", "Unidade padrão", "Exemplo (2026-11-30T12:00:00Z)", "Dígitos"],
          rows: [
            ["JavaScript (Date.now())", "Milissegundos", "1796040000000", "13 dígitos"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milissegundos", "1796040000000", "13 dígitos"],
            ["Python (time.time()) / PHP / Go", "Segundos", "1796040000", "10 dígitos"],
            ["JWT (exp, iat, nbf) e API da Stripe", "Segundos", "1796040000", "10 dígitos"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Segundos", "1796040000", "10 dígitos"]
          ]
        }
      },
      {
        h2: "Por que passar segundos para new Date() mostra janeiro de 1970",
        p: [
          "O new Date(valor) do JavaScript espera milissegundos. Se você passar um timestamp Unix de 10 dígitos como 1796040000 direto em new Date(1796040000), o JavaScript interpreta como 1,79 bilhão de milissegundos (~20,7 dias após 1º de janeiro de 1970). Multiplicar por 1000 resolve na hora: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Passo a passo: converta qualquer timestamp epoch ou data ISO",
        steps: [
          "Abra o Conversor de Timestamp Unix do Quicktoolls e cole qualquer valor de 10 dígitos, 13 dígitos, negativo (anterior a 1970) ou data ISO 8601.",
          "Deixe Unidade em Detecção automática ou force Segundos ou Milissegundos (útil para datas históricas próximas de 1970).",
          "Veja de uma vez os segundos Unix, milissegundos Unix, ISO 8601 (UTC), horário UTC, horário local e tempo relativo.",
          "Clique em Usar horário atual para gerar um valor epoch novo ou em Copiar tudo para colar em um relato de bug."
        ]
      }
    ],
    faq: [
      ["O que é um timestamp Unix negativo?", "Um timestamp Unix negativo representa uma data anterior a 1º de janeiro de 1970 UTC — por exemplo, -86400 segundos equivale a 31 de dezembro de 1969 às 00:00:00 UTC."],
      ["Fusos horários ou horário de verão afetam timestamps Unix?", "Não. Um timestamp epoch Unix é sempre contado em UTC. Os fusos horários só entram em cena ao formatar esse valor para exibição humana."],
      ["O que é o problema do ano 2038?", "Inteiros com sinal de 32 bits estouram em 2.147.483.647 (19 de janeiro de 2038 UTC). Sistemas modernos de 64 bits e números IEEE-754 do JavaScript lidam com datas milhares de anos além de 2038 com segurança."],
      ["O Quicktoolls converte timestamps localmente?", "Sim. Toda a leitura de datas e formatação de fusos horários ocorre localmente no navegador."]
    ],
    conclusion: "Inspecione qualquer valor epoch em segundos, milissegundos, UTC e horário local sem improvisar código no console — abra o Conversor de Timestamp Unix do Quicktoolls."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "Como formatar consultas SQL para revisões mais claras",
    meta: "Transforme consultas SQL em linha única em cláusulas legíveis e indentadas, preservando strings, comentários e operadores no navegador.",
    intro: "Uma consulta SQL de 600 caracteres em uma única linha copiada de um log de ORM ou painel analítico é quase impossível de depurar — um OR mal posicionado ou uma condição JOIN errada pode dobrar seus números de receita silenciosamente. Formatar SQL de forma consistente faz bugs lógicos saltarem aos olhos na depuração e no code review.",
    sections: [
      {
        h2: "5 hábitos de formatação SQL usados por engenheiros sêniores",
        steps: [
          "Escreva palavras-chave SQL em maiúsculas (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) mantendo nomes de tabelas e colunas em minúsculas ou snake_case.",
          "Comece cada cláusula principal (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) em uma nova linha.",
          "Indente continuações booleanas (AND, OR, ON) um nível abaixo de WHERE e JOIN para facilitar a leitura dos filtros.",
          "Use aliases de tabela claros (u para users, o para orders — nunca a, b, c) e qualifique colunas em joins com múltiplas tabelas.",
          "Preserve literais de string e comentários intactos — nunca rode localizar e substituir cegamente em SQL bruto."
        ]
      },
      {
        h2: "Antes e depois: por que formatar revela erros",
        table: {
          headers: ["Consulta de log sem formatação", "Estrutura formatada legível"],
          rows: [
            ["Difícil notar parênteses faltando em torno de OR", "Cada AND/OR fica indentado em sua própria linha"],
            ["Condições JOIN escondidas no meio da linha", "LEFT JOIN e ON claramente alinhados"],
            ["Diffs de revisão mostram a consulta inteira alterada", "Diffs por linha destacam apenas o filtro editado"]
          ]
        }
      },
      {
        h2: "Passo a passo: formate consultas SQL com privacidade",
        p: [
          "Abra o Formatador SQL do Quicktoolls, cole sua consulta dos logs da aplicação ou psql e clique em Formatar SQL. O formatador baseado em lexer preserva strings entre aspas ('a = b'), comentários de linha --, comentários de bloco /* */ e operadores com múltiplos caracteres (!=, <>, <=, >=, ::), permitindo Copiar resultado ou Baixar arquivo .sql — tudo localmente para que nomes de tabelas nunca saiam do seu dispositivo."
        ]
      }
    ],
    faq: [
      ["O formatador SQL corrompe textos dentro de aspas simples?", "Não. Ele tokeniza separadamente literais de string, identificadores com aspas duplas, identificadores entre colchetes e comentários SQL, mantendo o conteúdo intacto."],
      ["Ele quebra casts :: do PostgreSQL ou operadores !=?", "Não. Operadores compostos como !=, <>, <=, >=, :=, => e :: são preservados corretamente."],
      ["Minha consulta de banco de dados é enviada para um servidor?", "Não. A formatação acontece localmente no navegador, então nomes de tabelas privadas e credenciais nunca são transmitidos."],
      ["Ele valida o SQL contra o esquema do meu banco de dados?", "Ele formata a sintaxe SQL para melhorar a leitura; sempre execute EXPLAIN ou teste consultas em ambiente de homologação para validar esquema e desempenho."]
    ],
    conclusion: "Deixe sua próxima consulta mais fácil de ler, depurar e revisar. Cole qualquer consulta bruta no Formatador SQL do Quicktoolls para formatar localmente na hora."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "Como minificar CSS e HTML para páginas mais rápidas",
    meta: "Reduza o tamanho de CSS e HTML com segurança — preservando calc(), .card :hover, <script> e espaços inline — para melhorar Core Web Vitals.",
    intro: "Cada kilobyte de CSS que bloqueia a renderização atrasa o First Contentful Paint (FCP) e o Largest Contentful Paint (LCP), especialmente em redes móveis. Minificar CSS e HTML remove comentários, indentação e pontos e vírgulas redundantes, cortando frequentemente 15–35% do tamanho bruto antes mesmo da compressão gzip ou Brotli.",
    sections: [
      {
        h2: "O que a minificação segura de CSS e HTML remove vs. preserva",
        table: {
          headers: ["Elemento de código", "Ação na minificação", "Por que importa"],
          rows: [
            ["/* Comentários CSS */ e <!-- Comentários HTML -->", "Removidos (mantém <!--[if]>)", "Zero efeito em execução; economia pura de bytes"],
            ["Espaços ao redor de { } ; , no CSS", "Removidos", "Saída compacta sem alterar a cascata"],
            ["Espaço antes de : em seletores (.card :hover)", "Preservado!", "Remover transforma :hover descendente em .card:hover"],
            ["Espaços dentro de calc(100% - 20px)", "Preservados!", "CSS calc() exige espaços ao redor de + e -"],
            ["<script>, <style>, <pre>, <textarea>", "Preservados literalmente", "Evita quebrar sintaxe JS ou blocos de código"],
            ["Espaço entre <b>Hello</b> <i>world</i>", "Preservado como 1 espaço", "Impede que palavras se juntem em Helloworld"]
          ]
        }
      },
      {
        h2: "Passo a passo: minifique folhas de estilo e marcação localmente",
        steps: [
          "Abra o Minificador CSS (para folhas de estilo) ou o Minificador HTML (para trechos de marcação) do Quicktoolls.",
          "Cole seu código-fonte e clique em Minificar CSS ou Minificar HTML.",
          "Confira a economia exata em bytes (antes → depois e percentual reduzido) na barra de status.",
          "Clique em Copiar resultado ou Baixar para salvar o arquivo .css ou .html minificado."
        ]
      },
      {
        h2: "Ainda preciso minificar se meu servidor usa Brotli ou Gzip?",
        p: [
          "Sim. Embora Brotli e Gzip comprimam muito bem espaços repetidos, minificar antes ainda gera uma redução extra de 5–15% nos bytes transferidos e diminui o tempo de análise do navegador em CPUs móveis mais simples."
        ]
      }
    ],
    faq: [
      ["O Minificador CSS do Quicktoolls quebra space toggles como --x: ;?", "Não. O minificador baseado em máquina de estados preserva space toggles entre : e ;, bem como strings entre aspas e valores url(...)."],
      ["O Minificador HTML quebra JavaScript inline dentro de tags <script>?", "Não. Tags de texto bruto (<script>, <style>, <pre>, <code> e <textarea>) são preservadas exatamente como estão."],
      ["Devo editar arquivos minificados diretamente depois?", "Não. Mantenha sempre seus arquivos-fonte legíveis no Git e trate o resultado minificado como um artefato de deploy."],
      ["Minhas folhas de estilo ou templates são enviados para um servidor?", "Não. Ambos os minificadores rodam totalmente offline no navegador."]
    ],
    conclusion: "Elimine bytes desperdiçados das suas folhas de estilo e marcações com segurança. Experimente o Minificador CSS e o Minificador HTML do Quicktoolls direto no navegador."
  },
  "base64-encoding-explained-for-developers": {
    title: "Codificação Base64 explicada: UTF-8, URL-Safe e usos",
    meta: "Entenda como funciona o Base64, Standard vs. Base64URL em JWTs e URLs, suporte a UTF-8 e por que Base64 não é criptografia.",
    intro: "O Base64 aparece em todo lugar no desenvolvimento web: cabeçalhos HTTP Basic Auth, segmentos de JWT, Secrets do Kubernetes, anexos de e-mail (MIME) e Data URIs inline. Ainda assim, é uma das codificações mais mal compreendidas — especialmente quanto a texto Unicode e segurança.",
    sections: [
      {
        h2: "O que o Base64 realmente faz (e por que NÃO é criptografia)",
        p: [
          "O Base64 converte bytes binários arbitrários em 64 caracteres ASCII imprimíveis e seguros (A–Z, a–z, 0–9, +, / mais preenchimento =) para que dados binários atravessem protocolos somente texto como JSON, cabeçalhos HTTP e e-mail SMTP.",
          "O Base64 não oferece nenhuma confidencialidade: qualquer pessoa reverte o conteúdo na hora sem chave alguma. Nunca use Base64 para 'esconder' senhas ou chaves de API."
        ]
      },
      {
        h2: "Base64 padrão vs. Base64URL",
        table: {
          headers: ["Variante", "62º e 63º caracteres", "Preenchimento (=)", "Onde é usado"],
          rows: [
            ["Base64 padrão (RFC 4648 §4)", "+ e /", "Geralmente obrigatório", "HTTP Basic Auth, e-mail MIME, Data URIs, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- e _", "Frequentemente omitido", "Headers e payloads JWT, OAuth PKCE, parâmetros URL"]
          ]
        }
      },
      {
        h2: "Por que o btoa() do JavaScript falha com emojis e texto árabe",
        p: [
          "O btoa() do navegador aceita apenas caracteres Latin-1 (0–255) e lança InvalidCharacterError com emojis, árabe, hindi ou texto CJK. A codificação correta converte primeiro a string para bytes UTF-8 via TextEncoder — algo que o Codificador e Decodificador Base64 do Quicktoolls faz automaticamente."
        ]
      },
      {
        h2: "Passo a passo: codifique ou decodifique UTF-8 e Base64URL localmente",
        steps: [
          "Abra o Codificador e Decodificador Base64 do Quicktoolls e escolha Base64 padrão ou Base64 seguro para URL.",
          "Digite ou cole texto UTF-8 (incluindo alfabetos não latinos ou JSON) no painel Codificar, ou cole Base64 no painel Decodificar.",
          "Copie a saída ao vivo ou identifique na hora caracteres malformados e sequências de bytes UTF-8 inválidas."
        ]
      }
    ],
    faq: [
      ["O Base64 deixa meu texto menor ou comprimido?", "Não. O Base64 aumenta os dados em cerca de 33%, pois cada 3 bytes binários viram 4 caracteres ASCII."],
      ["Por que algumas strings Base64 terminam com = ou ==?", "O caractere = preenche o bloco final de 4 caracteres quando o tamanho em bytes não é múltiplo de 3. O Base64URL costuma omitir esse preenchimento."],
      ["É seguro armazenar senhas em Base64?", "Nunca. Senhas devem passar por um hash lento com sal (Argon2id, bcrypt ou scrypt), jamais codificação Base64."],
      ["O Quicktoolls envia minhas strings Base64 para um servidor?", "Não. Codificação e decodificação rodam 100% localmente no navegador."]
    ],
    conclusion: "Codifique texto UTF-8 ou decodifique strings Base64 e Base64URL de forma limpa e sem uploads usando o Codificador e Decodificador Base64 do Quicktoolls."
  },
  "seo-url-slug-best-practices-guide": {
    title: "Boas práticas de slugs URL para SEO que ranqueiam melhor",
    meta: "Aprenda a criar slugs de URL limpos e legíveis: hifens vs. underlines, tamanho ideal, palavras vazias e transliteração de acentos.",
    intro: "Um slug de URL limpo mostra tanto para leitores quanto para o Google sobre o que é a página antes mesmo do clique. Slugs bagunçados cheios de maiúsculas, IDs aleatórios, underlines ou títulos de 18 palavras passam pouca confiança na busca e quebram facilmente ao compartilhar. Seguir algumas regras simples melhora todas as páginas.",
    sections: [
      {
        h2: "7 regras para slugs de URL com alto desempenho em SEO",
        steps: [
          "Use hifens (-), não underlines (_): o Google recomenda explicitamente hifens como separadores de palavras para interpretar cada termo com clareza.",
          "Mantenha tudo em letras minúsculas e dígitos: servidores Linux diferenciam maiúsculas de minúsculas, e URLs mistas criam problemas de conteúdo duplicado.",
          "Mantenha slugs curtos (3–6 palavras descritivas, idealmente abaixo de 60 caracteres) para aparecerem por completo nos resultados de busca.",
          "Inclua o assunto principal de forma natural — sem repetir palavras-chave artificialmente.",
          "Remova palavras vazias desnecessárias ('o', 'a', 'de', 'em') quando não mudarem o sentido, preservando uma leitura natural.",
          "Translitere acentos e caracteres especiais (é → e, ç → c, ß → ss, ø → o) para URLs ASCII seguras que não viram códigos %C3%A9 ao colar.",
          "Evite colocar anos em slugs atemporais (use /guia-slugs-url-seo/ em vez de /guia-slugs-url-seo-2026/) para atualizar o conteúdo sem redirecionamentos 301."
        ]
      },
      {
        h2: "Slugs de URL bons vs. ruins",
        table: {
          headers: ["Título do artigo", "Slug fraco", "Slug SEO limpo"],
          rows: [
            ["10 formas de acelerar seu site", "/10_Formas_De_Acelerar_Seu_Site_2026/", "/acelerar-seu-site/"],
            ["Guia de Café e Straße", "/caf%C3%A9-e-stra%C3%9Fe/", "/guia-cafe-strasse/"],
            ["Como calcular parcelas de empréstimo", "/post?id=4821", "/calcular-parcelas-emprestimo/"]
          ]
        }
      },
      {
        h2: "Passo a passo: gere slugs limpos automaticamente",
        p: [
          "Abra o Gerador de Slugs URL do Quicktoolls, cole seu título, marque opcionalmente Remover palavras vazias e Somente ASCII (transliterar acentos), defina um tamanho máximo se precisar (ele corta exatamente no limite de palavras sem fatiar termos ao meio) e clique em Copiar slug."
        ]
      }
    ],
    faq: [
      ["Devo alterar slugs de URL existentes que já ranqueiam no Google?", "Evite mudar URLs ativas que já recebem tráfego, a menos que seja necessário. Se precisar renomear um slug, configure sempre um redirecionamento 301 permanente da URL antiga para a nova."],
      ["Hifens são realmente melhores que underlines para SEO?", "Sim. A documentação oficial de estrutura de URL do Google orienta usar hifens (-) em vez de underlines (_) para separar palavras."],
      ["Devo remover palavras vazias de todas as URLs?", "Apenas quando o slug continuar claro. Tirar 'os' em 'melhores-moedores-cafe' ajuda; tirar 'sem' em 'assinar-pdf-sem-imprimir' destruiria o significado."],
      ["O Gerador de Slugs URL aceita títulos em outros idiomas?", "Sim. Suporta slugs Unicode nativamente (incluindo árabe e devanágari) e transliteração ASCII opcional para caracteres europeus como ç, ß, ø, æ e ł."]
    ],
    conclusion: "Transforme qualquer título em um link permanente limpo e amigável para buscadores em um segundo com o Gerador de Slugs URL do Quicktoolls."
  },
  "compare-two-text-files-find-differences": {
    title: "Como comparar dois textos online e achar cada alteração",
    meta: "Compare duas versões de um contrato, artigo ou arquivo de configuração linha por linha destacando adições e remoções no navegador.",
    intro: "Quando um cliente devolve um contrato 'levemente ajustado' ou um colega edita um arquivo de configuração sem controle de alterações, comparar os dois textos no olho quase sempre deixa passar um número ou palavra trocada. Um comparador de texto no navegador destaca cada inclusão e exclusão na hora.",
    sections: [
      {
        h2: "Quando uma comparação linha por linha salva o seu dia",
        p: [
          "Minutas jurídicas e contratos freelance: confirme que a outra parte não alterou discretamente prazos de pagamento, limites de responsabilidade ou datas de entrega.",
          "Revisão editorial e traduções: veja exatamente o que o revisor ajustou entre a versão 1 e a versão 2.",
          "Arquivos de configuração e ambiente: compare arquivos .env ou JSON de homologação e produção localmente sem vazar segredos para um serviço na nuvem."
        ]
      },
      {
        h2: "Passo a passo: faça uma comparação de texto privada",
        steps: [
          "Abra o Comparador de Textos (Diff) do Quicktoolls e cole o documento inicial em Texto original e a versão revisada em Texto alterado.",
          "Ative opções úteis conforme necessário: Ignorar maiúsculas/minúsculas, Ignorar espaços extras (ótimo quando a indentação mudou) ou Mostrar apenas linhas alteradas para textos longos.",
          "Clique em Comparar textos para ver adições (+) e exclusões (−) destacadas por cor, com numeração exata de linhas e contagem resumida."
        ]
      },
      {
        h2: "Como escolher as opções ideais de comparação",
        table: {
          headers: ["Cenário", "Ignorar maiúsculas", "Ignorar espaços extras", "Apenas alterações"],
          rows: [
            ["Revisão contratual / jurídica", "Desativado", "Desativado", "Ativado (docs longos)"],
            ["Código ou configuração JSON", "Desativado", "Opcional", "Ativado"],
            ["Textos de blog / redações", "Opcional", "Ativado", "Desativado (manter contexto)"]
          ]
        }
      }
    ],
    faq: [
      ["Meus contratos privados ou arquivos de config são enviados para comparar?", "Não. O algoritmo diff roda inteiramente na aba do navegador sem nenhuma requisição de rede."],
      ["Posso comparar documentos grandes de várias páginas?", "Sim. Ative Mostrar apenas linhas alteradas para focar direto nos parágrafos modificados sem rolar por trechos idênticos."],
      ["Por que todas as linhas apareceram alteradas se só uma palavra mudou?", "Verifique se uma versão tem espaços extras no fim das linhas ou indentação diferente — ativar Ignorar espaços extras filtra ruídos de espaçamento."],
      ["Posso limpar texto bagunçado antes de comparar?", "Sim. Passe ambas as versões pelo Limpador de Texto do Quicktoolls antes se alguma foi copiada de um PDF."]
    ],
    conclusion: "Nunca mais deixe passar uma alteração escondida. Cole as duas versões no Comparador de Textos do Quicktoolls para destacar cada diferença em segundos."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "Como limpar texto copiado de um PDF ou documento Word",
    meta: "Corrija quebras de linha erradas, espaços duplos, aspas curvas e tags HTML soltas ao copiar texto de PDFs, e-mails ou Word.",
    intro: "Copiar um parágrafo de um PDF quase sempre deixa uma bagunça: quebras de linha forçadas no meio de cada frase, espaços duplos, aspas tipográficas inconsistentes e linhas vazias soltas. Corrigir tudo manualmente com Backspace leva uma eternidade, enquanto um limpador de texto dedicado organiza uma página inteira em um clique.",
    sections: [
      {
        h2: "Por que copiar e colar de um PDF quebra todas as linhas",
        p: [
          "Diferente do Word ou HTML, que armazenam parágrafos contínuos, arquivos PDF posicionam cada linha de texto em coordenadas X/Y fixas na página. Ao copiar de um leitor de PDF, ele insere uma quebra de linha fixa ao fim de cada linha visual — transformando um parágrafo em 12 pedaços picotados."
        ]
      },
      {
        h2: "Problemas comuns de copiar e colar e como corrigi-los",
        table: {
          headers: ["Problema", "De onde vem", "Opção no Limpador de Texto Quicktoolls"],
          rows: [
            ["Quebras de linha no meio da frase", "Leitores de PDF e e-mails de texto puro", "Unir linhas quebradas"],
            ["Espaços duplos ou triplos", "Colunas PDF justificadas e OCR", "Recolher espaços repetidos + Aparar cada linha"],
            ["Aspas curvas (“ ” ‘ ’) quebrando código/CSV", "Microsoft Word e Google Docs", "Endireitar aspas curvas"],
            ["Tags <span> ou <p> perdidas", "Páginas web e editores de texto rico", "Remover tags HTML"]
          ]
        }
      },
      {
        h2: "Passo a passo: limpe texto bagunçado em segundos",
        steps: [
          "Abra o Limpador de Texto do Quicktoolls e cole seu texto bagunçado na caixa superior.",
          "Marque as regras de limpeza desejadas (Aparar cada linha e Recolher espaços repetidos já vêm ativos; adicione Unir linhas quebradas para texto de PDF ou Endireitar aspas curvas para código).",
          "Confira o texto limpo atualizando ao vivo na caixa de saída e clique em Copiar."
        ]
      }
    ],
    faq: [
      ["Unir linhas quebradas vai juntar parágrafos separados?", "Linhas em branco entre parágrafos funcionam como divisórias; apenas quebras simples dentro de um mesmo parágrafo são unidas em frases contínuas."],
      ["Por que aspas curvas causam erros em JSON, SQL ou CSV?", "Linguagens de programação e parsers esperam aspas ASCII retas (\" e '), não aspas tipográficas (“ e ”) inseridas pelo Word."],
      ["Também posso remover linhas duplicadas ou ordenar uma lista?", "Sim. Abra Ferramentas de Linhas do Quicktoolls para ordenar alfabeticamente, remover duplicatas ou adicionar prefixos e sufixos."],
      ["O texto que eu colo fica salvo ou é enviado para algum lugar?", "Não. Toda a limpeza roda localmente em JavaScript no seu navegador."]
    ],
    conclusion: "Pare de corrigir quebras de linha de PDF na mão. Cole seu texto no Limpador de Texto do Quicktoolls e copie um texto impecável em segundos."
  },
  "how-compound-interest-works-with-examples": {
    title: "Como funcionam juros compostos: fórmula e exemplos reais",
    meta: "Veja como juros compostos fazem poupanças e investimentos crescerem com exemplos reais, capitalização mensal vs. anual e calculadora grátis.",
    intro: "Juros compostos são juros que incidem não apenas sobre o valor aplicado inicialmente, mas também sobre os rendimentos já acumulados. Em 5, 10 ou 30 anos — seja na renda fixa, previdência ou fundos de índice — esse efeito bola de neve transforma aportes mensais constantes em patrimônio sólido.",
    sections: [
      {
        h2: "A fórmula dos juros compostos explicada de forma simples",
        p: [
          "Para um aporte único sem depósitos recorrentes, a fórmula é A = P × (1 + r / n)^(n × t), onde P é o capital inicial, r é a taxa anual em decimal (ex.: 0,07 para 7%), n é quantas vezes os juros capitalizam por ano (12 mensal, 1 anual) e t é o prazo em anos.",
          "Quando você soma também um aporte mensal regular, cada novo depósito passa a render no próprio cronograma — motivo pelo qual começar apenas 5 anos antes faz uma diferença gigantesca."
        ]
      },
      {
        h2: "Exemplo real: $5.000 iniciais + $250/mês a 7% ao ano (capitalização mensal)",
        table: {
          headers: ["Horizonte", "Total investido", "Juros ganhos", "Saldo final"],
          rows: [
            ["5 anos", "$20.000", "$4.987", "$24.987"],
            ["10 anos", "$35.000", "$18.319", "$53.319"],
            ["20 anos", "$65.000", "$85.427", "$150.427"],
            ["30 anos", "$95.000", "$250.552", "$345.552"]
          ]
        }
      },
      {
        h2: "Passo a passo: simule seu plano de poupança ou investimento",
        steps: [
          "Abra a Calculadora de Juros Compostos do Quicktoolls e informe seu Valor inicial e Aporte mensal.",
          "Digite a Taxa de juros anual esperada (%) e o Período em anos.",
          "Escolha a Frequência de capitalização (Mensal, Trimestral, Diária ou Anual) para comparar totais exatos e ver quanto vem dos aportes versus rendimento composto."
        ]
      }
    ],
    faq: [
      ["Qual a diferença entre capitalização mensal e anual?", "A 7% por 20 anos sobre $10.000, a capitalização anual chega a $38.697, enquanto a mensal chega a $40.387 — uma vantagem de $1.690 por capitalizar com mais frequência."],
      ["O que é a Regra dos 72?", "Divida 72 pela sua taxa anual de juros para estimar em quantos anos seu dinheiro dobra — a 7%, o valor dobra aproximadamente a cada 10,3 anos."],
      ["Esta calculadora desconta inflação ou impostos?", "Ela calcula crescimento nominal; para estimar poder de compra real ajustado pela inflação, subtraia a inflação esperada (ex.: 2,5–3%) da sua taxa anual."],
      ["Meus números financeiros são salvos ou enviados a algum servidor?", "Não. Todos os cálculos acontecem com privacidade no seu navegador."]
    ],
    conclusion: "Teste diferentes aportes mensais e taxas de retorno agora mesmo na Calculadora de Juros Compostos gratuita do Quicktoolls."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Como calcular parcelas mensais e juros de um empréstimo",
    meta: "Entenda como taxa anual, prazo e amortização afetam parcelas de financiamentos de veículos, empréstimos pessoais e imóveis com exemplos.",
    intro: "Antes de assinar um financiamento de carro, empréstimo pessoal ou crédito imobiliário, olhar só para o valor da parcela pode enganar. Esticar um empréstimo de 3 para 6 anos reduz o boleto mensal — mas pode mais que dobrar o total de juros pagos. Calcular parcela e juros totais antes protege seu orçamento.",
    sections: [
      {
        h2: "Como funciona a amortização de empréstimos a taxa fixa",
        p: [
          "Em um empréstimo amortizado a taxa fixa (Tabela Price), sua parcela mensal é igual todo mês e calculada por M = P × [r(1 + r)^n] / [(1 + r)^n − 1], onde P é o valor financiado, r é a taxa mensal (taxa anual ÷ 12) e n é o número total de parcelas mensais.",
          "Nos primeiros meses, uma fatia maior da parcela paga juros; conforme o saldo devedor cai, uma parcela crescente abate o principal."
        ]
      },
      {
        h2: "Exemplo real: financiamento de $25.000 a 6,5% ao ano por prazo",
        table: {
          headers: ["Prazo do empréstimo", "Parcela mensal", "Juros totais pagos", "Custo total"],
          rows: [
            ["36 meses (3 anos)", "$766,23", "$2.584", "$27.584"],
            ["48 meses (4 anos)", "$592,87", "$3.458", "$28.458"],
            ["60 meses (5 anos)", "$489,15", "$4.349", "$29.349"],
            ["72 meses (6 anos)", "$420,25", "$5.258", "$30.258"]
          ]
        }
      },
      {
        h2: "Passo a passo: compare ofertas de empréstimo em segundos",
        steps: [
          "Abra a Calculadora de Empréstimos do Quicktoolls e informe o Valor do empréstimo, a Taxa de juros anual (%) e o Prazo em anos.",
          "Compare Parcela mensal, Juros totais e Valor total pago em dois ou três prazos diferentes.",
          "Teste uma taxa 0,5% ou 1% menor para ver quanto pesquisar em cooperativas ou em um segundo banco economiza ao longo do contrato."
        ]
      }
    ],
    faq: [
      ["O que acontece se a taxa de juros for 0%?", "A 0% de juros (como parcelamentos promocionais), sua parcela mensal é simplesmente o valor principal dividido pelo número de meses, sem juros."],
      ["Qual a diferença entre taxa de juros nominal e CET/APR?", "A taxa de juros é o custo base do dinheiro emprestado; o CET/APR inclui tarifas de contratação e encargos, sendo o melhor índice para comparar instituições."],
      ["Uma parcela de financiamento imobiliário inclui seguros e impostos?", "Calculadoras padrão calculam Principal e Juros (P&I); lembre-se de somar IPTU, seguros habitacionais e condomínio ao orçamento mensal."],
      ["Os dados do meu empréstimo são armazenados em servidor?", "Não. Tudo é calculado localmente no seu navegador."]
    ],
    conclusion: "Compare parcelas mensais e juros totais antes de fechar contrato. Simule seus números exatos na Calculadora de Empréstimos do Quicktoolls."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Como calcular aumento, queda e descontos percentuais",
    meta: "Fórmulas rápidas e exemplos reais de variação percentual, descontos sucessivos, impostos e markup vs. margem com calculadora grátis.",
    intro: "Contas de porcentagem confundem muita gente não porque a aritmética seja difícil, mas porque o valor base muda. Um aumento de 25% seguido de um desconto de 25% NÃO volta ao preço original, e 20% de desconto mais 10% extras equivalem a 28% de desconto, não 30%.",
    sections: [
      {
        h2: "As 4 fórmulas de porcentagem do dia a dia",
        table: {
          headers: ["Pergunta", "Fórmula", "Exemplo resolvido"],
          rows: [
            ["Quanto é X% de Y?", "(X ÷ 100) × Y", "15% de $240 = $36"],
            ["X é quantos % de Y?", "(X ÷ Y) × 100", "45 é 22,5% de 200"],
            ["Aumento / redução percentual", "((Novo − Antigo) ÷ Antigo) × 100", "$80 → $100 = +25%"],
            ["Preço após D% de desconto", "Original × (1 − D ÷ 100)", "$120 com 20% desc. = $96"]
          ]
        }
      },
      {
        h2: "Por que +25% seguido de −25% termina menor",
        p: [
          "Comece com $100. Um aumento de 25% leva para $125. Agora retire 25% de $125: 25% de $125 é $31,25, sobrando $93,75 — e não $100. Como a redução incide sobre uma base maior, ganhos e perdas percentuais nunca são simétricos."
        ]
      },
      {
        h2: "Markup vs. margem de lucro (para empreendedores)",
        p: [
          "Se um produto custa $60 e é vendido por $100, seu lucro é $40. Seu markup sobre o custo é $40 ÷ $60 = 66,7%, enquanto sua margem de lucro sobre a receita é $40 ÷ $100 = 40%. Confundir os dois é uma das formas mais rápidas de precificar abaixo do necessário."
        ]
      }
    ],
    faq: [
      ["Como funcionam descontos sucessivos (como 20% + 10% extras)?", "Multiplique os percentuais restantes: 0,80 × 0,90 = 0,72, o que representa 28% de desconto total — e não 30%."],
      ["Como descobrir o preço original antes de um desconto?", "Divida o preço promocional por (1 − taxa de desconto). Se um item custa $80 após 20% de desconto, o preço original era $80 ÷ 0,80 = $100."],
      ["Posso calcular também impostos e gorjetas?", "Sim. O Quicktoolls também oferece ferramentas dedicadas de Calculadora de Descontos, Calculadora de Impostos e Calculadora de Gorjeta."],
      ["A calculadora aceita variações percentuais negativas?", "Sim. Informe qualquer valor antigo e novo para ver aumentos positivos ou reduções negativas exatas."]
    ],
    conclusion: "Confira qualquer variação percentual, markup ou desconto em segundos sem duvidar da fórmula — abra a Calculadora de Porcentagem do Quicktoolls."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Média, mediana, moda e desvio padrão explicados",
    meta: "Saiba quando usar média vs. mediana, desvio padrão amostral vs. populacional e outliers com IQR através de exemplos claros.",
    intro: "Dizer 'o salário médio é de $95.000' pode enganar totalmente o público se um executivo ganha $1,2 milhão enquanto dez funcionários ganham $55.000. Saber quando usar a mediana em vez da média — e escolher entre desvio padrão amostral ou populacional — transforma números brutos em análise confiável.",
    sections: [
      {
        h2: "Média vs. mediana vs. moda: qual medida central usar?",
        table: {
          headers: ["Métrica", "Como é calculada", "Melhor uso"],
          rows: [
            ["Média", "Soma de todos os valores ÷ quantidade", "Dados aproximadamente simétricos sem extremos"],
            ["Mediana", "Valor central ao ordenar os dados", "Dados assimétricos com outliers (salários, imóveis, latência)"],
            ["Moda", "Valor(es) mais frequente(s)", "Dados categóricos ou discretos (numeração, notas)"]
          ]
        }
      },
      {
        h2: "Desvio padrão amostral vs. populacional (N − 1 vs. N)",
        p: [
          "O desvio padrão mede o quanto os valores se dispersam em torno da média. Use o desvio populacional (dividindo por N) apenas quando você mediu todos os membros do grupo inteiro (ex.: todos os 25 alunos de uma única turma).",
          "Use o desvio amostral (dividindo por N − 1, correção de Bessel) sempre que seus dados forem uma amostra de uma população maior (ex.: 100 clientes entrevistados). Note que o desvio amostral é indefinido (—) quando há apenas 1 dado."
        ]
      },
      {
        h2: "Identificando outliers com o limite 1.5 × IQR",
        p: [
          "A amplitude interquartil (IQR = Q3 − Q1) representa os 50% centrais dos seus dados. Qualquer valor abaixo de Q1 − 1.5 × IQR ou acima de Q3 + 1.5 × IQR é sinalizado como outlier estatístico que merece verificação contra erros de digitação ou anomalias."
        ]
      }
    ],
    faq: [
      ["Por que o Quicktoolls mostra '—' na variância amostral com apenas 1 número?", "A variância amostral divide por (N − 1); com N = 1 ocorreria divisão por zero, então o resultado matematicamente correto é indefinido (—), e não 0."],
      ["Um conjunto de dados pode não ter moda ou ter várias modas?", "Sim. Se cada valor aparece o mesmo número de vezes, não há moda; se dois valores empatam na maior frequência, o conjunto é bimodal."],
      ["Como separar os números ao colar na Calculadora Estatística?", "Vírgulas, espaços, ponto e vírgula e quebras de linha funcionam — você pode colar direto de uma coluna do Excel ou Planilhas Google."],
      ["Meus dados são enviados para algum servidor?", "Não. Todas as estatísticas são calculadas localmente no navegador."]
    ],
    conclusion: "Cole qualquer coluna de números na Calculadora Estatística do Quicktoolls para obter média, mediana, moda, quartis, limites IQR e desvio padrão amostral e populacional na hora."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "Como converter CSV para JSON limpo para APIs e web apps",
    meta: "Converta arquivos CSV de planilhas (vírgula, ponto e vírgula ou tab) em arrays JSON válidos localmente sem quebrar vírgulas entre aspas.",
    intro: "Planilhas são ótimas para organizar catálogos de produtos, listas de clientes e tabelas de tradução, mas web apps e APIs REST falam JSON. Scripts simples que dividem por vírgula quebram assim que uma descrição contém vírgula, aspas ou separador de ponto e vírgula. Veja como converter CSV em JSON limpo com segurança.",
    sections: [
      {
        h2: "Por que a leitura simples de CSV falha em planilhas reais",
        p: [
          "Arquivos CSV conforme a RFC 4180 permitem vírgulas e até quebras de linha dentro de campos entre aspas (como \"Austin, TX\"), aspas duplas escapadas (\"\") e delimitadores variados — o Excel no Brasil, Alemanha, França e Espanha costuma exportar ponto e vírgula (;) em vez de vírgula (,).",
          "O Conversor CSV ↔ JSON do Quicktoolls detecta delimitadores automaticamente respeitando aspas em múltiplas linhas e interpreta strings entre aspas sem deslocar colunas."
        ]
      },
      {
        h2: "Estrutura CSV vs. JSON lado a lado",
        table: {
          headers: ["Aspecto", "CSV (tabular)", "JSON (array de objetos)"],
          rows: [
            ["Melhor para", "Excel, Google Sheets, exportações em massa", "APIs, apps JavaScript/Python, NoSQL"],
            ["Cabeçalhos de coluna", "Primeira linha de texto", "Chaves repetidas em cada objeto JSON"],
            ["Dados aninhados", "Sem suporte nativo", "Suporta objetos e arrays aninhados"],
            ["Segurança contra fórmulas", "Células iniciadas por = podem disparar fórmulas", "Strings puras de dados, sem execução"]
          ]
        }
      },
      {
        h2: "Passo a passo: converta CSV em JSON (ou JSON de volta em CSV)",
        steps: [
          "Abra o Conversor CSV ↔ JSON do Quicktoolls e cole seus dados CSV ou arraste um arquivo .csv (processado localmente).",
          "Clique em CSV → JSON para gerar um array JSON bem formatado de objetos com as chaves da sua linha de cabeçalho.",
          "Fazendo o caminho inverso? Cole um array JSON de objetos e clique em JSON → CSV — o exportador protege vírgulas com aspas e evita injeção de fórmulas mantendo números negativos como -42 intactos.",
          "Clique em Copiar ou Baixar para salvar seu arquivo .json ou .csv."
        ]
      }
    ],
    faq: [
      ["CSV para JSON funciona com exportações do Excel separadas por ponto e vírgula?", "Sim. O parser identifica delimitadores de vírgula, ponto e vírgula e tabulação automaticamente respeitando campos entre aspas."],
      ["Posso inspecionar uma tabela CSV grande antes de converter?", "Sim. Abra o Visualizador CSV do Quicktoolls para pesquisar, filtrar e analisar colunas em uma tabela ordenável no navegador."],
      ["E se meu JSON for um array de objetos aninhados?", "Ao converter JSON para CSV, valores aninhados são serializados corretamente para que nenhum dado seja descartado silenciosamente."],
      ["Os dados da minha planilha são enviados para um servidor?", "Não. A conversão roda 100% localmente no navegador para manter listas de clientes e preços em sigilo."]
    ],
    conclusion: "Transforme planilhas em JSON válido pronto para APIs — ou exporte respostas JSON para o Excel — com privacidade no Conversor CSV ↔ JSON do Quicktoolls."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "Taxas de contraste de cor WCAG explicadas (AA vs. AAA)",
    meta: "Atenda aos requisitos WCAG 2.1 e 2.2 AA (4.5:1) e AAA (7:1) de contraste de cor para sites legíveis, acessibilidade e modo escuro.",
    intro: "Texto cinza-claro sobre fundo branco pode parecer minimalista em um monitor de estúdio calibrado, mas no celular sob o sol — ou para centenas de milhões de pessoas com baixa visão ou daltonismo — torna-se ilegível. Cumprir as taxas de contraste WCAG melhora tanto a acessibilidade quanto as conversões.",
    sections: [
      {
        h2: "Limites de contraste WCAG 2.1 / 2.2 em resumo",
        table: {
          headers: ["Tipo de conteúdo", "WCAG AA (alvo legal padrão)", "WCAG AAA (aprimorado)"],
          rows: [
            ["Texto normal (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1"],
            ["Texto grande (≥ 18 pt / 24 px, ou ≥ 14 pt / 18.66 px negrito)", "3.0 : 1", "4.5 : 1"],
            ["Componentes de UI, bordas e ícones (SC 1.4.11)", "3.0 : 1", "3.0 : 1"]
          ]
        }
      },
      {
        h2: "Por que o nível WCAG AA (4.5:1) importa globalmente",
        p: [
          "O nível WCAG 2.1 AA é a referência adotada pela ADA e Seção 508 dos EUA, pela Lei Europeia de Acessibilidade (EAA), pelas regras do setor público no Reino Unido, AODA no Canadá, DDA na Austrália e diretrizes brasileiras de acessibilidade digital.",
          "O Verificador de Contraste do Quicktoolls utiliza o limiar exato de linearização de luminância relativa sRGB da WCAG 2.1/2.2 (0.04045), garantindo que os selos de aprovação correspondam às auditorias oficiais."
        ]
      },
      {
        h2: "Passo a passo: verifique e ajuste pares de cores da marca",
        steps: [
          "Abra o Verificador de Contraste de Cores do Quicktoolls e insira os códigos HEX de Texto e Fundo (ou use os seletores de cor e o botão Inverter).",
          "Confira a taxa de contraste ao vivo (de 1:1 até 21:1) e os quatro selos AA/AAA para texto normal e grande.",
          "Se uma cor da marca falhar no AA sobre branco (por exemplo, botões laranja vivo ou ciano claro com texto branco), escureça um pouco o preenchimento ou mude o texto do botão para #111827 até passar de 4.5:1."
        ]
      }
    ],
    faq: [
      ["Qual é a maior taxa de contraste de cor possível?", "Preto puro (#000000) sobre branco puro (#FFFFFF) tem a taxa máxima de contraste de 21:1."],
      ["Logotipos ou botões desabilitados precisam atingir 4.5:1?", "Pela WCAG 2.1 SC 1.4.3, textos puramente decorativos, controles inativos/desabilitados e logotipos são isentos — embora manter estados interativos claros sempre melhore a UX."],
      ["O modo escuro também precisa cumprir contraste de 4.5:1?", "Sim. Verifique textos secundários discretos e placeholders no modo escuro — cinza escuro sobre ardósia escura frequentemente cai abaixo de 3:1."],
      ["Posso montar uma paleta acessível inteira a partir de uma cor da marca?", "Sim. Use o Gerador de Paleta de Cores do Quicktoolls junto com o Verificador de Contraste para testar tons claros e escuros."]
    ],
    conclusion: "Valide cada combinação de texto, botão e modo escuro em segundos com o Verificador de Contraste de Cores do Quicktoolls."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Gradientes CSS e Box Shadows modernos: guia de design",
    meta: "Crie gradientes CSS lineares, radiais e cônicos suaves e sombras box-shadow realistas para cards sem cores opacas nem imagens pesadas.",
    intro: "Gradientes CSS bem construídos e box-shadows sutis dão profundidade e hierarquia às interfaces web sem gerar uma única requisição de imagem. A diferença entre sombras datadas de 2010 e uma UI moderna limpa está no ângulo, na opacidade, no spread negativo e na harmonia de cores.",
    sections: [
      {
        h2: "3 segredos para gradientes CSS suaves e sem tons acinzentados",
        p: [
          "1. Mantenha os matizes dentro de 30–60 graus no círculo cromático (por exemplo, índigo #4f46e5 para ciano #06b6d4): atravessar diretamente cores complementares (vermelho para verde) passa por um cinza turvo no meio.",
          "2. Use gradientes lineares de 135deg para simular iluminação natural do topo esquerdo em cards de destaque e botões.",
          "3. Experimente gradientes cônicos para anéis radiais sutis, indicadores de progresso e bordas de destaque."
        ]
      },
      {
        h2: "Receitas de box-shadow para cards de UI modernos",
        table: {
          headers: ["Estilo", "Deslocamento / Blur / Spread", "Opacidade", "Melhor para"],
          rows: [
            ["Card elevado suave", "0px 10px 15px -3px", "10–20%", "Cards de conteúdo e planos de preço"],
            ["Modal / popover flutuante", "0px 20px 35px -8px", "20–28%", "Diálogos e menus suspensos"],
            ["Sombra neo-brutalista dura", "8px 8px 0px 0px", "100%", "Selos editoriais e CTAs ousados"],
            ["Foco interno (inset)", "inset 0px 2px 6px 0px", "12–18%", "Botões pressionados e campos de input"]
          ]
        }
      },
      {
        h2: "Passo a passo: crie e copie CSS puro visualmente",
        steps: [
          "Abra o Gerador de Gradiente CSS do Quicktoolls, escolha Linear, Radial ou Cônico, adicione até 5 paradas de cor, arraste suas posições e copie a regra CSS background pronta para colar.",
          "Abra o Gerador de Box Shadow CSS do Quicktoolls para ajustar deslocamento X/Y, blur, spread, cor e opacidade — ou parta dos presets Card suave ou Sombra dura — e copie a regra box-shadow exata.",
          "Sempre teste o contraste do texto sobre os pontos mais claro e mais escuro do gradiente usando o Verificador de Contraste de Cores."
        ]
      }
    ],
    faq: [
      ["Por que um spread negativo (como -3px) deixa sombras de cards mais limpas?", "Um leve spread negativo puxa a sombra para dentro nas bordas laterais, imitando luz natural vinda de cima em vez de criar um halo difuso em volta dos quatro lados."],
      ["Gradientes CSS prejudicam a performance da página?", "Não. Gradientes CSS são renderizados nativamente pelo compositor do navegador com zero downloads de imagem."],
      ["Como devem ser as box-shadows no modo escuro?", "Em superfícies escuras, combine sombras escuras sutis com uma borda clara fina de 1px (ex.: rgba(255,255,255,0.08)) para manter os cards bem definidos."],
      ["Posso minificar meu CSS final após copiar?", "Sim. Cole sua folha de estilos no Minificador CSS do Quicktoolls para remover comentários e espaços extras antes do deploy."]
    ],
    conclusion: "Crie gradientes nítidos e sombras em camadas interativamente sem chutar valores em pixels — teste o Gerador de Gradiente CSS e o Gerador de Box Shadow CSS do Quicktoolls."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "Como calcular dias úteis entre duas datas com feriados",
    meta: "Conte dias úteis entre duas datas excluindo fins de semana sábado–domingo ou sexta–sábado e feriados personalizados no navegador.",
    intro: "Quando um contrato define 'entrega em 15 dias úteis' ou o RH calcula férias em torno de feriados nacionais, contar dias no calendário de parede gera erros facilmente — principalmente em viradas de mês, anos bissextos e escalas regionais diferentes.",
    sections: [
      {
        h2: "Data final inclusiva vs. exclusiva (evite o erro de 1 dia)",
        p: [
          "O erro mais comum de cronograma é esquecer se a data final entra na conta. De segunda a sexta, por exemplo, são 4 dias decorridos (exclusivo — usado em prazos de entrega como 'chega em 4 dias úteis'), mas 5 dias de trabalho (inclusivo — usado em férias e capacidade de sprint).",
          "A Calculadora de Dias Úteis do Quicktoolls traz a opção explícita 'Contar também a data final' para que equipes de RH e logística obtenham exatamente o número que precisam."
        ]
      },
      {
        h2: "Fins de semana regionais pelo mundo",
        table: {
          headers: ["Região", "Fim de semana padrão", "Semana útil"],
          rows: [
            ["Brasil, EUA, Reino Unido, Canadá, UE, EAU", "Sábado e domingo", "Segunda – sexta (5 dias)"],
            ["Arábia Saudita, Egito, Catar, Kuwait, Jordânia", "Sexta e sábado", "Domingo – quinta (5 dias)"],
            ["Partes da Índia e operações de varejo", "Apenas domingo", "Segunda – sábado (6 dias)"]
          ]
        }
      },
      {
        h2: "Passo a passo: conte dias úteis excluindo feriados",
        steps: [
          "Abra a Calculadora de Dias Úteis do Quicktoolls e escolha Data inicial e Data final.",
          "Selecione a regra de Fim de semana adequada (Sábado e domingo, Sexta e sábado ou Apenas domingo) e marque 'Contar também a data final' ao medir jornadas de trabalho.",
          "Cole os feriados públicos ou da empresa (uma data YYYY-MM-DD por linha) em Feriados a excluir — datas inválidas são sinalizadas automaticamente em vez de ignoradas em silêncio.",
          "Confira o total exato de dias úteis, dias corridos, fins de semana e feriados excluídos e clique em Copiar resultado."
        ]
      }
    ],
    faq: [
      ["E se um feriado cair no fim de semana?", "A calculadora contabiliza os fins de semana primeiro, então um feriado no sábado ou domingo nunca é descontado duas vezes do total de dias úteis."],
      ["O horário de verão interfere na contagem de dias úteis?", "Não. Toda a aritmética de datas roda em dias corridos UTC, evitando erros de um dia por mudança de relógio."],
      ["O que acontece se eu informar uma data final anterior à inicial?", "O Quicktoolls calcula automaticamente o intervalo absoluto entre as duas datas e avisa que elas estavam invertidas."],
      ["Também posso fazer contagem regressiva em dias, horas e minutos?", "Sim. Use Dias até uma Data do Quicktoolls para acompanhar uma contagem regressiva ao vivo até qualquer evento ou prazo."]
    ],
    conclusion: "Calcule prazos de projetos, SLAs e saldos de férias com precisão em segundos usando a Calculadora de Dias Úteis do Quicktoolls."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Como criar uma senha forte (tamanho vs. complexidade)",
    meta: "Entenda por que o tamanho vence símbolos complicados, como funciona a entropia e como gerar senhas seguras localmente no navegador.",
    intro: "Por décadas, sites forçaram usuários a inventar senhas curtas e crípticas como P@ssw0rd! — difíceis de lembrar para humanos e quebradas em segundos por GPUs modernas. As diretrizes atuais do NIST viraram esse conselho do avesso: tamanho e aleatoriedade real sempre vencem trocas espertas de letras.",
    sections: [
      {
        h2: "Por que o tamanho vence a complexidade (matemática da entropia)",
        p: [
          "A força de uma senha é medida em bits de entropia: Entropia = Tamanho × log₂(Conjunto de caracteres). Adicionar 4 caracteres aleatórios extras multiplica exponencialmente o número de tentativas necessárias — muito mais do que trocar 'a' por '@'.",
          "Máquinas modernas com GPU testam mais de 10 bilhões de hashes fracos por segundo offline, enquanto logins online com limite de taxa permitem cerca de 100 tentativas por hora. Alta entropia protege sua conta mesmo que o banco de senhas de um site vaze."
        ]
      },
      {
        h2: "Tamanho da senha e tempo estimado de quebra offline (10B tentativas/s)",
        table: {
          headers: ["Estilo de senha", "Tamanho exemplo", "Entropia aprox.", "Força bruta offline"],
          rows: [
            ["Palavra comum + números (ex. Verao2026!)", "11 caracteres", "< 30 bits (dicionário)", "Segundos a minutos"],
            ["8 caracteres aleatórios (mistos + símbolos)", "8 caracteres", "~52 bits", "Dias"],
            ["14 caracteres aleatórios (mistos + símbolos)", "14 caracteres", "~91 bits", "Bilhões de anos"],
            ["16–20 caracteres aleatórios (gerenciador)", "16–20 caracteres", "105–131 bits", "Praticamente para sempre"]
          ]
        }
      },
      {
        h2: "Passo a passo: gere e teste senhas com privacidade",
        steps: [
          "Abra o Gerador de Senhas do Quicktoolls, que usa a API criptográfica crypto.getRandomValues() do navegador — e não o previsível Math.random().",
          "Defina pelo menos 16 caracteres com maiúsculas, minúsculas, números e símbolos ativados (ou exclua caracteres parecidos como l, 1, O, 0 se precisar digitar manualmente).",
          "Quer auditar a entropia de uma senha existente sem enviá-la pela rede? Cole no Verificador de Força de Senha do Quicktoolls para ver bits de entropia e tempos reais de quebra offline vs. online localmente."
        ]
      }
    ],
    faq: [
      ["Senhas geradas pelo Quicktoolls são enviadas a algum servidor?", "Nunca. A geração usa a API local Web Crypto (crypto.getRandomValues) do navegador com zero tráfego de rede."],
      ["Devo trocar minha senha forte a cada 90 dias?", "A norma NIST SP 800-63B desaconselha trocas periódicas arbitrárias porque induzem padrões mais fracos e previsíveis. Troque imediatamente se houver indício de vazamento e use uma senha única por site."],
      ["Uma frase-senha aleatória de 4 palavras é forte o bastante?", "Quatro palavras realmente aleatórias de uma lista Diceware de 7.776 palavras geram ~51,7 bits de entropia; 5–6 palavras aleatórias chegam a 64–77+ bits e são bem mais fáceis de digitar no celular."],
      ["Qual é o hábito mais importante além do tamanho da senha?", "Nunca reutilizar a mesma senha em dois sites e ativar a autenticação em dois fatores (2FA) em e-mail, bancos e contas de trabalho."]
    ],
    conclusion: "Pare de repetir senhas fracas. Crie senhas criptograficamente aleatórias de 16+ caracteres localmente em um clique com o Gerador de Senhas do Quicktoolls."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Guia de conversão métrico para imperial: tabela prática",
    meta: "Tabela rápida para converter cm em polegadas, kg em libras, Celsius em Fahrenheit, km em milhas e litros em galões com conversor ao vivo.",
    intro: "Seja seguindo uma receita americana de confeitaria, conferindo distâncias em um carro alugado no exterior, enviando uma encomenda internacional ou lendo um termostato lá fora, converter com precisão entre o sistema métrico (SI) e o imperial/americano evita erros caros.",
    sections: [
      {
        h2: "Tabela prática de conversão Métrico ↔ Imperial",
        table: {
          headers: ["Categoria", "Unidade métrica", "Equivalente imperial / EUA", "Atalho mental rápido"],
          rows: [
            ["Comprimento", "1 polegada = 2,54 cm", "1 metro ≈ 3,281 pés", "10 cm ≈ 4 polegadas"],
            ["Distância", "1 km ≈ 0,6214 milhas", "1 milha = 1,609 km", "100 km/h ≈ 62 mph"],
            ["Peso", "1 kg ≈ 2,2046 lb", "1 lb = 453,6 g", "Dobre o kg e some 10%"],
            ["Volume (EUA)", "1 litro ≈ 0,2642 gal EUA", "1 xícara EUA ≈ 236,6 mL", "4 litros ≈ 1,06 gal EUA"],
            ["Temperatura", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (ambiente)"]
          ]
        }
      },
      {
        h2: "Atenção aos galões e pints dos EUA vs. Reino Unido",
        p: [
          "Um galão líquido americano equivale a 3,785 litros (16 xícaras americanas), enquanto um galão imperial britânico tem 4,546 litros — 20% maior! Sempre confira se uma receita ou medição de consumo usa volume americano ou imperial britânico."
        ]
      },
      {
        h2: "Passo a passo: converta qualquer unidade com precisão",
        steps: [
          "Abra o Conversor de Unidades do Quicktoolls e escolha uma categoria: Comprimento, Peso, Temperatura, Área, Volume, Velocidade, Armazenamento de dados ou Consumo de combustível.",
          "Digite seu valor (aceita numerais arábicos e padrão) e selecione as unidades De e Para.",
          "Use o botão Inverter para reverter a conversão na hora e veja as checagens de temperatura (a ferramenta até sinaliza temperaturas abaixo do zero absoluto, −273,15 °C)."
        ]
      }
    ],
    faq: [
      ["Qual é a fórmula exata para converter Celsius em Fahrenheit?", "Multiplique Celsius por 9/5 (1,8) e some 32. Por exemplo, 25 °C × 1,8 + 32 = 77 °F. Para inverter, subtraia 32 e divida por 1,8."],
      ["Quantos centímetros tem 5 pés e 9 polegadas?", "5 pés e 9 polegadas equivalem a 69 polegadas; 69 × 2,54 = 175,26 cm."],
      ["Qual a diferença entre MB (decimal) e MiB (binário)?", "Fabricantes de discos usam base decimal 1 MB = 1.000 KB, enquanto sistemas operacionais costumam exibir base binária 1 MiB = 1.024 KiB — por isso um HD de 1 TB mostra ~931 GiB no Windows."],
      ["O Conversor de Unidades do Quicktoolls funciona offline?", "Sim. Depois de carregado, todas as conversões são calculadas instantaneamente no navegador."]
    ],
    conclusion: "Faça conversões exatas de comprimento, peso, temperatura, volume, velocidade e dados sem decorar fatores — abra o Conversor de Unidades do Quicktoolls."
  }
};
