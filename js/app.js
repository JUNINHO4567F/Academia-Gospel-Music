const videos = [
  {
    instrument: 'Violão',
    title: 'Esse é o MELHOR suporte de violão que já usei?',
    description: 'Vídeo do canal Gabriel Rodrigues Violão sobre suporte e técnica.',
    url: 'https://www.youtube.com/watch?v=lMUwbXrIY1M',
  },
  {
    instrument: 'Violão',
    title: 'Obrigado Jonas. | O vídeo mais difícil que já gravei',
    description: 'Aula do canal Gabriel Rodrigues Violão com mensagem e técnica.',
    url: 'https://www.youtube.com/watch?v=XHcD_Z0t1mI',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel para iniciantes com acompanhamento simples.',
    url: 'https://www.youtube.com/watch?v=H-EQFPBXCh8',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel com ritmo e acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=Erpoi7qajzk',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula de violão para tocar louvor com sentimento.',
    url: 'https://www.youtube.com/watch?v=NgqvOrc1sHc',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula com hino gospel e dedilhado fácil.',
    url: 'https://www.youtube.com/watch?v=WYrXtnGHhCs',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel com explicação clara de acordes.',
    url: 'https://www.youtube.com/watch?v=YUWucfEEdH0',
  },
  {
    instrument: 'Violão',
    title: 'Toca Esse Louvor Fácil em 5 Minutos – Aula 10',
    description: 'Aprenda com 3 acordes e pratique hinos gospel.',
    url: 'https://www.youtube.com/watch?v=rD7I2oUjCzg',
  },
  {
    instrument: 'Violão',
    title: 'Toca Esse Louvor Fácil em 5 Minutos – Aula 9',
    description: 'Aula de violão gospel com louvor fácil e praticável.',
    url: 'https://www.youtube.com/watch?v=d75SrhXbVdY',
  },
  {
    instrument: 'Violão',
    title: 'O Louvor Mais Fácil Para Iniciantes no Violão',
    description: 'Aula de 2 acordes para tocar violão gospel.',
    url: 'https://www.youtube.com/watch?v=r8AXGx0hZNU',
  },
  {
    instrument: 'Violão',
    title: 'Só Tu És Santo - Morada - Aula 07',
    description: 'Aula gospel com cifra simples para iniciantes.',
    url: 'https://www.youtube.com/watch?v=M67Fo94y6XY',
  },
  {
    instrument: 'Violão',
    title: '50 Louvores - Que Amor é Esse - 2 Acordes',
    description: 'Aula de louvor gospel usando apenas 2 acordes.',
    url: 'https://www.youtube.com/watch?v=NF59RO6oWUw',
  },
  {
    instrument: 'Violão',
    title: 'Abba - 2 Acordes | Episódio 05',
    description: 'Aula de violão gospel para iniciantes com hino simples.',
    url: 'https://www.youtube.com/watch?v=2GrlXaccAYI',
  },
  {
    instrument: 'Violão',
    title: 'Sua Presença É Real - 4 Acordes | Episódio 04',
    description: 'Aula de violão gospel para aprender com 4 acordes.',
    url: 'https://www.youtube.com/watch?v=_PefqNkLRAo',
  },
  {
    instrument: 'Violão',
    title: 'Deus Me Ama - 2 Acordes | Episódio 03',
    description: 'Aula gospel de violão com cifra simples para iniciantes.',
    url: 'https://www.youtube.com/watch?v=iJUP_jUb3fA',
  },
  {
    instrument: 'Violão',
    title: 'Nada Mais Satisfaz - 3 Acordes | Episódio 02',
    description: 'Aula de violão gospel com 3 acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=y2cKn_NrzWk',
  },
  {
    instrument: 'Violão',
    title: 'Porque Ele Vive - 3 Acordes | Episódio 01',
    description: 'Aula gospel para aprender violão com apenas 3 acordes.',
    url: 'https://www.youtube.com/watch?v=k050WREPDsg',
  },
  {
    instrument: 'Violão',
    title: 'LOUVOR MAIS FÁCIL NO UKULELE',
    description: 'Aula de ukulele gospel para iniciantes e violonistas.',
    url: 'https://www.youtube.com/watch?v=aqXXLPJF0Ic',
  },
  {
    instrument: 'Violão',
    title: 'Toque 50 Louvores Com 2 Acordes',
    description: 'Aula de violão gospel com acordes básicos.',
    url: 'https://www.youtube.com/watch?v=-YPbU0lBZh8',
  },
  {
    instrument: 'Violão',
    title: '2 Acordes - Louvor Fácil Para Aprender no Violão',
    description: 'Aula gospel com dois acordes simples no violão.',
    url: 'https://www.youtube.com/watch?v=fTJWGqyajSI',
  },
  {
    instrument: 'Violão',
    title: '3 MÚSICAS com 2 ACORDES SIMPLES',
    description: 'Aula de ukulele gospel para iniciantes com acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=kp-QUzugRH8',
  },
  {
    instrument: 'Violão',
    title: 'MEDO DE TOCAR VIOLÃO EM PÚBLICO!',
    description: 'Vídeo motivacional e aula de violão para iniciantes.',
    url: 'https://www.youtube.com/watch?v=PXMTQD62eHY',
  },
  {
    instrument: 'Violão',
    title: 'Dimas, O Ladrão | Cifra Simplificada',
    description: 'Aula de violão gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=Exu3NceUH10',
  },
  {
    instrument: 'Violão',
    title: 'Uma batida poderosa, fácil de aprender',
    description: 'Aula de violão para tocar louvor na igreja com batida simples.',
    url: 'https://www.youtube.com/watch?v=t_cJ3tZ6BzA',
  },
  {
    instrument: 'Violão',
    title: 'Quer Comprar um Violão? Veja Qual é o CERTO',
    description: 'Dicas de violão para iniciantes antes de começar a estudar.',
    url: 'https://www.youtube.com/watch?v=H4WYD4aQB_g',
  },
  {
    instrument: 'Violão',
    title: 'Como Na Primeira Vez | Cifra Simplificada',
    description: 'Aula de violão gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=R7FWUyw1HJs',
  },
  {
    instrument: 'Violão',
    title: '8 Louvores com apenas 2 Acordes',
    description: 'Aula de violão para iniciantes com 2 acordes simples.',
    url: 'https://www.youtube.com/watch?v=7_pDp-x13Ts',
  },
  {
    instrument: 'Violão',
    title: 'Nada Mais + Lindo Momento + É Ele + O Fogo Arderá',
    description: 'Aula de violão com várias músicas e cifras simplificadas.',
    url: 'https://www.youtube.com/watch?v=O5Li4MxN_DA',
  },
  {
    instrument: 'Violão',
    title: 'Digno de Tudo | Cifra Simplificada',
    description: 'Aula gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=p2k_PQMuNRU',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a Juntar Vários Hinos',
    description: 'Aula de violão gospel para tocar vários hinos juntos.',
    url: 'https://www.youtube.com/watch?v=xPV3BK-2gRU',
  },
  {
    instrument: 'Violão',
    title: 'Aula de violão gospel do zero',
    description: 'Pesquisa de aulas gospel de violão no YouTube para iniciantes.',
    url: 'https://www.youtube.com/results?search_query=aula+de+violão+gospel+do+zero',
  },
  {
    instrument: 'Violão',
    title: 'Violão gospel com cifras e hinos fáceis',
    description: 'Resultado de busca para acordes gospel no violão.',
    url: 'https://www.youtube.com/results?search_query=violão+gospel+cifras',
  },
  {
    instrument: 'Guitarra',
    title: 'Aula de guitarra gospel do zero',
    description: 'Aula de guitarra com power chords e solos simples.',
    url: 'https://www.youtube.com/results?search_query=aula+de+guitarra+gospel+do+zero',
  },
  {
    instrument: 'Teclado',
    title: 'Aula de teclado gospel do zero',
    description: 'Aprenda acordes e melodias gospel no teclado.',
    url: 'https://www.youtube.com/results?search_query=aula+de+teclado+gospel+do+zero',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar TUDO É PERDA no teclado (DEDILHADO)',
    description: 'Aula de teclado gospel com dedilhado prática do canal Gabriel Veloso.',
    url: 'https://www.youtube.com/watch?v=-r1ky5LX6Vs',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar TUDO É PERDA no teclado (PARA INICIANTES)',
    description: 'Aula para iniciantes no teclado do canal Gabriel Veloso.',
    url: 'https://www.youtube.com/watch?v=v88wrHtn-Eo',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar o dedilhado mais lindo e fácil no teclado (Parte 13)',
    description: 'Aula de dedilhado fácil para teclado do canal Gabriel Veloso.',
    url: 'https://www.youtube.com/watch?v=CxqqhjX9tgc',
  },
  {
    instrument: 'Teclado',
    title: 'Tu És (REFRÃO) | Piano e Teclado Iniciante | Nível Fácil Tutorial',
    description: 'Aula de teclado fácil para tocar Tu És no canal Piano e Teclado Iniciante.',
    url: 'https://www.youtube.com/watch?v=hqK4d31zZP4',
  },
  {
    instrument: 'Teclado',
    title: 'Eu Me Rendo - I Surrender (REFRÃO) | Piano e Teclado Iniciante',
    description: 'Tutorial de teclado gospel para iniciantes do canal Piano e Teclado Iniciante.',
    url: 'https://www.youtube.com/watch?v=YtAukQJd5Gs',
  },
  {
    instrument: 'Teclado',
    title: 'Yeshua (REFRÃO) | Piano e Teclado Iniciante | Nível Fácil Tutorial',
    description: 'Aula de teclado fácil para tocar Yeshua no canal Piano e Teclado Iniciante.',
    url: 'https://www.youtube.com/watch?v=gRzzoIyyXuA',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar EXPERIENCE do Ludovico Einaudi no Teclado (tutorial fácil)',
    description: 'Aula de teclado do canal miloandreo com arranjo fácil de Einaudi.',
    url: 'https://www.youtube.com/watch?v=-_NjrJv-ios',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar um groove FUNKY no teclado (mesmo sendo iniciante)',
    description: 'Aula de groove funky fácil para teclado do canal miloandreo.',
    url: 'https://www.youtube.com/watch?v=NZpLhYq3lpg',
  },
  {
    instrument: 'Teclado',
    title: 'PARE de Usar o Pedal de Sustain Errado (Faça ISSO)',
    description: 'Aula do canal miloandreo sobre o uso correto do pedal de sustain no teclado.',
    url: 'https://www.youtube.com/watch?v=PDXs7yeaZj8',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar PODEROSO DEUS + DIGNO DE TUDO + TE EXALTAMOS no teclado',
    description: 'Aula de teclado gospel do canal Gabriel Veloso com hinos práticos.',
    url: 'https://www.youtube.com/watch?v=CMo00RU3q6g',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar AH JESUS dedilhado no teclado (Parte 04)',
    description: 'Aula de teclado com dedilhado do canal Gabriel Veloso.',
    url: 'https://www.youtube.com/watch?v=m-3fG_CXSks',
  },
  {
    instrument: 'Teclado',
    title: 'Como tocar SOBRE AS ÁGUAS no teclado (Para Iniciantes)',
    description: 'Aula de teclado gospel para iniciantes do canal Gabriel Veloso.',
    url: 'https://www.youtube.com/watch?v=zND_xKV8V4U',
  },
  {
    instrument: 'Teclado',
    title: 'Deus é Deus (REFRÃO) | Piano e Teclado Iniciante | Nível Fácil Tutorial',
    description: 'Aula de teclado fácil para tocar Deus é Deus do canal Piano e Teclado Iniciante.',
    url: 'https://www.youtube.com/watch?v=Od1MZezaG2U',
  },
  {
    instrument: 'Teclado',
    title: 'O Encontro (REFRÃO) | Piano e Teclado Iniciante | Nível Fácil Tutorial',
    description: 'Aula de teclado para iniciantes do canal Piano e Teclado Iniciante.',
    url: 'https://www.youtube.com/watch?v=O4eYbJ-9qtQ',
  },
  {
    instrument: 'Teclado',
    title: 'Sua Mão Esquerda está Escondendo o MELHOR som do seu Teclado',
    description: 'Aula de técnica de mão esquerda para teclado do canal miloandreo.',
    url: 'https://www.youtube.com/watch?v=m84uq0j8KkU',
  },
  {
    instrument: 'Teclado',
    title: 'O que os Tecladistas Tocam ENTRE um Acorde e Outro',
    description: 'Aula do canal miloandreo sobre preenchimento harmônico no teclado.',
    url: 'https://www.youtube.com/watch?v=6GCMiUr1074',
  },
  {
    instrument: 'Bateria',
    title: 'Aula de bateria gospel para iniciantes',
    description: 'Ritmos básicos para bateria gospel e acompanhamento de hinos.',
    url: 'https://www.youtube.com/results?search_query=aula+de+bateria+gospel+do+zero',
  },
  {
    instrument: 'Baixo',
    title: 'Aula de baixo gospel para tocar hinos',
    description: 'Técnicas de baixo para acompanhar músicas gospel.',
    url: 'https://www.youtube.com/results?search_query=aula+de+baixo+gospel+do+zero',
  },
  {
    instrument: 'Bateria',
    title: 'Ritmo gospel fácil para bateria iniciante',
    description: 'Aula de bateria para tocar hinos com groove gospel básico.',
    url: 'https://www.youtube.com/results?search_query=ritmo+gospel+para+bateria+iniciante',
  },
  {
    instrument: 'Teclado',
    title: 'Teclado gospel para iniciantes',
    description: 'Aula de teclado com acordes simples para hinos gospel.',
    url: 'https://www.youtube.com/results?search_query=teclado+gospel+iniciante',
  },
  {
    instrument: 'Baixo',
    title: 'Linha de baixo gospel para iniciantes',
    description: 'Aula de baixo para seguir hinos e louvores na igreja.',
    url: 'https://www.youtube.com/results?search_query=baixo+gospel+iniciante',
  },
];

const channelVideos = [
  {
    instrument: 'Violão',
    title: 'Esse é o MELHOR suporte de violão que já usei?',
    description: 'Vídeo do canal Gabriel Rodrigues Violão sobre suporte e técnica.',
    url: 'https://www.youtube.com/watch?v=lMUwbXrIY1M',
  },
  {
    instrument: 'Violão',
    title: 'Obrigado Jonas. | O vídeo mais difícil que já gravei',
    description: 'Aula do canal Gabriel Rodrigues Violão com mensagem e técnica.',
    url: 'https://www.youtube.com/watch?v=XHcD_Z0t1mI',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel para iniciantes com acompanhamento simples.',
    url: 'https://www.youtube.com/watch?v=H-EQFPBXCh8',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel com ritmo e acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=Erpoi7qajzk',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula de violão para tocar louvor com sentimento.',
    url: 'https://www.youtube.com/watch?v=NgqvOrc1sHc',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula com hino gospel e dedilhado fácil.',
    url: 'https://www.youtube.com/watch?v=WYrXtnGHhCs',
  },
  {
    instrument: 'Violão',
    title: 'Chorei Aprendendo a Tocar Esse Louvor no Violão',
    description: 'Aula gospel com explicação clara de acordes.',
    url: 'https://www.youtube.com/watch?v=YUWucfEEdH0',
  },
  {
    instrument: 'Violão',
    title: 'Toca Esse Louvor Fácil em 5 Minutos – Aula 10',
    description: 'Aprenda com 3 acordes e pratique hinos gospel.',
    url: 'https://www.youtube.com/watch?v=rD7I2oUjCzg',
  },
  {
    instrument: 'Violão',
    title: 'Toca Esse Louvor Fácil em 5 Minutos – Aula 9',
    description: 'Aula de violão gospel com louvor fácil e praticável.',
    url: 'https://www.youtube.com/watch?v=d75SrhXbVdY',
  },
  {
    instrument: 'Violão',
    title: 'O Louvor Mais Fácil Para Iniciantes no Violão',
    description: 'Aula com 2 acordes para tocar violão gospel.',
    url: 'https://www.youtube.com/watch?v=r8AXGx0hZNU',
  },
  {
    instrument: 'Violão',
    title: 'Só Tu És Santo - Morada - Aula 07',
    description: 'Aula gospel com cifra simples para iniciantes.',
    url: 'https://www.youtube.com/watch?v=M67Fo94y6XY',
  },
  {
    instrument: 'Violão',
    title: '50 Louvores - Que Amor é Esse - 2 Acordes',
    description: 'Aula de louvor gospel usando apenas 2 acordes.',
    url: 'https://www.youtube.com/watch?v=NF59RO6oWUw',
  },
  {
    instrument: 'Violão',
    title: 'Abba - 2 Acordes | Episódio 05',
    description: 'Aula de violão gospel para iniciantes com hino simples.',
    url: 'https://www.youtube.com/watch?v=2GrlXaccAYI',
  },
  {
    instrument: 'Violão',
    title: 'Sua Presença É Real - 4 Acordes | Episódio 04',
    description: 'Aula de violão gospel para aprender com 4 acordes.',
    url: 'https://www.youtube.com/watch?v=_PefqNkLRAo',
  },
  {
    instrument: 'Violão',
    title: 'Deus Me Ama - 2 Acordes | Episódio 03',
    description: 'Aula gospel de violão com cifra simples para iniciantes.',
    url: 'https://www.youtube.com/watch?v=iJUP_jUb3fA',
  },
  {
    instrument: 'Violão',
    title: 'Nada Mais Satisfaz - 3 Acordes | Episódio 02',
    description: 'Aula de violão gospel com 3 acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=y2cKn_NrzWk',
  },
  {
    instrument: 'Violão',
    title: 'Porque Ele Vive - 3 Acordes | Episódio 01',
    description: 'Aula gospel para aprender violão com apenas 3 acordes.',
    url: 'https://www.youtube.com/watch?v=k050WREPDsg',
  },
  {
    instrument: 'Violão',
    title: 'LOUVOR MAIS FÁCIL NO UKULELE',
    description: 'Aula de ukulele gospel para iniciantes e violonistas.',
    url: 'https://www.youtube.com/watch?v=aqXXLPJF0Ic',
  },
  {
    instrument: 'Violão',
    title: 'Toque 50 Louvores Com 2 Acordes',
    description: 'Aula de violão gospel com acordes básicos.',
    url: 'https://www.youtube.com/watch?v=-YPbU0lBZh8',
  },
  {
    instrument: 'Violão',
    title: '2 Acordes - Louvor Fácil Para Aprender no Violão',
    description: 'Aula gospel com dois acordes simples no violão.',
    url: 'https://www.youtube.com/watch?v=fTJWGqyajSI',
  },
  {
    instrument: 'Violão',
    title: '3 MÚSICAS com 2 ACORDES SIMPLES',
    description: 'Aula de ukulele gospel para iniciantes com acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=kp-QUzugRH8',
  },
  {
    instrument: 'Violão',
    title: 'MEDO DE TOCAR VIOLÃO EM PÚBLICO!',
    description: 'Vídeo motivacional e aula de violão para iniciantes.',
    url: 'https://www.youtube.com/watch?v=PXMTQD62eHY',
  },
  {
    instrument: 'Violão',
    title: 'Dimas, O Ladrão | Cifra Simplificada',
    description: 'Aula de violão gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=Exu3NceUH10',
  },
  {
    instrument: 'Violão',
    title: 'Uma batida poderosa, fácil de aprender',
    description: 'Aula de violão para tocar louvor na igreja com batida simples.',
    url: 'https://www.youtube.com/watch?v=t_cJ3tZ6BzA',
  },
  {
    instrument: 'Violão',
    title: 'Quer Comprar um Violão? Veja Qual é o CERTO',
    description: 'Dicas de violão para iniciantes antes de começar a estudar.',
    url: 'https://www.youtube.com/watch?v=H4WYD4aQB_g',
  },
  {
    instrument: 'Violão',
    title: 'Como Na Primeira Vez | Cifra Simplificada',
    description: 'Aula de violão gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=R7FWUyw1HJs',
  },
  {
    instrument: 'Violão',
    title: '8 Louvores com apenas 2 Acordes',
    description: 'Aula de violão para iniciantes com 2 acordes simples.',
    url: 'https://www.youtube.com/watch?v=7_pDp-x13Ts',
  },
  {
    instrument: 'Violão',
    title: 'Nada Mais + Lindo Momento + É Ele + O Fogo Arderá',
    description: 'Aula de violão com várias músicas e cifras simplificadas.',
    url: 'https://www.youtube.com/watch?v=O5Li4MxN_DA',
  },
  {
    instrument: 'Violão',
    title: 'Digno de Tudo | Cifra Simplificada',
    description: 'Aula gospel com cifra simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=p2k_PQMuNRU',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a Juntar Vários Hinos',
    description: 'Aula de violão gospel para tocar vários hinos juntos.',
    url: 'https://www.youtube.com/watch?v=xPV3BK-2gRU',
  },
  {
    instrument: 'Violão',
    title: 'Como Cantar e Tocar Violão ao Mesmo Tempo',
    description: 'Dicas para iniciantes que querem tocar e cantar juntos.',
    url: 'https://www.youtube.com/watch?v=5WjX_ONXz74',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda Sua Primeira Música GOSPEL no Violão',
    description: 'Aula de violão gospel com música Santo Espírito - Laura Souguellis.',
    url: 'https://www.youtube.com/watch?v=ORHQ4pIvaOs',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda 3 Músicas Fáceis no Violão com Apenas 2 Acordes',
    description: 'Aulão especial com músicas fáceis para iniciantes.',
    url: 'https://www.youtube.com/watch?v=VLz1nA30CJk',
  },
  {
    instrument: 'Violão',
    title: 'Como Fazer Seu Primeiro Ritmo no Violão',
    description: 'Aprenda ritmos simples que funcionam em várias músicas.',
    url: 'https://www.youtube.com/watch?v=UP0SSyqh4KU',
  },
  {
    instrument: 'Violão',
    title: 'Como Fazer DEDILHADO no Violão',
    description: 'Dedilhado fácil para iniciantes aprenderem violão gospel.',
    url: 'https://www.youtube.com/watch?v=PfL_Y6Jm2XU',
  },
  {
    instrument: 'Violão',
    title: '4 Músicas Fáceis para Tocar no Violão com Apenas 1 Acorde',
    description: 'Aula para iniciantes com apenas um acorde em cada música.',
    url: 'https://www.youtube.com/watch?v=hz0l_CsI6ok',
  },
  {
    instrument: 'Violão',
    title: '3 Ritmos Fáceis no Violão Que Tocam Quase Todas as Músicas',
    description: 'Ritmos básicos para tocar muitas músicas no violão.',
    url: 'https://www.youtube.com/watch?v=0RgQLQinOBg',
  },
  {
    instrument: 'Violão',
    title: 'Como Fazer a Troca de Acordes no Violão Sem Travar',
    description: 'Dicas para trocar acordes sem travar durante a música.',
    url: 'https://www.youtube.com/watch?v=_WZToaGn3Qo',
  },
  {
    instrument: 'Violão',
    title: 'Troca de Acorde no Violão | Guia Definitivo',
    description: 'Guia para iniciantes melhorarem as trocas de acordes.',
    url: 'https://www.youtube.com/watch?v=xJQ6b1XnruE',
  },
  {
    instrument: 'Violão',
    title: 'Você Sabe a Diferença Entre C7 e C7M?',
    description: 'Explicação fácil para iniciantes entenderem acordes comuns.',
    url: 'https://www.youtube.com/watch?v=1Rzaz8ixZPs',
  },
  {
    instrument: 'Violão',
    title: 'Nossa Senhora no Violão para Iniciantes',
    description: 'Aula passo a passo de violão gospel para iniciantes.',
    url: 'https://www.youtube.com/watch?v=MDBNMOp4yvg',
  },
  {
    instrument: 'Violão',
    title: 'A DESCONHECIDA - Fernando Mendes | Como Tocar no Violão',
    description: 'Aula de violão gospel com cifra simplificada.',
    url: 'https://www.youtube.com/watch?v=b4JPnsF2khw',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a Levada de Guarânia | Base de muitos modões sertanejos | Para iniciantes no violao',
    description: 'Aula de Dozol Violão sobre levada de guarânia para violão gospel e sertanejo.',
    url: 'https://www.youtube.com/watch?v=a8mu_alDM4k',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a fazer variações sobre a Levada de Rock / Batida de Rock',
    description: 'Aula de Dozol Violão com variações simples de batidas de rock no violão.',
    url: 'https://www.youtube.com/watch?v=yJAMjDJo2dc',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda o acorde de Ré com Baixo em F# usando o polegar | Corte',
    description: 'Aula de Dozol Violão com técnica de baixo no dedilhado e corte.',
    url: 'https://www.youtube.com/watch?v=7v3BirgN3SQ',
  },
  {
    instrument: 'Violão',
    title: 'Padrão de Dedilhado Básico para Iniciantes | Dedilhado para acompanhamento de músicas lentas',
    description: 'Aula de dedilhado básico no violão para tocar músicas lentas.',
    url: 'https://www.youtube.com/watch?v=Ax8Mht318cE',
  },
  {
    instrument: 'Violão',
    title: 'Os Primeiros Acordes para Aprender no Violão | Acordes de A, E e D | Violão Iniciante',
    description: 'Aula de Dozol Violão com acordes iniciais para tocar no violão.',
    url: 'https://www.youtube.com/watch?v=xlP5kYxF6mY',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar o hino: "Porque Ele Vive (Deus Enviou)" | Facilitada para Iniciantes | Apenas 3 acordes',
    description: 'Aula de hino gospel no violão em versão simplificada para iniciantes.',
    url: 'https://www.youtube.com/watch?v=L5i3DWtmZSk',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a Afinar o Violão / Guitarra | Tutorial completo',
    description: 'Aula de afinação de violão e guitarra para começar a tocar corretamente.',
    url: 'https://www.youtube.com/watch?v=OnP0jtaUETk',
  },
  {
    instrument: 'Violão',
    title: 'Como ler Tablaturas | Aprenda do zero a tocar com Tablatura no violão | Solo "Que País É Este?"',
    description: 'Aula de leitura de tablaturas para violão usando um solo conhecido.',
    url: 'https://www.youtube.com/watch?v=0ni_EzyIykM',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda no violão: "Fio de Cabelo" | Clássico modão sertanejo | Para iniciantes',
    description: 'Aula de Dozol Violão para tocar o clássico Fio de Cabelo com acordes simples.',
    url: 'https://www.youtube.com/watch?v=D7NA2Zz3hAI',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda "Parabéns pra Você" | Apenas 3 acordes | Cifra Parabéns pra Você.',
    description: 'Aula de violão fácil para tocar Parabéns com apenas três acordes.',
    url: 'https://www.youtube.com/watch?v=kHvHjROtNdI',
  },
  {
    instrument: 'Violão',
    title: 'A Música Mais Fácil no Violão | Parte 2 | La Bella Luna - Paralamas do Sucesso',
    description: 'Aula de violão para tocar La Bella Luna com acordes fáceis.',
    url: 'https://www.youtube.com/watch?v=6IoLX_ob95o',
  },
  {
    instrument: 'Violão',
    title: 'A Música Mais Fácil No Violão | La Bella Luna - Paralamas do Sucesso | Violao iniciante | Parte 1',
    description: 'Parte 1 da aula de La Bella Luna para iniciantes no violão.',
    url: 'https://www.youtube.com/watch?v=vvyiQgZTp84',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar: "O Sol" do Jota Quest | Facilitada com 4 acordes - (2021)',
    description: 'Aula simplificada de violão para tocar O Sol com quatro acordes.',
    url: 'https://www.youtube.com/watch?v=vg3fCB_X_ss',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda violão do zero | Curso de violão para iniciantes passo a passo | Violão iniciante',
    description: 'Curso completo para começar no violão do zero.',
    url: 'https://www.youtube.com/watch?v=RpIAIHUEGBM',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar: "Used To Love Her - Guns N\' Roses" | Música fácil para iniciantes no violão | Parte 1',
    description: 'Aula do clássico do Guns N\' Roses adaptada para violão iniciante.',
    url: 'https://www.youtube.com/watch?v=ygtprDcglXw',
  },
  {
    instrument: 'Violão',
    title: 'Música para iniciantes NÍVEL ZERO | La Bella Luna - Os Paralamas do Sucesso',
    description: 'Aula de nível zero para tocar La Bella Luna no violão.',
    url: 'https://www.youtube.com/watch?v=MJEWMbOuhNE',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda a Introdução de "Menino da Porteira" | Clássico Modão Sertanejo',
    description: 'Aula de introdução de Menino da Porteira para violão.',
    url: 'https://www.youtube.com/watch?v=2Z3X789itsM',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda no violão: "Menino da Porteira" | Clássico Modão Sertanejo | Parte 1',
    description: 'Aula de violão para tocar Menino da Porteira, parte 1.',
    url: 'https://www.youtube.com/watch?v=sjfMvjYXH5w',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar: "Lugar Ao Sol - Charlie Brown Jr." | Iniciante/Intermediário | Parte 1',
    description: 'Aula de violão do clássico Lugar Ao Sol para iniciantes/intermediários.',
    url: 'https://www.youtube.com/watch?v=jUYyru9QkHQ',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar: "Céu Azul - Charlie Brown Jr." | Dedilhado completo',
    description: 'Aula de dedilhado completo para tocar Céu Azul no violão.',
    url: 'https://www.youtube.com/watch?v=ipG1ZE20AHA',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar: "Só Tu És Santo - Morada" | Parte 1 | Iniciantes/Intermediários',
    description: 'Aula de violão de Só Tu És Santo para iniciantes e intermediários.',
    url: 'https://www.youtube.com/watch?v=fVvdj2caLho',
  },
  {
    instrument: 'Violão',
    title: 'Aprenda os primeiros passos no violão | Curso gratuito para iniciantes | Começando do zero',
    description: 'Aula inicial para estudantes começarem no violão.',
    url: 'https://www.youtube.com/watch?v=YAVVBlp0WZQ',
  },
  {
    instrument: 'Violão',
    title: 'A TROCA DOS ACORDES NÃO TEM QUE SER PERFEITA | (2022)',
    description: 'Aula de violão com troca de acordes sem perfeccionismo.',
    url: 'https://www.youtube.com/watch?v=7gYvVk0M4ho',
  },
  {
    instrument: 'Violão',
    title: 'Notal Pedal, Formação de Acordes e Inversões | Introdução de "Pro dia Nascer Feliz - Barão Vermelho"',
    description: 'Aula de violão sobre inversões e formação de acordes.',
    url: 'https://www.youtube.com/watch?v=sysf50VRDDo',
  },
  {
    instrument: 'Violão',
    title: 'Dessas duas formas fica mais fácil aprender uma música',
    description: 'Aula de violão com duas formas fáceis de aprender músicas.',
    url: 'https://www.youtube.com/watch?v=ysCOzB1v120',
  },
  {
    instrument: 'Violão',
    title: 'O que é Inversão de Acordes? | Mostrando na prática a inversão de alguns acordes',
    description: 'Aula de violão explicando inversões de acordes na prática.',
    url: 'https://www.youtube.com/watch?v=vfrJayLPz3A',
  },
  {
    instrument: 'Violão',
    title: 'Como tocar as BATIDAS / LEVADAS sem palheta | Tocando com os dedos',
    description: 'Aula de dedilhado e batidas sem palheta para violão.',
    url: 'https://www.youtube.com/watch?v=fk5IBgVOy-E',
  },
  {
    instrument: 'Violão',
    title: 'Acordes com Tensões | Acordes Maiores com Nona (9ª) (2021)',
    description: 'Aula de violão sobre acordes com tensões e nona.',
    url: 'https://www.youtube.com/watch?v=hRtCDdUR9RA',
  },
  {
    instrument: 'Violão',
    title: 'Formando diferentes acordes com o desenho de Dó Maior (2021)',
    description: 'Aula de violão sobre formação de acordes usando Dó Maior.',
    url: 'https://www.youtube.com/watch?v=DcQzb7u_qek',
  },
  {
    instrument: 'Violão',
    title: 'Deixar as primeiras cordas soltas nessa sequência sempre funciona (2020)',
    description: 'Aula de violão com sequência prática usando cordas soltas.',
    url: 'https://www.youtube.com/watch?v=pQpj6_hzUUw',
  },
];

const guitarChannelVideos = [
  {
    instrument: 'Guitarra',
    title: 'Toque Guitarra TÃO RÁPIDO que parece ILEGAL',
    description: 'Aula do canal Guitarra Gospel Oficial com técnica rápida para guitarra.',
    url: 'https://www.youtube.com/watch?v=il8JIek4FnI',
  },
  {
    instrument: 'Guitarra',
    title: 'Levei 7 anos para aprender isso e te ensino em 8 minutos',
    description: 'Dicas de prática de guitarra do canal Guitarra Gospel Oficial.',
    url: 'https://www.youtube.com/watch?v=oIGhQuFX7aY',
  },
  {
    instrument: 'Guitarra',
    title: 'Aprenda a tocar "Arde outra Vez" dessa forma e IMPRESSIONE na Guitarra',
    description: 'Aula de música gospel para guitarra com Guitarra Gospel Oficial.',
    url: 'https://www.youtube.com/watch?v=ITPmWR2-Abg',
  },
  {
    instrument: 'Guitarra',
    title: '5 Minutos por Dia para Decorar Todo o Braço da Guitarra',
    description: 'Exercício prático de guitarra do canal Guitarra Gospel Oficial.',
    url: 'https://www.youtube.com/watch?v=iMZSE9FtLxA',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar o Solo de "Ah Jesus" na Guitarra',
    description: 'Aula de solo de guitarra com tablatura do canal Guitarra Gospel Oficial.',
    url: 'https://www.youtube.com/watch?v=r94eN3lg7hc',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Vitorioso És" Refrão (Tablatura de Guitarra)',
    description: 'Aula fácil de refrão de guitarra para hinos gospel.',
    url: 'https://www.youtube.com/watch?v=MXSaa_wCZdU',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Galileu" Refrão (Tablatura de Guitarra)',
    description: 'Aula de guitarra com tablatura do canal Guitarra Gospel Oficial.',
    url: 'https://www.youtube.com/watch?v=BLo76ONjZao',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Meia Noite - Fhop Music" Refrão (Tablatura de Guitarra)',
    description: 'Aula de refrão de guitarra para hinos gospel.',
    url: 'https://www.youtube.com/watch?v=2DJpxqkFAgk',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Deus de Obras Completas" (Tablatura de Guitarra)',
    description: 'Aula de guitarra gospel com tablatura e ritmo.',
    url: 'https://www.youtube.com/watch?v=M6kFthKvGM8',
  },
  {
    instrument: 'Guitarra',
    title: '3 Técnicas OBRIGATÓRIAS para Tocar Guitarra na Igreja',
    description: 'Técnicas essenciais de guitarra para tocar em culto.',
    url: 'https://www.youtube.com/watch?v=hDjrs48Icss',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Tudo Que Tem Fôlego" na Guitarra + (Tablatura de Guitarra)',
    description: 'Aula de guitarra com tablatura de um louvor gospel.',
    url: 'https://www.youtube.com/watch?v=06BUzIgfENc',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar "Eu Vejo a Glória" - Eli Soares na Guitarra (Tablatura de Guitarra)',
    description: 'Aula de guitarra para tocar um refrão conhecido de louvor.',
    url: 'https://www.youtube.com/watch?v=Xb6lf_HUaZ0',
  },
  {
    instrument: 'Guitarra',
    title: 'POR CAUSA DISSO VOCÊ NÃO TOCA DE OUVIDO',
    description: 'Aula do canal Jonatha Guitar Oficial sobre como desenvolver o ouvido musical.',
    url: 'https://www.youtube.com/watch?v=wBGMYkIa9OQ',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tirar Qualquer música de Ouvido',
    description: 'Aula de ouvido musical para guitarristas do canal Jonatha Guitar Oficial.',
    url: 'https://www.youtube.com/watch?v=QoAkBefSdz8',
  },
  {
    instrument: 'Guitarra',
    title: 'Como Tocar de Ouvido em 30 Dias (Mesmo Que Você Seja Iniciante)',
    description: 'Método para tocar de ouvido para iniciantes na guitarra.',
    url: 'https://www.youtube.com/watch?v=ygV_8NBueow',
  },
];

const drumChannelVideos = [
  {
    instrument: 'Bateria',
    title: 'Aulas de bateria completas - Silva Wesllen',
    description: 'Coleção de aulas práticas de bateria no canal Silva Wesllen.',
    url: 'https://www.youtube.com/@silva_wesllen/videos',
  },
  {
    instrument: 'Bateria',
    title: 'Bateria do Zero - Tutoriais para iniciantes',
    description: 'Aulas de bateria para iniciantes do canal Tocando Bateria do Zero.',
    url: 'https://www.youtube.com/@TocandoBateriadoZero/videos',
  },
  {
    instrument: 'Bateria',
    title: 'Aulas de bateria gospel com Josivaldo Santos',
    description: 'Aprenda grooves gospel com as aulas do canal Josivaldo Santos.',
    url: 'https://www.youtube.com/@josivaldosantos/videos',
  },
  {
    instrument: 'Bateria',
    title: 'DGroove Ensina - Ritmos e técnica na bateria',
    description: 'Aulas de bateria do canal DGroove Ensina com técnica e ritmo.',
    url: 'https://www.youtube.com/@DGrooveEnsina/videos',
  },
];

let bassChannelVideos = [
  {
    instrument: 'Baixo',
    title: 'Como ACHAR O TOM de qualquer música no Baixo (Chega de decorar Shapes!)',
    description: 'Aula de baixo do canal Gui Barreto Baixo sobre encontrar o tom de qualquer música.',
    url: 'https://www.youtube.com/watch?v=douYE_cvPII',
  },
  {
    instrument: 'Baixo',
    title: 'Como TURBINAR sua Técnica de SLAP no Baixo (AULA COMPLETA)',
    description: 'Gui Barreto Baixo mostra exercícios completos de slap.',
    url: 'https://www.youtube.com/watch?v=VQDJA2TWKTw',
  },
  {
    instrument: 'Baixo',
    title: 'O Segredo para Misturar Escalas no Baixo: Pentatônica + Mixolídio',
    description: 'Gui Barreto Baixo ensina como misturar escalas para linhas melhores.',
    url: 'https://www.youtube.com/watch?v=aezhEB3OabE',
  },
  {
    instrument: 'Baixo',
    title: 'Slap, Palheta, Pizzicato e +: 6 Técnicas de Baixo que Você Precisa Dominar',
    description: 'Aula sobre diferentes técnicas de baixo para iniciantes e avançados.',
    url: 'https://www.youtube.com/watch?v=YsXDEcAucJk',
  },
  {
    instrument: 'Baixo',
    title: 'Como criar Linhas de Baixo INCRÍVEIS usando apenas Tônica e Quinta',
    description: 'Aula de baixo sobre criar linhas poderosas com tônica e quinta.',
    url: 'https://www.youtube.com/watch?v=wIAhtkrGkXQ',
  },
  {
    instrument: 'Baixo',
    title: 'AULAS DE BAIXO INICIANTE - É ELE DROPS',
    description: 'Aula de baixo gospel para iniciantes com foco em groove e técnica.',
    url: 'https://www.youtube.com/watch?v=xmj0sKZb_R8',
  },
  {
    instrument: 'Baixo',
    title: '10 Fraseados no bass só copiar e colar (MUUITO FÁCIL)',
    description: 'Aula de frases de baixo fáceis de copiar e praticar no estilo gospel.',
    url: 'https://www.youtube.com/watch?v=4y1H0sKFpIk',
  },
  {
    instrument: 'Baixo',
    title: '5 LEVADAS FÁCEIS NO BAIXO - Como fazer levadas no baixo com KAKA BASS',
    description: 'Aula de levadas simples para tocar baixo gospel com confiança.',
    url: 'https://www.youtube.com/watch?v=rr4T2m01fEQ',
  },
  {
    instrument: 'Baixo',
    title: '6 Rhythms Every Bassist Must Master for Church Worship',
    description: 'Aula de ritmos essenciais para baixistas que tocam em celebrações.',
    url: 'https://www.youtube.com/watch?v=6o4tWiHu-AY',
  },
  {
    instrument: 'Baixo',
    title: 'Jeová Jireh (Aline Barros) Aula de Baixo Completa + Dicas',
    description: 'Aula de baixo completa com linha de baixo gospel para tocar Jeová Jireh.',
    url: 'https://www.youtube.com/watch?v=H_KfVTKys',
  },
  {
    instrument: 'Baixo',
    title: '500 GRAUS (Cassiane) Bass Cover VÍDEO AULA DE BAIXO',
    description: 'Aula de baixo gospel com cover, dicas de execução e groove.',
    url: 'https://www.youtube.com/watch?v=K5WZ_m_jwKw',
  },
];

async function loadBassChannelVideos() {
  try {
    const response = await fetch('js/bass-videos.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      return;
    }

    bassChannelVideos = data
      .filter((video) => video && video.url && video.title)
      .map((video) => ({
        instrument: video.instrument || 'Baixo',
        title: video.title,
        description: video.description || 'Aula do canal Gui Barreto Baixo.',
        url: video.url,
      }));

    renderBassChannelVideos();
  } catch (error) {
    console.warn('Atualização de vídeos de baixo falhou:', error);
  }
}

function getYouTubeThumbnail(url) {
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  const videoId = watchMatch ? watchMatch[1] : shortMatch ? shortMatch[1] : null;
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '';
}

function renderChannelVideos() {
  const channelContainer = document.getElementById('channel-video-grid');
  if (!channelContainer) return;

  channelContainer.innerHTML = channelVideos
    .map((video) => {
      const thumbnail = getYouTubeThumbnail(video.url);
      return `
      <article class="video-card">
        ${thumbnail ? `<img class="video-thumbnail" src="${thumbnail}" loading="lazy" alt="Miniatura do vídeo ${video.title}" />` : ''}
        <div>
          <span class="video-instrument">${video.instrument}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
        <a href="${video.url}" target="_blank" rel="noopener noreferrer">
          <span>Assistir aula</span>
          <span class="video-link-icon">▶</span>
        </a>
      </article>
    `;
    })
    .join('');
}

function renderGuitarChannelVideos() {
  const guitarContainer = document.getElementById('guitar-channel-video-grid');
  if (!guitarContainer) return;

  guitarContainer.innerHTML = guitarChannelVideos
    .map((video) => {
      const thumbnail = getYouTubeThumbnail(video.url);
      return `
      <article class="video-card">
        ${thumbnail ? `<img class="video-thumbnail" src="${thumbnail}" loading="lazy" alt="Miniatura do vídeo ${video.title}" />` : ''}
        <div>
          <span class="video-instrument">${video.instrument}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
        <a href="${video.url}" target="_blank" rel="noopener noreferrer">
          <span>Assistir aula</span>
          <span class="video-link-icon">▶</span>
        </a>
      </article>
    `;
    })
    .join('');
}

function renderBassChannelVideos() {
  const bassContainer = document.getElementById('bass-channel-video-grid');
  if (!bassContainer) return;

  bassContainer.innerHTML = bassChannelVideos
    .map((video) => {
      const thumbnail = getYouTubeThumbnail(video.url);
      return `
      <article class="video-card">
        ${thumbnail ? `<img class="video-thumbnail" src="${thumbnail}" loading="lazy" alt="Miniatura do vídeo ${video.title}" />` : ''}
        <div>
          <span class="video-instrument">${video.instrument}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
        <a href="${video.url}" target="_blank" rel="noopener noreferrer">
          <span>Assistir aula</span>
          <span class="video-link-icon">▶</span>
        </a>
      </article>
    `;
    })
    .join('');
}

function renderDrumChannelVideos() {
  const drumContainer = document.getElementById('drum-video-grid');
  if (!drumContainer) return;

  drumContainer.innerHTML = drumChannelVideos
    .map((video) => {
      const thumbnail = getYouTubeThumbnail(video.url);
      return `
      <article class="video-card">
        ${thumbnail ? `<img class="video-thumbnail" src="${thumbnail}" loading="lazy" alt="Miniatura do vídeo ${video.title}" />` : ''}
        <div>
          <span class="video-instrument">${video.instrument}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
        <a href="${video.url}" target="_blank" rel="noopener noreferrer">
          <span>Assistir aula</span>
          <span class="video-link-icon">▶</span>
        </a>
      </article>
    `;
    })
    .join('');
}

const instrumentFilters = ['Todos'];
let selectedInstrument = 'Todos';

function renderFilterButtons() {
  const filterBar = document.getElementById('filter-bar');
  if (!filterBar) return;

  filterBar.innerHTML = instrumentFilters
    .map(
      (instrument) => `
        <button class="filter-button ${instrument === selectedInstrument ? 'active' : ''}" data-instrument="${instrument}">
          <span class="filter-icon">📚</span>
          ${instrument}
        </button>
      `
    )
    .join('');

  Array.from(filterBar.querySelectorAll('.filter-button')).forEach((button) => {
    button.addEventListener('click', () => {
      selectedInstrument = button.dataset.instrument || 'Todos';
      renderFilterButtons();
      renderVideos();
    });
  });
}

function renderVideos() {
  const container = document.getElementById('video-grid');
  if (!container) return;

  const filteredVideos = selectedInstrument === 'Todos'
    ? videos
    : videos.filter((video) => video.instrument === selectedInstrument);

  if (filteredVideos.length === 0) {
    container.innerHTML = '<p class="empty-state">Nenhuma aula encontrada para esse instrumento.</p>';
    return;
  }

  container.innerHTML = filteredVideos
    .map((video) => {
      const thumbnail = getYouTubeThumbnail(video.url);
      return `
      <article class="video-card">
        ${thumbnail ? `<img class="video-thumbnail" src="${thumbnail}" loading="lazy" alt="Miniatura do vídeo ${video.title}" />` : ''}
        <div>
          <span class="video-instrument">${video.instrument}</span>
          <h3>${video.title}</h3>
          <p>${video.description}</p>
        </div>
        <a href="${video.url}" target="_blank" rel="noopener noreferrer">
          <span>Assistir aula</span>
          <span class="video-link-icon">▶</span>
        </a>
      </article>
    `;
    })
    .join('');
}

function setupTabs() {
  const buttons = Array.from(document.querySelectorAll('.tab-button'));
  const panels = Array.from(document.querySelectorAll('.tab-panel'));

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.target;

      buttons.forEach((item) => item.classList.toggle('active', item === button));
      panels.forEach((panel) => panel.classList.toggle('active', panel.id === target));
    });
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  renderFilterButtons();
  renderVideos();
  renderChannelVideos();
  renderGuitarChannelVideos();
  renderBassChannelVideos();
  renderDrumChannelVideos();
  setupTabs();
  await loadBassChannelVideos();
});
