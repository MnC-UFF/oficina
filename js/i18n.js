/* Cientista de Papel: English version.
   The app is written in Portuguese. When English is chosen (PT / EN button, or Preferências), this file swaps every
   text of the page for its English version: the HTML, the menus app.js builds from js/catalog.js, the messages, the
   tooltips. It keeps each original text, so switching back to Portuguese puts it back exactly.
   - EN: Portuguese text -> English text (whole texts, spaces ignored).
   - PAT: texts with a changing part (a number, a name, a file).
   - EN_HTML: whole paragraphs whose English sentence order differs, swapped as HTML (elements with data-i18n="key").
   To add a word: add it to EN (the Portuguese exactly as on the page). Texts missing from EN simply stay in Portuguese. */
(function () {
  'use strict';
  const EN = {
    // ---------- opening screen, title, panels ----------
    'Carregando...': 'Loading...', 'Bem-vindo!': 'Welcome!', 'Toque para entrar': 'Tap to enter',
    'Versão 1': 'Version 1',
    'Você já viu uma cientista de papel? Já pensou em ser uma? Monte a sua, do seu jeito!': 'Have you ever seen a paper scientist? Ever thought of becoming one? Build yours, your way!',
    'Vista': 'View', 'Boneca': 'Doll', 'Molde': 'Template', 'Fundo': 'Background', 'Girar': 'Spin',
    '📷 Foto': '📷 Photo', '📷 De frente': '📷 Front view', 'Foto': 'Photo', 'De frente': 'Front view',
    'Mostra a boneca em 3D': 'Shows the doll in 3D', 'Mostra a folha que vai ser impressa': 'Shows the sheet that will be printed',
    'Boneca em 3D': '3D doll', 'Cor do fundo da boneca (não muda a impressão)': 'Doll background color (does not change the printout)',
    'Copia uma foto da boneca como está na tela': 'Copies a photo of the doll as it is on screen', 'Copia uma foto da boneca de frente': 'Copies a front-view photo of the doll',
    'Liga e desliga o giro da boneca': 'Turns the doll\'s spinning on and off',
    'A vista 3D precisa de internet para carregar. O molde ao lado continua funcionando.': 'The 3D view needs the internet to load. The template still works.',
    'Arraste para girar a boneca e role (ou use dois dedos) para aproximar': 'Drag to turn the doll and scroll (or use two fingers) to zoom',
    'Mostrar': 'Show', 'Esconder': 'Hide', 'Mostrar molde': 'Show template', 'Esconder molde': 'Hide template',
    'Molde para imprimir': 'Template to print', 'Mostra ou esconde a folha do molde': 'Shows or hides the template sheet',
    'Folha anterior': 'Previous sheet', 'Próxima folha': 'Next sheet', 'Uma peça não cabe neste papel.': 'A piece does not fit on this paper.',
    'Código da boneca': 'Doll code',
    'O código guarda tudo o que você escolheu. Copie para salvar ou enviar; depois é só colar e aplicar para a boneca voltar.': 'The code keeps everything you chose. Copy it to save or send it; later just paste it and apply it to bring the doll back.',
    'Copiar': 'Copy', 'Colar': 'Paste', 'Aplicar': 'Apply',
    'Copia o código desta boneca': 'Copies this doll\'s code', 'Apaga o campo e cola o código copiado': 'Clears the box and pastes the copied code',
    'Monta a boneca do código no campo': 'Builds the doll from the code in the box',
    '▸ Boneca': '▸ Doll', 'Mostrar a boneca': 'Show the doll', 'Esconder a boneca': 'Hide the doll', 'Arraste para mudar o tamanho': 'Drag to resize',
    // ---------- top buttons, sound, theme, ⋯ menu ----------
    'Modo escuro e música': 'Theme, language and music', 'Tema, idioma e música': 'Theme, language and music',
    'Modo claro (toque para o modo escuro)': 'Light mode (tap for dark mode)', 'Modo escuro (toque para o modo claro)': 'Dark mode (tap for light mode)',
    'Música: tirar o som': 'Music: mute', 'Música: ligar o som': 'Music: unmute', 'Volume da música': 'Music volume',
    'Sobre e créditos': 'About and credits', '▶ Tutorial': '▶ Tutorial', 'Vídeo: como montar a boneca': 'Video: how to assemble the doll',
    'Recomeçar': 'Start over', 'Volta a boneca para o começo': 'Resets the doll to the start', 'Feedback': 'Feedback',
    'Mande sua opinião para a equipe': 'Send your opinion to the team',
    'Configurações': 'Settings', 'Fechar as configurações': 'Close settings', 'Fechar': 'Close',
    'Métricas': 'Metrics', 'Preferências': 'Preferences', 'Meus modelos': 'My designs', 'Kit de criação (GitHub)': 'Creation kit (GitHub)', 'Kit de criação': 'Creation kit',
    'Cores da página': 'Page colors', 'Padrão': 'Default', 'Lavanda': 'Lavender', 'Menta': 'Mint', 'Preto e branco': 'Black and white', 'Modo escuro': 'Dark mode',
    'Exibição das opções': 'Option display', 'Setas ‹ ›': 'Arrows ‹ ›', 'Setas': 'Arrows', 'Lista suspensa': 'Drop-down list',
    'Tamanho do texto': 'Text size', 'Pequeno': 'Small', 'Normal': 'Normal', 'Grande': 'Large', 'Extra grande': 'Extra large',
    // ---------- print ----------
    'Imprimir': 'Print', 'Nome na base': 'Name on the stand', 'O nome que aparece na base da boneca': 'The name shown on the doll\'s stand',
    'Letra': 'Font', 'Tamanho da letra': 'Font size', 'Papel': 'Paper', 'A4 (tamanho normal)': 'A4 (normal size)', 'A3 (boneca maior)': 'A3 (bigger doll)',
    'A4 é o tamanho normal; em A3 a boneca sai maior': 'A4 is the normal size; on A3 the doll comes out bigger',
    'O simplificado tem menos abas e é mais rápido; o completo fica mais firme; o plano é a boneca de frente, só para recortar; o de vestir é a boneca de frente com as roupas separadas': 'The simplified one has fewer tabs and is quicker; the complete one is sturdier; the flat one is the doll from the front, just to cut out; the dress-up one is the doll from the front with separate clothes',
    'Completo (mais estável)': 'Complete (sturdier)', 'Simplificado (mais rápido)': 'Simplified (quicker)', 'Completo': 'Complete', 'Simplificado': 'Simplified', 'Plano': 'Flat', 'De vestir': 'Dress-up', 'Cor da roupa de baixo da boneca': 'Color of the doll\'s underclothes', 'Roupa de baixo': 'Underclothes', 'Preparando as roupas...': 'Getting the clothes ready...',
    'QR code na base (só aparece se tiver um link)': 'QR code on the stand (only shows if there is a link)',
    'Baixar PDF': 'Download PDF', 'Baixa o molde em PDF para imprimir': 'Downloads the template as a PDF to print',
    'Como imprimir e montar': 'How to print and assemble',
    'Arredondada': 'Rounded', 'Estreita (nomes longos)': 'Narrow (long names)', 'Fina': 'Thin', 'Simples': 'Simple', 'Manuscrita': 'Handwritten', 'Cursiva': 'Cursive',
    // texts drawn on the sheet and the PDF
    'recortar': 'cut', 'dobrar': 'fold', 'folha': 'sheet',
    'Meninas nas Ciências · Arte: Ashley Campos e Vladimir Martins · Programação: Vladimir Martins · Modelo: TitanPapercraft · CC BY-NC-SA 4.0 · venda proibida':
      'Meninas nas Ciências · Art: Ashley Campos and Vladimir Martins · Code: Vladimir Martins · Model: TitanPapercraft · CC BY-NC-SA 4.0 · not for sale',
    // ---------- dialogs ----------
    'Como montar a sua boneca': 'How to assemble your doll', 'Fechar o vídeo': 'Close the video',
    'Recorte pelas linhas contínuas, vinque as tracejadas e cole as abas por dentro.': 'Cut along the solid lines, crease the dashed ones and glue the tabs on the inside. (The video captions are in Portuguese.)',
    'Conte o que achou, uma ideia ou um problema. A mensagem vai para a equipe do Meninas nas Ciências (uff.mnc@gmail.com).': 'Tell us what you think, an idea or a problem. The message goes to the Meninas nas Ciências team (uff.mnc@gmail.com).',
    'Seu email': 'Your email', 'Assunto': 'Subject', 'Mensagem': 'Message', 'Cancelar': 'Cancel', 'Enviar': 'Send', 'voce@exemplo.com': 'you@example.com',
    'Email para resposta': 'Reply-to email',
    'Imprimir e montar': 'Print and assemble', 'Imprimir:': 'Print:', 'Montar:': 'Assemble:', 'Uso:': 'Use:',
    'baixe o PDF e imprima em tamanho real (100%, sem "ajustar à página"). Em A4 a boneca sai no tamanho normal; em A3, maior.': 'download the PDF and print it at actual size (100%, no "fit to page"). On A4 the doll comes out at its normal size; on A3, bigger.',
    'recorte pelas linhas contínuas e dobre nas tracejadas. As abas brancas levam cola. O molde simplificado tem menos abas e é mais rápido de montar; o completo fica mais firme. O plano é a boneca vista de frente, sem base: é só recortar pelo contorno, sem dobrar nem colar. O de vestir traz a boneca e as roupas separadas: recorte tudo e dobre as abas brancas para trás dela, sem cola. O cabelo e o que vai na cabeça são uma peça para colar por último, por cima da roupa: passe cola só na parte da cabeça, para poder trocar as roupas. Se uma mecha vier solta com uma aba branca, cole a aba atrás da cabeça. Para ela ficar mais firme, cole a folha em um papel grosso antes de recortar.': 'cut along the solid lines and fold along the dashed ones. Glue goes on the white tabs. The simplified template has fewer tabs and is quicker to assemble; the complete one is sturdier. The flat one is the doll seen from the front, with no stand: just cut along the outline, no folding or gluing. The dress-up one has the doll and her clothes as separate pieces: cut everything out and fold the white tabs behind her, no glue needed. The hair and whatever is worn on the head are one piece to glue on last, over the clothes: put glue only on the head part, so the clothes can still be changed. If a lock comes loose with a white tab, glue the tab behind the head. To make her sturdier, glue the sheet onto thick paper before cutting.',
    'as bonecas e os moldes estão sob a licença': 'the dolls and templates are under the',
    ': pode imprimir, usar e adaptar dando o crédito ao projeto Meninas nas Ciências, sem vender.': ' license: you may print, use and adapt them, crediting the Meninas nas Ciências project, as long as you do not sell them.',
    'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br': 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en',
    // Métricas
    'Período': 'Period', 'Este mês': 'This month', 'Últimos 7 dias': 'Last 7 days', 'Últimos 30 dias': 'Last 30 days', 'Últimos 60 dias': 'Last 60 days',
    'Últimos 90 dias': 'Last 90 days', 'Este ano': 'This year', 'Ano passado': 'Last year', 'Desde o início': 'All time', 'Personalizado...': 'Custom...',
    'De': 'From', 'Até': 'To', 'Data inicial': 'Start date', 'Data final': 'End date', 'Todas as bonecas': 'All dolls',
    'Carregando as métricas...': 'Loading the metrics...', 'As métricas ainda não estão ligadas nesta versão do app.': 'Metrics are not turned on in this version of the app.',
    'Não foi possível carregar as métricas agora. Tente de novo mais tarde.': 'Could not load the metrics right now. Please try again later.',
    'Visita ao site': 'Site visit', 'Visitas ao site': 'Site visits', 'Boneca impressa': 'Doll printed', 'Bonecas impressas': 'Dolls printed',
    'Boneca diferente': 'Different doll', 'Bonecas diferentes': 'Different dolls',
    'Nenhuma boneca impressa nesse período.': 'No dolls printed in this period.', 'Ainda não há bonecas impressas.': 'No dolls printed yet.',
    'Personalizada': 'Custom', 'Cor da pele': 'Skin color', 'Cor do cabelo': 'Hair color',
    // Preferências (first visit)
    'Boas-vindas ao Cientista de Papel!': 'Welcome to Cientista de Papel (Paper Scientist)!',
    'Aqui você monta a sua cientista do seu jeito e vê a boneca em 3D enquanto escolhe. Depois o programa faz o molde planificado: é só baixar o PDF, imprimir, recortar, dobrar e montar a boneca de verdade.':
      'Here you build your own scientist, your way, and see the doll in 3D while you choose. Then the app makes the flat template: just download the PDF, print, cut, fold and assemble the real doll.',
    'Antes de começar, escolha como prefere ver a página:': 'Before you start, choose how you would like to see the page:',
    'Como escolher cabelo, roupas e acessórios': 'How to pick hair, clothes and accessories',
    'Toque nas setas para passar as opções uma por uma e ver cada uma na boneca.': 'Tap the arrows to go through the options one by one and see each one on the doll.',
    'Toque no nome para abrir a lista com todas as opções e escolher direto.': 'Tap the name to open the list with all the options and pick one directly.',
    'Pode mudar depois': 'You can change this later',
    'Tudo isso pode ser trocado a qualquer momento no botão': 'You can change all of this at any time with the',
    ', no alto da página, ao lado de Feedback. Lá, em Preferências, também dá para abrir esta tela de novo.': ' button at the top of the page, next to Feedback. There, under Preferences, you can also open this window again.',
    'O que tem em cada parte da página': 'What is in each part of the page',
    'A boneca em 3D. Arraste para girar e use a roda do mouse ou dois dedos para aproximar. Tem botões para mudar o fundo, tirar foto e parar de girar.':
      'The doll in 3D. Drag to turn it and use the mouse wheel or two fingers to zoom. It has buttons to change the background, take a photo and stop the spinning.',
    'A folha que vai ser impressa, com as linhas de corte e de dobra.': 'The sheet that will be printed, with the cut and fold lines.',
    'Guarda tudo o que você escolheu. Copie para salvar ou mandar para alguém, e cole depois para a boneca voltar.': 'Keeps everything you chose. Copy it to save it or send it to someone, and paste it later to bring the doll back.',
    'Cabelo, Rosto, Corpo, Acessórios': 'Hair, Face, Body, Accessories',
    'Os menus para montar a boneca. Toque no título para abrir. O círculo ao lado de cada opção muda a cor.': 'The menus to build the doll. Tap a title to open it. The circle next to each option changes its color.',
    'Nome na base, tipo de letra, papel (A4 ou A3), tipo de molde e o botão Baixar PDF.': 'Name on the stand, font, paper (A4 or A3), template type and the Download PDF button.',
    'Sobre o projeto e créditos.': 'About the project and credits.', 'Tutorial': 'Tutorial', 'Vídeo de como montar a boneca.': 'Video on how to assemble the doll.',
    'Volta a boneca para o começo.': 'Resets the doll to the start.', 'Mande uma ideia ou um problema para a equipe.': 'Send an idea or a problem to the team.',
    'No botão ⋯: envie um cabelo, estampa ou marca no rosto que você desenhou com o': 'In the ⋯ button: upload a hair, shirt print or face marking you drew with the',
    '. Fica salvo só neste navegador.': '. It is saved only in this browser.',
    'Sol / lua, PT / EN e música': 'Sun / moon, PT / EN and music',
    'O quadrado com o sol ou a lua troca entre o modo claro e o escuro; PT / EN troca o idioma (português ou inglês); o alto-falante e a barra ligam, desligam e ajustam a música.':
      'The square with the sun or the moon switches between light and dark mode; PT / EN switches the language (Portuguese or English); the speaker and the bar turn the music on, off and up or down.',
    'Dica: deixe o mouse parado em cima de um botão para ver o que ele faz.': 'Tip: hold the mouse still over a button to see what it does.',
    'Não mostrar mais': 'Do not show again', 'Confirmar': 'Confirm',
    // Meus modelos
    'Crie o seu próprio cabelo, estampa ou marca no rosto! Baixe os modelos de desenho no': 'Create your own hair, shirt print or face marking! Download the drawing templates from the',
    ', desenhe por cima e envie aqui.': ', draw over them and upload them here.',
    'Onde entra': 'Where it goes', 'Estampa da camisa': 'Shirt print', 'Marcas do rosto': 'Face markings',
    'Peça da frente (fica na frente do rosto)': 'Front piece (goes in front of the face)', 'Peça de trás': 'Back piece',
    'Frente da camisa': 'Shirt front', 'Costas da camisa': 'Shirt back', 'Frente do rosto': 'Face front',
    'Nome do modelo': 'Design name', 'Ex.: Tranças da Ana': 'E.g.: Ana\'s braids', 'Arquivos aceitos:': 'Accepted files:',
    'só PNG (de preferência com fundo transparente) ou SVG, de até 5 MB,': 'only PNG (preferably with a transparent background) or SVG, up to 5 MB,',
    'exatamente do tamanho do modelo do kit': 'exactly the size of the kit template',
    'para aquela parte (o tamanho aparece ao lado de cada uma). Outros tipos e tamanhos são recusados.': 'for that part (the size is shown next to each one). Other types and sizes are refused.',
    'Salvar e usar': 'Save and use', 'Salvos neste navegador': 'Saved in this browser', 'Nenhum modelo ainda.': 'No designs yet.', 'Apagar': 'Delete',
    'Fica só aqui:': 'Stays only here:',
    'o modelo é guardado apenas neste navegador, neste aparelho. Nada é enviado para a internet, e o código da boneca não leva o modelo. Se os dados do navegador forem apagados, o modelo some.':
      'the design is kept only in this browser, on this device. Nothing is sent to the internet, and the doll code does not carry the design. If the browser data is cleared, the design is gone.',
    'Quer contribuir?': 'Want to contribute?', 'Mande o seu desenho para': 'Send your drawing to',
    '. Ele pode entrar no app para todo mundo numa próxima atualização, com o crédito para você.': '. It may be added to the app for everyone in a future update, with credit to you.',
    'Dê um nome ao seu modelo.': 'Give your design a name.', 'Escolha pelo menos um arquivo.': 'Choose at least one file.',
    'Não deu para salvar neste navegador (o espaço pode estar cheio ou a navegação é anônima).': 'Could not save in this browser (storage may be full, or this is a private window).',
    // cookies
    'Aviso de cookies': 'Cookie notice', 'Usamos cookies do Google Analytics para contar as visitas ao site, sem identificar você.': 'We use Google Analytics cookies to count visits to the site, without identifying you.',
    'Não aceito': 'Decline', 'Aceito': 'Accept',
    // about
    'Sobre o Cientista de Papel': 'About Cientista de Papel', 'Logo do projeto Meninas nas Ciências': 'Meninas nas Ciências project logo',
    'Créditos': 'Credits', 'Programação:': 'Code:', 'Vladimir Martins, com o auxílio de inteligência artificial (Claude, da Anthropic)': 'Vladimir Martins, with the help of artificial intelligence (Claude, by Anthropic)',
    'Arte e recursos visuais:': 'Art and visual assets:', 'Ashley Campos e Vladimir Martins': 'Ashley Campos and Vladimir Martins',
    'Modelo base da boneca:': 'Base doll model:', 'TitanPapercraft, comissionado pelo projeto Meninas nas Ciências': 'TitanPapercraft, commissioned by the Meninas nas Ciências project',
    'Música:': 'Music:', 'leemondrop1, comissionada pelo projeto Meninas nas Ciências': 'leemondrop1, commissioned by the Meninas nas Ciências project',
    'Direitos e uso': 'Rights and use', 'O código e esta ferramenta são propriedade do projeto Meninas nas Ciências.': 'The code and this tool are the property of the Meninas nas Ciências project.',
    'As bonecas e os moldes estão licenciados sob a licença': 'The dolls and templates are licensed under the',
    'Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 (CC BY-NC-SA 4.0)': 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)',
    '. Você pode imprimir, usar e adaptar, desde que dê o crédito ao projeto Meninas nas Ciências e compartilhe as adaptações sob a mesma licença.':
      ' license. You may print, use and adapt them, as long as you credit the Meninas nas Ciências project and share your adaptations under the same license.',
    'Uso não comercial:': 'Non-commercial use:', 'é proibido vender as bonecas, os moldes ou esta ferramenta.': 'selling the dolls, the templates or this tool is not allowed.',
    'O projeto Meninas nas Ciências está protocolado sob o número SIAEX Protocolo 468.1.2024. Conheça o projeto em': 'The Meninas nas Ciências project is registered at UFF under SIAEX protocol number 468.1.2024. Learn more about the project at',
    // colour picker
    'Pronto': 'Done', 'Fechar cores': 'Close colors', 'Roda de cores: setas mudam a cor': 'Color wheel: the arrow keys change the color',
    'Claro / escuro': 'Light / dark', 'Código da cor': 'Color code', 'Degradê': 'Gradient', 'Degradê: duas cores': 'Gradient: two colors',
    'De cima para baixo': 'Top to bottom', 'De baixo para cima': 'Bottom to top', 'Da esquerda para a direita': 'Left to right', 'Da direita para a esquerda': 'Right to left',
    'Cinza clarinho': 'Light gray', 'Branco': 'White', 'Vermelho claro': 'Light red', 'Azul': 'Blue', 'Cinza escuro': 'Dark gray',
    // option rows
    'Lado:': 'Side:', 'Esquerda': 'Left', 'Direita': 'Right', 'Os dois': 'Both', 'Lista': 'List', 'Escolher…': 'Choose…',
    'Número na camisa (0 a 99)': 'Shirt number (0 to 99)', 'Número na camisa: de 0 a 9 ou de 00 a 99': 'Shirt number: 0 to 9 or 00 to 99',
    'Você mudou alguma peça deste uniforme': 'You changed something in this uniform',
    // messages
    'Foto salva na área de transferência.': 'Photo copied to the clipboard.', 'Foto salva como arquivo.': 'Photo saved as a file.',
    'Não foi possível salvar o arquivo aqui.': 'Could not save the file here.', 'Sem internet não dá para fazer o PDF.': 'The PDF cannot be made without the internet.',
    'PDF pronto.': 'PDF ready.', 'Imagem pronta.': 'Image ready.', 'Boneca carregada.': 'Doll loaded.',
    'Abrindo o seu email. Se não abrir, escreva para uff.mnc@gmail.com.': 'Opening your email. If it does not open, write to uff.mnc@gmail.com.',
    'Código copiado.': 'Code copied.', 'Selecione o código e copie (Ctrl+C).': 'Select the code and copy it (Ctrl+C).',
    'Código inválido. Confira se copiou ele inteiro.': 'Invalid code. Check that you copied all of it.',
    'Cole o código (Ctrl+V) e aperte Aplicar.': 'Paste the code (Ctrl+V) and press Apply.', 'Código colado. Aperte Aplicar.': 'Code pasted. Press Apply.',
    'Nenhum código copiado.': 'No code copied.',

    // ---------- js/catalog.js: rows, options, colours ----------
    'Cabelo': 'Hair', 'Rosto': 'Face', 'Corpo': 'Body', 'Acessórios': 'Accessories', 'Roupa': 'Clothes',
    'Raspado': 'Shaved', 'Chanel': 'Bob', 'Ondulado curto': 'Short wavy', 'Liso curto': 'Short straight', 'Preso de lado': 'Tied to the side',
    'Longo liso': 'Long straight', 'Longo com ondas': 'Long wavy', 'Dreads': 'Dreadlocks', 'Cacheado curto': 'Short curly', 'Cacheado lateral': 'Side-swept curls',
    'Cacheado volumoso': 'Big curls', 'Black power': 'Afro', 'Cacheado longo': 'Long curly', 'Coque': 'Bun', 'Rabo de cavalo': 'Ponytail', 'Curto': 'Short',
    'Longo liso com cocar': 'Long straight with feather headdress', 'Longo liso com faixa': 'Long straight with headband', 'Turbante': 'Turban',
    'Lenço solto': 'Loose headscarf', 'Coque baixo': 'Low bun', 'Chanel liso': 'Straight bob', 'Curtinho': 'Very short', 'Liso médio': 'Medium straight',
    'Tranças com coque': 'Braids with bun', 'Tranças nagô': 'Cornrows', 'Puff alto': 'High puff', 'Pixie com franja': 'Pixie with bangs',
    'Espelhar lado': 'Mirror side', 'Turbante de poá': 'Polka-dot turban', 'Comprimento': 'Length', 'Longo': 'Long', 'Médio': 'Medium',
    'Testa': 'Hairline', 'Do cabelo': 'Match hair', 'Livre': 'Clean', 'Arco': 'Arch', 'Pontas': 'Wisps', 'Ondas': 'Waves', 'Reta': 'Straight',
    'Bico de viúva': 'Widow\'s peak', 'Risca no meio': 'Middle part',
    'Sobrancelhas': 'Eyebrows', 'Naturais': 'Natural', 'Finas': 'Thin', 'Grossas': 'Thick', 'Arqueadas': 'Arched', 'Retas': 'Straight',
    'Preocupadas': 'Worried', 'Bravas': 'Angry', 'Olhos': 'Eyes', 'Clássicos': 'Classic', 'Felizes': 'Happy', 'Cílios': 'Eyelashes',
    'Nariz': 'Nose', 'Sem nariz': 'No nose', 'Nariz A': 'Nose A', 'Nariz B': 'Nose B', 'Nariz C': 'Nose C', 'Nariz D': 'Nose D',
    'Boca': 'Mouth', 'Sorriso': 'Smile', 'Sorriso aberto': 'Big smile', 'Sorriso com aparelho': 'Smile with braces', 'Batom': 'Lipstick',
    'Batom sorrindo': 'Lipstick smile', 'Língua': 'Tongue out', 'De lado': 'Sideways', 'Surpresa': 'Surprised', 'Séria': 'Serious', 'Triste': 'Sad',
    'Máscara branca': 'White mask', 'Máscara azul': 'Blue mask',
    'Marcas': 'Marks', 'Sem marcas': 'No marks', 'Rosadas': 'Rosy cheeks', 'Sardas': 'Freckles', 'Covinhas': 'Dimples', 'Pinta': 'Beauty mark',
    'Linhas do sorriso': 'Smile lines', 'Pés de galinha': 'Crow\'s feet', 'Linhas na testa': 'Forehead lines', 'Olheiras': 'Under-eye circles',
    'Pele': 'Skin', 'Uniforme': 'Uniform', 'Aeronáutica': 'Air Force', 'Astronauta': 'Astronaut', 'Biologia de campo': 'Field biology', 'Bombeiros': 'Firefighters',
    'Enfermagem': 'Nursing', 'Engenharia': 'Engineering', 'Exército': 'Army', 'Farmácia': 'Pharmacy', 'Marinha': 'Navy', 'Medicina': 'Medicine',
    'Paleontologia': 'Paleontology', 'Pesquisadora': 'Researcher', 'Polícia': 'Police', 'Veterinária': 'Veterinary', 'Seleção brasileira': 'Brazil national team',
    'Camisa': 'Shirt', 'Lisa': 'Plain', 'Átomo': 'Atom', 'Estrela': 'Star', 'Laboratório': 'Lab', 'Listras': 'Stripes', 'Onça': 'Jaguar print',
    'Florzinhas': 'Little flowers', 'Faixas geométricas': 'Geometric bands', 'Poá': 'Polka dots', 'Bolinhas grandes': 'Big dots', 'Farda': 'Military',
    'Camuflado': 'Camouflage', 'Faixas refletivas': 'Reflective stripes', 'Seleção': 'Brazil jersey', 'Macacão': 'Coveralls', 'Tamanho': 'Size',
    'Número': 'Number', 'Sem número': 'No number', 'Frente': 'Front', 'Costas': 'Back', 'Cropped': 'Crop top', 'Piercing no umbigo': 'Belly button piercing',
    'Gola': 'Neckline', 'Alcinha e tomara que caia não têm gola': 'Spaghetti straps and strapless have no neckline', 'Redonda': 'Round',
    'Gola U': 'U-neck', 'Gola V': 'V-neck', 'Decote U': 'Deep U-neck', 'Decote V': 'Deep V-neck', 'Colarinho': 'Collar',
    'Mangas': 'Sleeves', 'Manga longa': 'Long sleeves', 'Manga curta': 'Short sleeves', 'Sem manga': 'Sleeveless', 'Alcinha': 'Spaghetti straps',
    'Tomara que caia': 'Strapless', 'Mangas em degradê': 'Gradient sleeves',
    'Calça': 'Pants', 'Comprida': 'Long', 'Curta': 'Short', 'Bermuda': 'Bermuda shorts', 'Shorts': 'Shorts',
    'Bolsos': 'Pockets', 'Com bolsos': 'With pockets', 'Sem bolsos': 'No pockets',
    'Cinto': 'Belt', 'Clássico': 'Classic', 'Sem cinto': 'No belt', 'Cinto fino': 'Thin belt', 'Fivela dourada': 'Gold buckle', 'Suspensórios': 'Suspenders',
    'Calçado': 'Shoes', 'Tênis': 'Sneakers', 'Descalço': 'Barefoot', 'Chinelo': 'Flip-flops', 'Chuteira': 'Soccer cleats', 'Meia curta': 'Ankle socks', 'Meia 3/4': 'Knee socks',
    'Terceira peça': 'Outer layer', 'Sem terceira peça': 'No outer layer', 'Jaleco': 'Lab coat', 'Sobretudo': 'Overcoat', 'Blazer': 'Blazer',
    'Jaqueta jeans': 'Denim jacket', 'Colete': 'Vest', 'Fechado': 'Closed',
    'Com jaleco': 'With lab coat', 'Sem jaleco': 'No lab coat', 'Jaleco de manga curta': 'Short-sleeved lab coat', 'Jaleco fechado': 'Closed lab coat',
    'Saia': 'Skirt', 'Sem saia': 'No skirt', 'Saia curta': 'Short skirt', 'Plissada': 'Pleated',
    'Na cabeça': 'On the head', 'Nada': 'Nothing', 'Tiara': 'Headband', 'Flor': 'Flower', 'Laço': 'Bow', 'Coroa de flores': 'Flower crown',
    'Boné': 'Cap', 'Não cabe com o boné': 'Does not fit with the cap', 'Chapéu de campo': 'Field hat', 'Não cabe com o chapéu': 'Does not fit with the hat',
    'Touca': 'Surgical cap', 'Não cabe com a touca': 'Does not fit with the cap', 'Capacete': 'Helmet', 'Não cabe com o capacete': 'Does not fit with the helmet',
    'Quepe': 'Peaked cap', 'Não cabe com o quepe': 'Does not fit with the peaked cap', 'Capacete de astronauta': 'Astronaut helmet',
    'O capacete cobre o cabelo': 'The helmet covers the hair',
    'Óculos': 'Glasses', 'Sem óculos': 'No glasses', 'Redondos': 'Round', 'Quadrados': 'Square', 'Gatinho': 'Cat-eye', 'Coração': 'Heart',
    'De sol': 'Sunglasses', 'Meia armação': 'Half-rim', 'Óculos de proteção': 'Safety goggles',
    'Brincos': 'Earrings', 'Sem brincos': 'No earrings', 'Argolas': 'Hoops', 'Bolinhas': 'Studs', 'Estrelas': 'Stars', 'Pena': 'Feather', 'Gota': 'Drop',
    'Gota de pérola': 'Pearl drop', 'Maxi argola': 'Big hoop',
    'Piercing orelha': 'Ear piercing', 'Sem piercing': 'No piercing', 'Barra': 'Bar', 'Argolinha': 'Small hoop', 'Piercing sobrancelha': 'Eyebrow piercing',
    'Argola': 'Hoop', 'Piercing nariz': 'Nose piercing', 'Septo': 'Septum', 'Bolinha': 'Stud',
    'No pescoço': 'Around the neck', 'Colar de pérolas': 'Pearl necklace', 'Pingente': 'Pendant', 'Medalhão': 'Locket', 'Estetoscópio': 'Stethoscope',
    'Crachá': 'ID badge', 'Gravata': 'Tie', 'Gravata borboleta': 'Bow tie', 'Cachecol': 'Scarf', 'Xale': 'Shawl', 'Colar de sementes': 'Seed necklace',
    'Colar de miçangas': 'Bead necklace', 'Gargantilha': 'Choker', 'precisa de gola aberta': 'needs an open neckline',
    'Braçadeira': 'Armband', 'Sem braçadeira': 'No armband', 'Capitã (C)': 'Captain (C)',
    'Relógio': 'Watch', 'Sem relógio': 'No watch', 'Pulseira': 'Bracelet', 'Sem pulseira': 'No bracelet', 'Pulseira fina': 'Thin bracelet',
    'Pulseira grossa': 'Thick bracelet', 'Pulseira tripla': 'Triple bracelet', 'Luvas': 'Gloves', 'Sem luvas': 'No gloves', 'Com luvas': 'With gloves',
    'Meia': 'Socks', 'Sapatos': 'Shoes', 'Jaleco / casaco': 'Lab coat / jacket', 'Elástico do cabelo': 'Hair tie', 'Penas do cocar': 'Headdress feathers',
    'Faixa': 'Headband', 'Lenço': 'Headscarf', 'Enfeite da cabeça': 'Head accessory', 'Colar / crachá': 'Necklace / badge', 'Pulseira do relógio': 'Watch strap',
    'Estampa': 'Print', 'Base': 'Stand', 'Fundo da boneca': 'Doll background', 'QR code': 'QR code', 'cor 2': 'color 2',
    'Na mão': 'In the hand', 'Mão direita': 'Right hand', 'Mão esquerda': 'Left hand', 'Livro': 'Book', 'Béquer': 'Beaker', 'Câmera fotográfica': 'Camera',
    'Prancheta': 'Clipboard', 'Microfone': 'Microphone', 'Telescópio': 'Telescope', 'Contador Geiger': 'Geiger counter', 'Lupa': 'Magnifying glass',
    'Microscópio': 'Microscope', 'Tubos de ensaio': 'Test tubes', 'Notebook': 'Laptop', 'Martelo de geóloga': 'Geologist\'s hammer', 'Planta': 'Plant',
    'Globo terrestre': 'Globe', 'Calculadora': 'Calculator', 'Foguete': 'Rocket',
  };

  // whole paragraphs (data-i18n="key") whose English sentence order differs from the Portuguese pieces
  const EN_HTML = {
    aboutP1: 'Who has never cut out a paper doll, chosen her clothes, hair and accessories and made up a story for her? Cientista de Papel (Paper Scientist) grows out of that fond memory of a childhood game so closely tied to girls, shared by the coordinators and the team of the <strong>Meninas nas Ciências</strong> (Girls in Science) project.',
    aboutP2: 'Here that game is reimagined. Instead of a ready-made doll, each person creates their own scientist, any way they like: with their skin color, their hair, their style. Then they print, cut, fold and assemble the doll in 3D, using <em>papercraft</em> (also known as <em>pepakura</em>). Seeing themselves in the doll, children can also imagine themselves as scientists.',
    aboutP3: 'It is a playful, story-based way of talking about representation and of showing that science is a place for girls and women too, of every kind.',
    aboutP4: 'These templates were used to make the paper scientists in the book <em>Meninas nas Ciências - UFF: cientistas de papel</em>, volume 1 (in Portuguese; <a href="https://app.uff.br/riuff/handle/1/41372" target="_blank" rel="noopener">RIUFF</a>, <a href="https://arca.fiocruz.br/items/f602f23f-81b4-4002-8b71-af05b8ae5d8c" target="_blank" rel="noopener">ARCA</a>).',
  };

  const norm = s => s.replace(/\s+/g, ' ').trim();
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const LOWER = {}; for (const k in EN) LOWER[k.toLowerCase()] = EN[k];
  const ord = n => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  // a part that must translate for the whole to (null otherwise)
  const need = s => { const r = tr(s); if (r == null) throw 0; return r; };
  const list = s => s.split(', ').map(need).join(', ');
  const PAT = [
    [/^(.+) \*$/, m => need(m[1]) + ' *'],
    [/^(.+): anterior$/, m => need(m[1]) + ': previous'],
    [/^(.+): próximo$/, m => need(m[1]) + ': next'],
    [/^(.+): lado$/, m => need(m[1]) + ': side'],
    [/^Cor: (.+)$/, m => 'Color: ' + list(m[1])],
    [/^Folha (\d+) de (\d+)$/, m => `Sheet ${m[1]} of ${m[2]}`],
    [/^Opção (\d+)$/, m => 'Option ' + m[1]],
    [/^(\d+)º lugar$/, m => ord(+m[1]) + ' place'],
    [/^(.+) \(meu\)$/, m => m[1] + ' (mine)'],
    [/^(\d\d\/\d\d\/\d{4}) a (\d\d\/\d\d\/\d{4})$/, m => `${m[1]} to ${m[2]}`],
    [/^cor (#\w+)$/, m => 'color ' + m[1]],
    [/^(.+) (#[0-9a-f]{3,8})$/i, m => need(m[1]) + ' ' + m[2]],
    [/^\(modelo: (.+)\)$/, m => `(template: ${m[1]})`],
    [/^· (.+)$/, m => '· ' + need(m[1])],
    [/^Apagar (.+)$/, m => 'Delete ' + m[1]],
    [/^"(.+)" apagado\.$/, m => `"${m[1]}" deleted.`],
    [/^"(.+)" salvo e colocado na boneca\.$/, m => `"${m[1]}" saved and put on the doll.`],
    [/^Uniforme "(.+)" aplicado\.$/, m => `Uniform "${need(m[1])}" applied.`],
    [/^(.+): trocado (.+)$/, m => `${need(m[1])}: changed ${list(m[2])}`],
    [/^Não foi possível criar o PDF: (.*)$/, m => 'Could not create the PDF: ' + m[1]],
    [/^Não foi possível criar a imagem: (.*)$/, m => 'Could not create the image: ' + m[1]],
    [/^"(.+)": só aceitamos arquivos PNG ou SVG\.$/, m => `"${m[1]}": only PNG or SVG files are accepted.`],
    [/^"(.+)": o arquivo passa de 5 MB\.$/, m => `"${m[1]}": the file is larger than 5 MB.`],
    [/^"(.+)": o conteúdo não é um (PNG|SVG) de verdade\.$/, m => `"${m[1]}": the content is not a real ${m[2]}.`],
    [/^"(.+)" tem (\d+ × \d+) px, mas esta parte precisa de (.+) \(o tamanho do modelo do kit\)\. Use o modelo certo para esta parte\.$/,
      m => `"${m[1]}" is ${m[2]} px, but this part needs ${m[3]} (the size of the kit template). Use the right template for this part.`],
    [/^"(.+)": o SVG não diz o tamanho \(width\/height ou viewBox\)\. Esta parte precisa de (.+)\.$/,
      m => `"${m[1]}": the SVG does not state its size (width/height or viewBox). This part needs ${m[2]}.`],
    [/^"(.+)" tem a proporção (\d+ × \d+), mas esta parte precisa de (.+) \(o tamanho do modelo do kit\)\. Use o modelo certo para esta parte\.$/,
      m => `"${m[1]}" has the proportions ${m[2]}, but this part needs ${m[3]} (the size of the kit template). Use the right template for this part.`],
    [/^"(.+)": não foi possível abrir a imagem\.$/, m => `"${m[1]}": could not open the image.`],
  ];
  // the last tries: "Row: option", "A, B" and "Label (note)" when every part is known
  const LATE = [
    [/^(.+?): (.+)$/, m => need(m[1]) + ': ' + need(m[2])],
    [/^(.+), (.+)$/, m => list(m[0])],
    [/^(.+) \((.+)\)$/, m => need(m[1]) + ' (' + need(m[2]) + ')'],
  ];
  function tr(s) {
    const k = norm(String(s)); if (!k || !/\p{L}/u.test(k)) return null;
    if (has(EN, k)) return EN[k];
    for (const [re, f] of PAT) { const m = k.match(re); if (m) try { return f(m); } catch (e) { /* a part is unknown */ } }
    const lk = LOWER[k.toLowerCase()];
    if (lk != null) return k[0] !== k[0].toUpperCase() ? lk[0].toLowerCase() + lk.slice(1) : lk;
    for (const [re, f] of LATE) { const m = k.match(re); if (m) try { return f(m); } catch (e) { /* a part is unknown */ } }
    return null;
  }

  let lang = 'pt';
  try { lang = (JSON.parse(localStorage.getItem('cientista-de-papel-ui') || '{}').lang === 'en') ? 'en' : 'pt'; } catch (e) {}
  const t = s => (lang === 'en' ? (tr(s) ?? s) : s);

  /* ---------------- the page: every text node and a few attributes ---------------- */
  const ATTRS = ['title', 'aria-label', 'placeholder', 'alt'];
  const textPt = new WeakMap(), attrPt = new WeakMap(), htmlPt = new WeakMap();
  const SKIP = 'script, style, textarea, [data-noi18n], [data-i18n]';
  const keepWs = (orig, s) => orig.match(/^\s*/)[0] + s + orig.match(/\s*$/)[0];
  function doText(n) {
    const p = n.parentElement; if (!p || p.closest(SKIP)) return;
    const cur = n.data;
    if (textPt.has(n)) { const o = textPt.get(n), r = tr(o); if (r != null && cur === keepWs(o, r)) return; }   // ours already
    const r = tr(cur); if (r == null) { textPt.delete(n); return; }
    textPt.set(n, cur); n.data = keepWs(cur, r);
  }
  function doAttr(e, a) {
    if (!e.hasAttribute(a) || e.closest('[data-noi18n]')) return;
    const cur = e.getAttribute(a), m = attrPt.get(e) || {};
    if (has(m, a)) { const r = tr(m[a]); if (r != null && cur === r) return; }
    const r = tr(cur); if (r == null) { delete m[a]; return; }
    m[a] = cur; attrPt.set(e, m); e.setAttribute(a, r);
  }
  function doHref(e) {   // only the licence link changes (to its English page)
    const cur = e.getAttribute('href'); if (!cur || !has(EN, cur)) return;
    const m = attrPt.get(e) || {}; m.href = cur; attrPt.set(e, m); e.setAttribute('href', EN[cur]);
  }
  function doHtml(e) {
    const k = e.getAttribute('data-i18n'); if (!has(EN_HTML, k) || htmlPt.has(e)) return;
    htmlPt.set(e, e.innerHTML); e.innerHTML = EN_HTML[k];
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || root.closest('script, style')) return;
    const els = [root, ...root.querySelectorAll('*')];
    for (const e of els) {
      if (e.hasAttribute('data-i18n')) doHtml(e);
      for (const a of ATTRS) if (e.hasAttribute(a)) doAttr(e, a);
      if (e.tagName === 'A' && e.hasAttribute('href')) doHref(e);
    }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) doText(n);
  }
  function restore(root) {
    for (const e of [root, ...root.querySelectorAll('*')]) {
      if (htmlPt.has(e)) { e.innerHTML = htmlPt.get(e); htmlPt.delete(e); }
      const m = attrPt.get(e); if (m) { for (const a in m) e.setAttribute(a, m[a]); attrPt.delete(e); }
    }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (textPt.has(n)) { n.data = textPt.get(n); textPt.delete(n); }
  }
  // whatever app.js writes later (menus, messages, tooltips) is translated as it appears
  const mo = new MutationObserver(recs => {
    if (lang !== 'en') return;
    for (const r of recs) {
      if (r.type === 'characterData') doText(r.target);
      else if (r.type === 'attributes') doAttr(r.target, r.attributeName);
      else r.addedNodes.forEach(walk);
    }
  });
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'pt';
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (lang === 'en') walk(document.body); else restore(document.body);
    mo.takeRecords();
  }
  mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  if (lang === 'en') setLang('en'); else document.documentElement.lang = 'pt-BR';
  window.CDP_I18N = { t, tr, setLang, get lang() { return lang; } };
})();
