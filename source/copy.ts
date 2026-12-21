import { countedText, countForm, groupedNumber } from '#source/counted-text';

const longDates = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'America/Sao_Paulo',
  year: 'numeric',
});

export const copy = {
  text: {
    benefitChurchText:
      'Histórias que católicos e evangélicos contam juntos, sem doutrina de uma igreja só.',
    benefitChurchTitle: 'Para toda a família cristã',
    benefitPauseText:
      'Em vez de rolar a tela, a criança escolhe uma história, pinta e termina. Vale no papel e no jogo.',
    benefitPauseTitle: 'Uma pausa nos vídeos',
    benefitTableText:
      'Cada página traz uma pergunta aberta para os pais. A conversa sobre a história acontece enquanto a criança pinta.',
    benefitTableTitle: 'Para conversar pintando',
    benefitTabletText:
      'Abra o PDF num app de desenho e pinte com a caneta ou o dedo. Funciona no celular.',
    benefitTabletTitle: 'No tablet',
    bumpLabel: 'No checkout, você pode incluir',
    bumpText: 'Licença para a turma da igreja ou da catequese e atividades extras.',
    bumpTitle: 'Kit Turma EBD & Catequese',
    buyFullTitle: 'Quero meu livro digital',
    buyShortTitle: 'Quero o livro',
    checkoutNote: 'Pix ou cartão de crédito.',
    colorBeige: 'Bege',
    colorBlack: 'Preto',
    colorBlue: 'Azul',
    colorBrown: 'Marrom',
    colorCream: 'Creme',
    colorDarkBlue: 'Azul escuro',
    colorDarkBrown: 'Marrom escuro',
    colorDarkGray: 'Cinza escuro',
    colorDarkGreen: 'Verde escuro',
    colorDarkRed: 'Vermelho escuro',
    colorGold: 'Dourado',
    colorGray: 'Cinza',
    colorGreen: 'Verde',
    colorLightBlue: 'Azul claro',
    colorLightBrown: 'Marrom claro',
    colorLightGray: 'Cinza claro',
    colorLightGreen: 'Verde claro',
    colorLightPink: 'Rosa claro',
    colorLightYellow: 'Amarelo claro',
    colorLilac: 'Lilás',
    colorMint: 'Verde-água',
    colorNavy: 'Azul-marinho',
    colorOrange: 'Laranja',
    colorPeach: 'Pêssego',
    colorPink: 'Rosa',
    colorPurple: 'Roxo',
    colorRed: 'Vermelho',
    colorTurquoise: 'Turquesa',
    colorYellow: 'Amarelo',
    cookieAcceptLabel: 'Aceitar',
    cookieBannerPixelReassurance: 'Se recusar, paramos na hora. O site funciona igual.',
    cookieBannerPixelText: 'Medimos de qual anúncio você veio. Podemos ver o uso do site?',
    cookieBannerReassurance: 'O site funciona igual.',
    cookieBannerText: 'Tudo bem medirmos como você usa o site e de qual anúncio veio?',
    cookieBannerTitle: 'Cookies de publicidade',
    cookiePrivacyLink: 'Saiba mais',
    cookieRefuseLabel: 'Recusar',
    coverKicker: 'Livro bíblico de colorir',
    drawingLevelDetailed: 'Detalhado',
    drawingLevelSimple: 'Simples',
    ebookText: 'Livro para imprimir e jogo de pintar na tela.',
    ebookTitle: 'Bíblia Colorida',
    faqAgeQuestion: 'Para qual idade é?',
    faqChurchAnswer:
      'Sim. São histórias que as duas tradições contam do mesmo jeito, como a criação, a arca de Noé, o nascimento de Jesus e as parábolas. Os versículos são curtos, com a referência, para você procurar na sua Bíblia.',
    faqChurchQuestion: 'Serve para católicos e evangélicos?',
    faqFormatAnswer:
      'Por e-mail, em PDF, depois que o pagamento é confirmado. Costuma chegar em instantes, e vale olhar também o spam. Guarde a mensagem para baixar de novo quando quiser.',
    faqFormatQuestion: 'Como recebo o livro?',
    faqGameAnswer:
      'Não. O jogo abre no navegador do celular, do tablet ou do computador, pelo link e pelo QR code que vêm no livro. Escolha uma história e pinte por número ou do seu jeito. O progresso fica salvo no dispositivo.',
    faqGameQuestion: 'O jogo precisa de aplicativo?',
    faqGuaranteeQuestion: 'Como funciona a garantia?',
    faqPrintQuestion: 'Como imprimo as páginas?',
    faqText: 'A Lili responde às perguntas mais comuns.',
    faqTitle: 'Do pedido à pintura',
    finalEyebrow: 'Receba por e-mail e pinte ainda hoje',
    finalFlowDownload: 'Baixe o PDF',
    finalFlowGet: 'Garanta',
    finalFlowLabel: 'Do pedido à história',
    finalFlowPaint: 'Pinte',
    finalText:
      'Uma história por noite, uma página por vez. A criança pinta, você pergunta, e a Bíblia vira assunto de família.',
    finalTitle: 'A história de hoje cabe numa folha A4',
    footerCookiesLink: 'Cookies',
    footerGameLink: 'Jogo',
    footerHomeLink: 'Início',
    footerNavigationLabel: 'Links do rodapé',
    footerQuestionsLink: 'Dúvidas',
    footerText: 'Livro bíblico de colorir 100% digital. Receba por e-mail, imprima e pinte.',
    forWhomEyebrow: 'Para a família',
    forWhomTitle: 'Uma história, um lápis e uma conversa',
    freeSampleButton: 'Baixar a página grátis',
    freeSampleDescription:
      'Baixe a página da arca de Noé, imprima em A4 e veja como fica na sua impressora.',
    freeSampleLabel: 'Uma página para testar',
    freeSampleTitle: 'Teste na sua impressora',
    gameBackLabel: 'Voltar para as histórias',
    gameBackText: 'Histórias',
    gameBadgeContinue: 'Continuar',
    gameBadgeDone: 'Pintado',
    gameCoachDone: 'Desenho completo!',
    gameCoachFreeClick: 'Clique nas partes que quiser pintar',
    gameCoachFreeTouch: 'Toque nas partes que quiser pintar',
    gameCoachNumberClick: 'Clique nas partes listradas com o',
    gameCoachNumberTouch: 'Toque nas partes listradas com o',
    gameCoachPeek: 'Assim fica o desenho pronto',
    gameComplete: 'Completar (teste)',
    gameDescription: 'As histórias da Bíblia Colorida para pintar por número na tela.',
    gameDoneNext: 'Outra história',
    gameDoneTitle: 'Parabéns!',
    gameDoneView: 'Ver o desenho',
    gameEraserLabel: 'Borracha',
    gameFilterAll: 'Todas',
    gameFilterDetailed: 'Detalhadas',
    gameFilterSimple: 'Simples',
    gameFiltersLabel: 'Filtrar histórias',
    gameFullscreenEnter: 'Tela cheia',
    gameFullscreenExit: 'Sair da tela cheia',
    gameIntro:
      'Escolha uma história e pinte por número, com a cor de cada área, ou do seu jeito, no modo livre. O progresso fica salvo neste dispositivo.',
    gameListLoading: 'Carregando as histórias...',
    gameLoading: 'Carregando o desenho...',
    gameModeFree: 'Livre',
    gameModeFreeHint: 'Pinte com as cores que quiser',
    gameModeNumber: 'Por número',
    gameModeNumberHint: 'Cada parte tem um número e a sua cor',
    gameModesLabel: 'Modo de pintura',
    gameMoreDetailed: 'Ver as histórias detalhadas',
    gameMoreSimple: 'Ver as histórias simples',
    gamePageTitle: 'Bíblia Colorida: pinte na tela',
    gamePeek: 'Espiar',
    gamePeekBack: 'Voltar a pintar',
    gamePreviewFreeText: 'Com as cores que quiser.',
    gamePreviewFreeTitle: 'Ou pinte livre',
    gamePreviewPaperText: 'Todas numeradas, em PDF.',
    gamePreviewPaperTitle: 'No papel também',
    gamePreviewTapText: 'A cor do número aparece.',
    gamePreviewTapTitle: 'Toque na área',
    gamePreviewTitle: 'Pinte por número na tela',
    gamePreviewVideoCaption:
      'Sem som. A ovelha perdida vai sendo pintada por número na tela, uma parte de cada vez.',
    gamePreviewVideoLabel: 'Vídeo da ovelha perdida sendo pintada por número na tela',
    gamePreviewZoomText: 'Para pintar as partes pequenas.',
    gamePreviewZoomTitle: 'Chegue mais perto',
    gameProgressLabel: 'Progresso',
    gameRestart: 'Recomeçar',
    gameRestartCancel: 'Cancelar',
    gameRestartConfirm: 'Confirmar',
    gameRestartText: 'Tem certeza que deseja apagar as cores deste desenho?',
    gameRestartTitle: 'Recomeçar o desenho',
    gameStageLabel: 'Desenho para pintar',
    gameTitle: 'Pinte na tela',
    gameToastColorDone: 'Cor completa!',
    gameToastLoadError: 'Não foi possível abrir o desenho',
    gameToastModes: 'Cada modo guarda a sua pintura',
    gameZoomFit: 'Restaurar zoom',
    gameZoomFitHint: 'Disponível depois de aumentar o zoom',
    gameZoomIn: 'Aumentar zoom',
    gameZoomOut: 'Diminuir zoom',
    giftLinkLabel: 'Quero dar de presente',
    heroBookImageLabel:
      'Capa do livro Bíblia Colorida, com a ovelhinha Lili e páginas das histórias',
    heroGameImageLabel: 'Celular com o jogo de pintar, com a ovelha perdida toda pintada',
    heroGameLabel: 'Jogo de pintar no celular',
    heroLead:
      'Histórias bíblicas para a criança pintar enquanto vocês conversam. O PDF chega por e-mail.',
    heroSeeDrawings: 'Ver uma página',
    heroTitleAccent: 'mais Bíblia em família.',
    heroTitleLead: 'Menos tela,',
    includedBonusTag: 'Bônus',
    includedCertificate: 'Certificado de pequeno artista',
    includedCertificatePurpose: 'Para entregar quando a criança terminar o livro.',
    includedColorIdeas: 'Ideias de cores para cada história',
    includedColorIdeasPurpose: 'As páginas já pintadas, para quando faltar ideia.',
    includedGame: 'Pinte por número no papel e no jogo',
    includedGamePurpose: 'E ainda tem a pintura livre, no celular, sem app.',
    includedTalk: 'Para conversar pintando',
    includedTalkPurpose: 'Um versículo e uma pergunta aberta em cada página.',
    includedTitle: 'O que vem no livro',
    llmsHomeLink: 'Loja do livro',
    llmsPagesTitle: 'Páginas',
    menuButtonLabel: 'Menu',
    mobileBarLabel: 'Garantir o livro',
    navigationBonus: 'Bônus',
    navigationBook: 'O livro',
    navigationDrawings: 'Páginas',
    navigationLabel: 'Seções',
    navigationQuestions: 'Dúvidas',
    pageTitle: 'Bíblia Colorida: livro bíblico de colorir em PDF',
    paymentMethods: 'Pix ou cartão de crédito',
    paymentNote: 'Acesso por e-mail em instantes, após o pagamento.',
    previewColorTab: 'Colorido',
    previewLineTab: 'Preto e branco',
    previewModeLabel: 'Modo de prévia',
    previewsTitle: 'Veja uma página de verdade',
    priceLabel: 'Preço',
    privacyBackLabel: 'Voltar para o livro',
    privacyDescription:
      'Como a Bíblia Colorida trata seus dados: medição de visitas sem cookies, gravação da navegação só com o seu aceite, pixel de anúncios até você recusar, pagamento e entrega por uma plataforma parceira e contato por e-mail.',
    privacyDeviceText:
      'O navegador guarda o tema que você escolheu, claro ou escuro, e o progresso do jogo. Essas informações não saem do seu dispositivo. Até você fechar a aba, ele guarda também o nome da campanha que trouxe você, e esse nome vai para a plataforma de pagamento quando você clica em comprar.',
    privacyDeviceTitle: 'O que fica no seu dispositivo',
    privacyIntro:
      'Esta página explica quais dados o site da Bíblia Colorida usa e por quê. O site não tem cadastro nem formulário.',
    privacyLink: 'Política de privacidade',
    privacyLinksText:
      'Os botões de compra informam à plataforma de pagamento e entrega que a pessoa veio do site e de qual anúncio ou campanha, quando o link de divulgação tem essa informação. Isso serve só para sabermos quais divulgações funcionam.',
    privacyLinksTitle: 'Origem das vendas',
    privacyMetaText:
      'O pixel de anúncios carrega quando você abre a loja. Se você clicar em Recusar, ele é interrompido na hora e não carrega nas próximas visitas. Quando carrega, registra que a pessoa abriu a loja, se viu as páginas e a oferta, se ampliou uma página e quando clicou num botão de compra. A compra é avisada pela plataforma de pagamento quando o pagamento é aprovado. Serve para medir anúncios e achar pessoas parecidas com quem compra. A loja não envia e-mail nem telefone para o serviço de anúncios.',
    privacyMetaTitle: 'Anúncios com pixel de terceiros',
    privacyPageTitle: 'Política de privacidade | Bíblia Colorida',
    privacyPurchaseText:
      'A plataforma de pagamento e entrega fica com o nome, o e-mail, o CPF ou CNPJ, o telefone e os dados de pagamento. Ela usa esses dados para cobrar, emitir o pedido e enviar o PDF e o jogo. Para recusar, não compre.',
    privacyPurchaseTitle: 'Pagamento e entrega',
    privacyRightsLead:
      'Pela Lei Geral de Proteção de Dados, artigo 18, você pode pedir confirmação, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre o compartilhamento, revogação do consentimento e oposição. Escreva para',
    privacyRightsTitle: 'Seus direitos',
    privacySessionText:
      'Registra as páginas, os cliques, a rolagem e o tamanho da tela, para entendermos onde a pessoa se confunde. Isso vale só na loja, não na página do jogo. Para recusar, clique em Recusar no aviso de cookies.',
    privacySessionTitle: 'Análise e gravação de navegação',
    privacyTitle: 'Política de privacidade',
    privacyVisitsText:
      'Mostra quantas pessoas visitam a loja e quais páginas abrem. Os números vêm somados, sem identificar ninguém e sem cookie. Para recusar, não é preciso fazer nada.',
    privacyVisitsTitle: 'Medição de visitas',
    samplesMoreDetail: 'Páginas limpas em A4, para imprimir quantas vezes quiser.',
    samplesMoreText: 'histórias esperando no livro completo',
    shareCopied: 'Link copiado!',
    shareCopyLabel: 'Copiar link',
    shareImageAlt: 'Capa do livro Bíblia Colorida ao lado do jogo de pintar no celular',
    shareLabel: 'Compartilhe com quem vai gostar',
    shareTitle: 'Bíblia Colorida, livro bíblico de colorir digital',
    shareWhatsAppLabel: 'Compartilhar no WhatsApp',
    shareWhatsAppTooltip: 'WhatsApp',
    skipLink: 'Pular para o conteúdo',
    slideCover: 'Capa',
    storyPageImageLabel:
      'Página colorida da ovelha perdida, com o versículo e a pergunta da Lili para conversar',
    themeDarkLabel: 'Usar tema escuro',
    themeDarkTitle: 'Tema escuro',
    themeLightLabel: 'Usar tema claro',
    themeLightTitle: 'Tema claro',
    videoCaptionLabel: 'Português',
    videoPause: 'Pausar vídeo',
    videoPlay: 'Reproduzir vídeo',
    zoomCloseLabel: 'Fechar',
    zoomHint: 'Ampliar',
    zoomNote: 'Esta é uma amostra. No livro, a página vem limpa.',
  },
} as const;

export const storyCopy = {
  text: {
    abrahamStarsQuestion: 'Quantas estrelas você acha que existem no céu?',
    abrahamStarsTitle: 'Abraão contando as estrelas',
    abrahamStarsVerse: 'Olhe para o céu e conte as estrelas, se puder.',
    ascensionQuestion: 'O que você acha que os amigos de Jesus sentiram olhando para o céu?',
    ascensionTitle: 'A ascensão de Jesus',
    ascensionVerse: 'Jesus subiu ao céu, e uma nuvem o escondeu dos amigos.',
    babyMosesQuestion: 'Quem cuida de você quando você precisa?',
    babyMosesTitle: 'O bebê Moisés no rio Nilo',
    babyMosesVerse: 'Ela o chamou de Moisés, porque o tirou das águas.',
    blindBartimaeusQuestion: 'O que você mais gosta de ver todos os dias?',
    blindBartimaeusTitle: 'Jesus curando o cego Bartimeu',
    blindBartimaeusVerse: 'Vá, a sua fé curou você. E logo ele passou a ver.',
    bookActs: 'Atos',
    bookDaniel: 'Daniel',
    bookDeuteronomy: 'Deuteronômio',
    bookEsther: 'Ester',
    bookExodus: 'Êxodo',
    bookGenesis: 'Gênesis',
    bookJohn: 'João',
    bookJonah: 'Jonas',
    bookJoshua: 'Josué',
    bookKings: 'Reis',
    bookLuke: 'Lucas',
    bookMark: 'Marcos',
    bookMatthew: 'Mateus',
    bookRevelation: 'Apocalipse',
    bookRuth: 'Rute',
    bookSamuel: 'Samuel',
    boyJesusTempleQuestion: 'O que você aprendeu de novo esta semana?',
    boyJesusTempleTitle: 'Jesus menino no templo',
    boyJesusTempleVerse: 'Jesus crescia em sabedoria, em tamanho e em graça.',
    burningBushQuestion: 'Qual é um lugar especial para você conversar com Deus?',
    burningBushTitle: 'Moisés e a sarça ardente',
    burningBushVerse: 'Tire as sandálias, pois este lugar é santo.',
    calmingStormQuestion: 'O que ajuda você a se acalmar quando está com medo?',
    calmingStormTitle: 'Jesus acalmando a tempestade',
    calmingStormVerse: 'Silêncio! Fique quieto! E o vento parou.',
    creationQuestion: 'O que você mais gosta no mundo que Deus criou?',
    creationTitle: 'A criação do mundo',
    creationVerse: 'No princípio, Deus criou os céus e a terra.',
    danielLionsQuestion: 'Quando você sente medo, o que ajuda você a ficar em paz?',
    danielLionsTitle: 'Daniel na cova dos leões',
    danielLionsVerse: 'O meu Deus enviou o seu anjo e fechou a boca dos leões.',
    davidGoliathQuestion: 'O que parece grande demais para você? Quem pode ajudar?',
    davidGoliathTitle: 'Davi e Golias',
    davidGoliathVerse: 'Eu vou até você em nome do Senhor.',
    elijahRavensQuestion: 'Como Deus cuida da nossa família todos os dias?',
    elijahRavensTitle: 'Elias alimentado pelos corvos',
    elijahRavensVerse: 'Os corvos traziam pão e carne para ele.',
    elishaWidowQuestion: 'Como Deus já cuidou da sua família de um jeito surpreendente?',
    elishaWidowTitle: 'Eliseu e o azeite da viúva',
    elishaWidowVerse: 'O azeite não parou de correr até encher todas as jarras.',
    emptyTombQuestion: 'Como você acha que as mulheres se sentiram com essa notícia?',
    emptyTombTitle: 'O túmulo vazio e o anjo',
    emptyTombVerse: 'Ele não está aqui. Ele ressuscitou!',
    fishersOfPeopleQuestion: 'Quem você gostaria de convidar para estar com você?',
    fishersOfPeopleTitle: 'Jesus chamando os pescadores',
    fishersOfPeopleVerse: 'Venham comigo, e eu farei de vocês pescadores de gente.',
    gardenOfEdenQuestion: 'Se você tivesse um jardim, o que plantaria nele?',
    gardenOfEdenTitle: 'Adão e Eva no Jardim do Éden',
    gardenOfEdenVerse: 'Deus viu tudo o que tinha feito, e era muito bom.',
    gethsemaneQuestion: 'Sobre o que você gosta de conversar com Deus antes de dormir?',
    gethsemaneTitle: 'Jesus orando no Getsêmani',
    gethsemaneVerse: 'Pai, que seja feita a tua vontade.',
    goodSamaritanQuestion: 'Como podemos cuidar de quem está machucado ou triste?',
    goodSamaritanTitle: 'O Bom Samaritano',
    goodSamaritanVerse: 'Vá e faça o mesmo.',
    jerichoWallsQuestion: 'Quando você precisou ter coragem?',
    jerichoWallsTitle: 'Josué e as muralhas de Jericó',
    jerichoWallsVerse: 'Seja forte e corajoso, pois o Senhor está com você.',
    jesusBaptismQuestion: 'Como você se sente quando alguém diz que ama você?',
    jesusBaptismTitle: 'O batismo de Jesus',
    jesusBaptismVerse: 'Este é o meu Filho amado, de quem eu me agrado.',
    jesusBirthQuestion: 'Quem estava perto de Jesus quando ele nasceu?',
    jesusBirthTitle: 'Jesus nasce na manjedoura',
    jesusBirthVerse: 'Maria deu à luz o seu filho e o deitou numa manjedoura.',
    jesusChildrenQuestion: 'O que você gostaria de contar para Jesus?',
    jesusChildrenTitle: 'Jesus e as crianças',
    jesusChildrenVerse: 'Deixem as crianças virem a mim.',
    jesusOnTheBeachQuestion: 'Qual refeição você mais gosta de fazer com a família?',
    jesusOnTheBeachTitle: 'Jesus na praia',
    jesusOnTheBeachVerse: 'Jesus chamou os amigos para comer peixe e pão na praia.',
    jonahFishQuestion: 'Sobre o que você gostaria de conversar com Deus hoje?',
    jonahFishTitle: 'Jonas e o grande peixe',
    jonahFishVerse: 'Jonas orou ao Senhor, e Deus o ouviu.',
    josephHugsHisBrothersQuestion: 'Como fazemos as pazes depois de uma briga?',
    josephHugsHisBrothersTitle: 'José abraçando os irmãos',
    josephHugsHisBrothersVerse: 'José abraçou todos os seus irmãos e chorou de alegria.',
    josephsCoatQuestion: 'Quais cores você usaria na túnica de José?',
    josephsCoatTitle: 'José e a túnica colorida',
    josephsCoatVerse: 'Jacó fez para José uma túnica de muitas cores.',
    lastSupperQuestion: 'Por quem você quer agradecer na hora da refeição?',
    lastSupperTitle: 'A Última Ceia',
    lastSupperVerse: 'Jesus pegou o pão, deu graças e repartiu com os amigos.',
    lawTabletsQuestion: 'Como podemos mostrar amor a Deus e às pessoas?',
    lawTabletsTitle: 'Os Dez Mandamentos',
    lawTabletsVerse: 'Ame o Senhor, seu Deus, de todo o coração.',
    loavesAndFishQuestion: 'O que você pode repartir com alguém?',
    loavesAndFishTitle: 'A multiplicação dos pães',
    loavesAndFishVerse: 'Aqui está um menino com cinco pães e dois peixes.',
    lostSheepQuestion: 'Você já perdeu alguma coisa? Como se sentiu ao encontrar?',
    lostSheepTitle: 'O Bom Pastor e a ovelha',
    lostSheepVerse: 'Alegrem-se comigo, porque encontrei a minha ovelha perdida.',
    mannaQuestion: 'Pelo que você quer agradecer a Deus na hora de comer?',
    mannaTitle: 'O maná no deserto',
    mannaVerse: 'Este é o pão que o Senhor deu a vocês para comer.',
    maryAndMarthaQuestion: 'Como você mostra que está ouvindo alguém de verdade?',
    maryAndMarthaTitle: 'Maria e Marta recebendo Jesus',
    maryAndMarthaVerse: 'Maria sentou-se aos pés de Jesus para ouvir o que ele dizia.',
    newCreationQuestion: 'Como você imagina um mundo novinho, sem nenhuma tristeza?',
    newCreationTitle: 'A nova criação',
    newCreationVerse: 'Vi um novo céu e uma nova terra.',
    newTestament: 'Novo Testamento',
    noahBuildsTheArkQuestion: 'O que você gosta de construir com as mãos?',
    noahBuildsTheArkTitle: 'Noé construindo a arca',
    noahBuildsTheArkVerse: 'Faça uma arca de madeira.',
    noahsArkQuestion: 'Qual animal você levaria com você na arca? Por quê?',
    noahsArkTitle: 'Os animais entrando na arca',
    noahsArkVerse: 'Os animais entraram na arca com Noé, de dois em dois.',
    oldTestament: 'Antigo Testamento',
    palmSundayQuestion: 'Como você recebe alguém especial que chega à sua casa?',
    palmSundayTitle: 'Jesus entra em Jerusalém',
    palmSundayVerse: 'Hosana! Bendito o que vem em nome do Senhor!',
    pentecostQuestion: 'Como podemos mostrar o amor de Deus para os outros?',
    pentecostTitle: 'O Pentecostes',
    pentecostVerse: 'Todos ficaram cheios do Espírito Santo.',
    queenEstherQuestion: 'O que você pode fazer de bom pelas pessoas à sua volta?',
    queenEstherTitle: 'A rainha Ester no palácio',
    queenEstherVerse: 'Quem sabe você chegou aqui para um momento como este?',
    rainbowPromiseQuestion: 'O que é uma promessa? Você já cumpriu uma?',
    rainbowPromiseTitle: 'O arco-íris da promessa',
    rainbowPromiseVerse: 'Ponho o meu arco nas nuvens como sinal da minha promessa.',
    redSeaQuestion: 'Como você acha que o povo se sentiu ao atravessar o mar?',
    redSeaTitle: 'A travessia do Mar Vermelho',
    redSeaVerse: 'O povo passou pelo meio do mar, em terra seca.',
    returningSonQuestion: 'De quem é o abraço que você mais gosta?',
    returningSonTitle: 'A volta do filho pródigo',
    returningSonVerse: 'O pai correu, abraçou o filho e o beijou.',
    ruthNaomiQuestion: 'Quem é um amigo que está sempre com você?',
    ruthNaomiTitle: 'Rute e Noemi colhendo trigo',
    ruthNaomiVerse: 'Aonde você for, eu irei.',
    samuelListensQuestion: 'Como podemos ouvir melhor quem fala com a gente?',
    samuelListensTitle: 'Samuel ouve a voz de Deus',
    samuelListensVerse: 'Fala, Senhor, pois o teu servo está ouvindo.',
    shepherdDavidQuestion: 'O que existe de bonito no seu coração?',
    shepherdDavidTitle: 'Davi pastor com suas ovelhas',
    shepherdDavidVerse: 'O Senhor olha para o coração.',
    shepherdsAngelsQuestion: 'Qual boa notícia você gostaria de contar para alguém?',
    shepherdsAngelsTitle: 'O anjo anunciando aos pastores',
    shepherdsAngelsVerse: 'Trago uma boa notícia de grande alegria para todo o povo.',
    solomonTempleQuestion: 'Qual é o lugar onde a sua família gosta de orar junto?',
    solomonTempleTitle: 'Salomão e o templo',
    solomonTempleVerse: 'Salomão construiu uma casa para Deus e a terminou.',
    walkingOnWaterQuestion: 'Em quem você confia quando sente medo?',
    walkingOnWaterTitle: 'Jesus andando sobre as águas',
    walkingOnWaterVerse: 'Coragem! Sou eu. Não tenham medo.',
    wiseMenQuestion: 'Que presente você daria para o menino Jesus?',
    wiseMenTitle: 'Os reis magos e a estrela',
    wiseMenVerse: 'Quando viram a estrela, ficaram muito felizes.',
    zacchaeusQuestion: 'Quem você gostaria de receber na sua casa?',
    zacchaeusTitle: 'Zaqueu na árvore',
    zacchaeusVerse: 'Zaqueu, desça depressa! Hoje vou ficar na sua casa.',
  },
} as const;

export const bookCopy = {
  text: {
    bookAnswersIntro:
      'Assim fica o desenho quando cada área é pintada com a cor do seu número. Use para conferir ou para tirar uma dúvida.',
    bookAnswersTitle: 'Como fica cada desenho',
    bookCertificateDate: 'Data',
    bookCertificateDedication: 'Este certificado vai para',
    bookCertificateReasonFirstLine: 'que pintou as histórias da Bíblia Colorida',
    bookCertificateReasonSecondLine: 'com muita cor e alegria.',
    bookCertificateSignature: 'Assinatura',
    bookCertificateTitleFirstLine: 'Certificado de',
    bookCertificateTitleSecondLine: 'Pequeno Artista',
    bookClosingInviteLead: 'Gostou do livro?',
    bookClosingInviteText: 'Mostre para quem também vai amar pintar:',
    bookClosingText:
      'Obrigado por levar a Bíblia Colorida para a sua casa. Quando terminar, imprima de novo, escolha outras cores e conte as histórias outra vez.',
    bookClosingTitle: 'Até a próxima história!',
    bookCoverBonus: 'Com versículos, perguntas para conversar, certificado e ideias de cores',
    bookCoverTitleFirstLine: 'Bíblia',
    bookCoverTitleSecondLine: 'Colorida',
    bookGameIntro:
      'As mesmas histórias, agora com números. Cada número tem uma cor na paleta: é só seguir e ver o desenho aparecer.',
    bookGameNote:
      'Também dá para pintar livre, com as cores que quiser, e aproximar para as partes pequenas.',
    bookGamePaperText:
      'Baixe o PDF com todas as histórias numeradas e a paleta de cores. Imprima em A4, como o livro.',
    bookGamePaperTitle: 'No papel',
    bookGameStepChoose: 'Escolha uma história.',
    bookGameStepColor: 'Toque numa cor da paleta.',
    bookGameStepPaint: 'Toque nas áreas com o mesmo número.',
    bookGameTabletText:
      'Aponte a câmera para o código ou toque aqui. O jogo abre direto no navegador, sem aplicativo. Escolha uma história e toque nas áreas para pintar.',
    bookGameTabletTitle: 'No celular ou no tablet',
    bookGameTitle: 'Bônus: pinte por número',
    bookHowToBonusCertificate: 'Certificado de pequeno artista, para entregar quando terminar.',
    bookHowToBonusIdeas: 'Ideias de cores: todas as histórias já pintadas, para inspirar.',
    bookHowToBonusNumbers:
      'Pinte por número no papel, no celular ou no tablet: veja a próxima página.',
    bookHowToBonusTitle: 'Bônus',
    bookHowToLevelTitle: 'Escolha pelo nível',
    bookHowToPrintFit: 'Na janela de impressão, escolha "Ajustar à página".',
    bookHowToPrintRepeat: 'Imprima só as páginas escolhidas, quantas vezes quiser.',
    bookHowToPrintSheet: 'Use folha A4, na vertical.',
    bookHowToPrintTitle: 'Para imprimir',
    bookHowToTalkText:
      'No pé de cada página, a Lili traz uma pergunta aberta. Leia o versículo, faça a pergunta e deixe a criança responder enquanto pinta.',
    bookHowToTalkTitle: 'Para conversar pintando',
    bookHowToTitle: 'Como usar o seu livro',
    bookIdeasIntro:
      'As histórias já pintadas, só para inspirar. Cada um pode escolher as cores que quiser.',
    bookIdeasTitle: 'Ideias de cores',
    bookIndexContinuedTitle: 'As histórias (continuação)',
    bookIndexTitle: 'As histórias',
    bookLevelDetailed: 'Detalhada',
    bookLevelSimple: 'Simples',
    bookLiliText:
      'Oi, eu sou a Lili, uma ovelhinha curiosa. Vou passear com você por todas as histórias. Procure por mim em cada página!',
    bookLiliTitle: 'Conheça a Lili',
    bookName: 'Bíblia Colorida',
    bookOwnerAge: 'Idade:',
    bookOwnerBanner: 'Este livro pertence a',
    bookTalkLabel: 'Para conversar pintando:',
    classKitAttendanceTitle: 'Quem veio hoje?',
    classKitCardsIntro:
      'Recorte os cartões e entregue um por aluno no fim da aula. Atrás, a criança pode desenhar a história.',
    classKitCardsTitle: 'Cartões do versículo',
    classKitCoverLead:
      'Licença para a sala de aula, a escola dominical e a catequese, com atividades extras',
    classKitCoverTitleFirstLine: 'Kit Turma',
    classKitCoverTitleSecondLine: 'EBD & Catequese',
    classKitGuideClosing:
      'Encerre com uma oração simples ou um momento de gratidão, do jeito da sua comunidade.',
    classKitGuideColor:
      'Entregue a página impressa e os lápis. Enquanto pintam, faça a pergunta da Lili.',
    classKitGuideIntro: 'Uma aula curta para cada história, do jeito que preferir:',
    classKitGuideRead: 'Leia a história na sua Bíblia e o versículo da página em voz alta.',
    classKitGuideShare:
      'Peça que cada criança mostre o desenho e diga uma palavra sobre a história.',
    classKitGuideTitle: 'Como usar com a turma',
    classKitGuideVerse: 'Entregue o cartão do versículo para levar para casa.',
    classKitLicenseLimit:
      'Não é permitido vender, compartilhar o PDF ou publicar as páginas na internet. Cada professor ou catequista com turma própria precisa do seu kit.',
    classKitLicenseText:
      'Com este kit, a pessoa que comprou pode imprimir as páginas do livro Bíblia Colorida e deste kit para usar com as próprias turmas: sala de aula, escola dominical, catequese, ministério infantil ou grupo de crianças da igreja. Imprima quantas cópias precisar para os alunos.',
    classKitLicenseTitle: 'Licença de uso para turmas',
    classKitName: 'Kit Turma EBD & Catequese',
    classKitStudentName: 'Nome',
    freeSampleInviteLead: 'Gostou da arca de Noé?',
    freeSampleInviteText: 'Conheça todas as histórias:',
    numberedBookExample:
      'No fim, o desenho fica como este. As últimas páginas mostram todos os desenhos pintados, para conferir. Se a impressora for preto e branco, use o nome da cor que aparece embaixo de cada número.',
    numberedBookHelp: 'Imprima em folha A4, na vertical, com a opção "Ajustar à página".',
    numberedBookHowToTitle: 'Como pintar por número',
    numberedBookStepFree:
      'Áreas sem número são livres: pinte com a cor que quiser ou deixe em branco.',
    numberedBookStepLegend: 'No pé da página, cada número mostra uma cor e o nome dela.',
    numberedBookStepNumbers: 'Cada área do desenho tem um número.',
    numberedBookTitle: 'Bíblia Colorida: pinte por número',
    numberedBookTitleFirstLine: 'Pinte por',
    numberedBookTitleSecondLine: 'número',
    sampleWatermark: 'AMOSTRA',
  },
} as const;

export function ageNote(minimumAge: number, maximumAge: number): string {
  return `Para crianças de ${ageRange(minimumAge, maximumAge)}`;
}

export function bookClosingHelp(email: string): string {
  return `Dúvidas ou problemas com o arquivo: ${email}`;
}

export function bookGameHelp(email: string): string {
  return `Estes links são para quem tem o livro. Guarde este PDF para voltar ao jogo quando quiser. Ajuda: ${email}`;
}

export function bookHelp(email: string): string {
  return `Precisa de ajuda? Escreva para ${email}`;
}

export function bookHowToIntro(storyCount: number): string {
  return `${countForm(storyCount, 'É', 'São')} ${countedText(storyCount, 'história', 'histórias')} da Bíblia para a criança pintar do jeito que quiser. Escolha uma, imprima e pinte. Pode imprimir de novo sempre que quiser.`;
}

export function bookHowToLevelDetailed(minimumAge: number, maximumAge: number): string {
  return `Detalhadas: cenas com mais partes, para ${ageRange(minimumAge, maximumAge)}.`;
}

export function bookHowToLevelSimple(minimumAge: number, maximumAge: number): string {
  return `Simples: formas grandes, boas para ${ageRange(minimumAge, maximumAge)}.`;
}

export function bookHowToPrintPaper(paperWeightInGrams: number): string {
  return `Sulfite comum serve para lápis de cor e giz de cera. Para canetinha ou guache, use papel de ${groupedNumber(paperWeightInGrams)} g ou mais.`;
}

export function bumpPrice(price: string): string {
  return `+${price}`;
}

export function classKitCardsCount(cardCount: number): string {
  return `${countedText(cardCount, 'cartão', 'cartões')} com o versículo de cada história.`;
}

export function classKitContents(storyCount: number): string {
  return `Licença para imprimir ${countedText(storyCount, 'história', 'histórias')} para toda a turma, um roteiro de aula, cartões do versículo, uma folha de chamada e o certificado.`;
}

export function coverLead(storyCount: number): string {
  return `${countedText(storyCount, 'história', 'histórias')} da Bíblia para colorir, com a ovelhinha Lili`;
}

export function faqAgeAnswer(minimumAge: number, maximumAge: number): string {
  return `De ${ageRange(minimumAge, maximumAge)}. As histórias simples, com uma estrela, têm formas grandes, para as crianças menores. As detalhadas, com duas estrelas, trazem cenas com mais partes para as maiores.`;
}

export function faqGuaranteeAnswer(dayCount: number): string {
  return `Você tem ${countedText(dayCount, 'dia', 'dias')} para pedir o dinheiro de volta, sem precisar explicar. Nesse caso, ou se precisar de ajuda, escreva para`;
}

export function faqPrintAnswer(paperWeightInGrams: number): string {
  return `Em qualquer impressora, em folha A4. Imprima quantas vezes quiser e só as páginas escolhidas. Baixe a página grátis da arca de Noé para testar antes. ${bookHowToPrintPaper(paperWeightInGrams)}`;
}

export function footerSignature(year: number): string {
  return `© ${String(year)} Bíblia Colorida`;
}

export function gameColorCount(colorCount: number): string {
  return countedText(colorCount, 'cor', 'cores');
}

export function gameColorNameLabel(colorNumber: number, name: string): string {
  return `Cor ${String(colorNumber)}: ${name}`;
}

export function gameDoneSummary(minuteCount: number): string {
  return `Sua obra de arte ficou pronta em ${countedText(minuteCount, 'minuto', 'minutos')}.`;
}

export function gamePreviewText(minimumAge: number): string {
  return `Um jogo para pintar no celular ou no tablet, com as mesmas histórias do livro e sem aplicativo. ${minimumAgeNote(minimumAge)}.`;
}

export function gameProgressText(percent: number): string {
  return `${String(percent)}% pintado`;
}

export function gameToastWrongColor(colorNumber: number): string {
  return `Aqui é a cor ${String(colorNumber)}`;
}

export function guaranteeNote(dayCount: number): string {
  return `Garantia de ${countedText(dayCount, 'dia', 'dias')} com devolução do seu dinheiro.`;
}

export function heroBookLabel(storyCount: number): string {
  return `Livro digital com ${countedText(storyCount, 'história', 'histórias')}`;
}

export function includedPages(storyCount: number): string {
  return `${countedText(storyCount, 'história', 'histórias')} da Bíblia, ${countForm(storyCount, 'simples ou detalhada', 'simples e detalhadas')}`;
}

export function includedTestaments(oldCount: number, newCount: number): string {
  return `${groupedNumber(oldCount)} do Antigo Testamento e ${groupedNumber(newCount)} do Novo Testamento.`;
}

export function metaDescription(minimumAge: number, maximumAge: number): string {
  return `Bíblia Colorida: livro bíblico de colorir em PDF para crianças de ${ageRange(minimumAge, maximumAge)}, com histórias do Antigo e do Novo Testamento, versículos, perguntas para os pais e um jogo de pintar no celular.`;
}

export function minimumAgeNote(minimumAge: number): string {
  return `Ideal a partir de ${countedText(minimumAge, 'ano', 'anos')}`;
}

export function numberedBookLead(storyCount: number): string {
  return `${countForm(storyCount, 'A mesma', 'As mesmas')} ${countedText(storyCount, 'história', 'histórias')}, com um número em cada área e a cor certa no pé da página`;
}

export function numberedBookStepOrder(firstNumber: number): string {
  return `Pinte todas as áreas do número ${groupedNumber(firstNumber)} com a cor ${groupedNumber(firstNumber)}, depois as do ${groupedNumber(firstNumber + 1)}, e assim por diante.`;
}

export function paymentSummary(guaranteeDayCount: number): string {
  return `Pix ou cartão · Garantia de ${countedText(guaranteeDayCount, 'dia', 'dias')} · Acesso por e-mail em instantes`;
}

export function pricePerPage(price: string): string {
  return `(${price} por história)`;
}

export function previewsText(minimumAge: number, maximumAge: number): string {
  return `Cada história ocupa uma folha A4, com traço grosso e formas fechadas para crianças de ${ageRange(minimumAge, maximumAge)}. Troque entre o preto e branco e o colorido para ver uma ideia de como pode ficar.`;
}

export function privacyUpdated(date: Date): string {
  return `Atualizada em ${longDates.format(date)}.`;
}

export function sampleNote(sampleCount: number, storyCount: number): string {
  return `Você está vendo ${groupedNumber(sampleCount)} ${countForm(storyCount, 'da', 'das')} ${countedText(storyCount, 'história', 'histórias')}, em tamanho reduzido. Abra uma página para ampliar. As cores do modo colorido são só uma ideia.`;
}

export function quotedVerse(verse: string): string {
  return `"${verse}"`;
}

export function samplesMoreCount(sampleCount: number): string {
  return `+${groupedNumber(sampleCount)}`;
}

export function shareMessage(url: string): string {
  return `Achei este livro bíblico de colorir para as crianças: ${url}`;
}

export function storyNumber(testament: string, number: number): string {
  return `${testament} · ${groupedNumber(number)}`;
}

export function verseReference(reference: VerseReferenceParts): string {
  const book =
    reference.bookOrdinal == null
      ? reference.bookName
      : `${groupedNumber(reference.bookOrdinal)} ${reference.bookName}`;
  const verse = reference.verseNumber == null ? '' : `:${groupedNumber(reference.verseNumber)}`;
  return `${book} ${groupedNumber(reference.chapterNumber)}${verse}`;
}

export function viewSlide(label: string): string {
  return `Ver ${label}`;
}

export function zoomPageLabel(title: string): string {
  return `Ampliar ${title}`;
}

function ageRange(minimumAge: number, maximumAge: number): string {
  return `${groupedNumber(minimumAge)} a ${countedText(maximumAge, 'ano', 'anos')}`;
}

export type VerseReferenceParts = {
  bookName: string;
  bookOrdinal: number | null;
  chapterNumber: number;
  verseNumber: number | null;
};
