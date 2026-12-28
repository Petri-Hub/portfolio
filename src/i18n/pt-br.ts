import type { Strings } from '@/types/i18n.types'

export const ptBr: Strings = {
  site: {
    name: 'Fernando Petri',
    ogImageAlt:
      'A primeira página do petri.zip na tela de um pequeno aparelho: Fernando Petri, desenvolvedor de software full-stack há mais de 4 anos, os dois últimos em fintech.',
  },
  home: {
    live: {
      server: 'Meu servidor',
      coding: 'Código, 30 dias',
      github: 'GitHub, 1 ano',
      commits: '{count} commits',
    },
    activity: {
      title: 'Atividade',
      coding: 'Tempo de código',
      codingText:
        'Eu registro minhas horas de código. Meus editores e terminais avisam o Wakapi, um contador que roda no meu servidor de casa, e nos últimos 30 dias ele contou {time}.',
      codingChart: 'Tempo de código por dia nos últimos 30 dias',
      languages: 'Linguagens, últimos 30 dias',
      github: 'GitHub',
      githubText:
        '{count} contribuições no último ano, em {days} dias diferentes. O mais movimentado foi {date}, com {most}.',
      changes: 'Mudanças neste site',
    },
    screens: {
      portal: {
        week: 'O que entregar esta semana?',
        absences: 'Ainda posso faltar?',
        degree: 'Quando eu me formo?',
      },
    },
    contactLabel: 'Como falar comigo',
    search: 'Buscar',
    theme: 'Dia ou noite',
    projectPage: 'página do projeto',
    jobs: {
      globals: [
        'A Globals é uma fintech, e a parte bancária era toda nova para mim quando entrei. Outras empresas oferecem os produtos dela aos próprios clientes, com a marca delas: banking as a service e antecipação de recebíveis, que é receber antes o que os clientes ainda devem.',
        'Trabalhei em praticamente todas as partes: o backend, a web, os apps mobile, a infraestrutura e as conversas antes e depois do código.',
      ],
      allinsys: [
        'Meu primeiro emprego como dev. A Allinsys é uma consultoria de software brasileira, e o sistema principal dela é um ERP, o tipo de sistema que uma empresa usa para cuidar do negócio inteiro. Outros devs montavam as telas dele escrevendo JSON, em cima da plataforma em que eu trabalhava.',
        'O que eu fazia era usado por esses devs, e também pelos clientes do outro lado da tela. Quase tudo era código legado, em JavaScript, jQuery, SCSS e PHP.',
      ],
    },
    jobGroups: { built: 'O que eu construí', running: 'Mantendo no ar', beyond: 'Além do código' },
    parts: {
      services: {
        title: 'A plataforma bancária',
        text: 'Um sistema legado de 37 microsserviços em Java e Quarkus. No começo era difícil até saber qual serviço fazia o quê. Com o tempo aprendi o sistema inteiro, e por um período só eu cuidava dos serviços e da infraestrutura. Também juntei 28 deles em um repositório só, então uma mudança não significa mais 28 lugares para versionar e publicar.',
      },
      providers: {
        title: 'Provedores bancários e de crédito',
        text: 'Integrei quatro deles de ponta a ponta, com APIs REST e webhooks: PIX, boleto, TED, verificação de identidade de novos clientes (KYC), cartão pré-pago e cédula de crédito bancário (CCB). O mesmo pagamento não pode acontecer duas vezes e toda operação precisa ser rastreável, então boa parte desse trabalho foi idempotência, conciliação e trilha de auditoria.',
      },
      anticipation: {
        title: 'Antecipação de recebíveis',
        text: 'Uma plataforma em que trabalhei desde o primeiro commit. É uma API orientada a eventos em Java e Quarkus, com um back office, uma CLI de operação e apps web e mobile para os usuários.',
      },
      whitelabel: {
        title: 'Apps mobile e web',
        text: 'Havia um app legado em React Native e um internet banking em Next.js, cada um com uma branch por cliente. Transformei cada um em uma base de código só, e uma correção para quatro clientes passou de umas seis horas para um deploy. Também fiz funcionalidades neles, como o fluxo inteiro de TED, e publiquei as atualizações na App Store e no Google Play.',
      },
      incidents: {
        title: 'Incidentes e observabilidade',
        text: 'Quando algo quebrava em produção, eu ia para o Grafana: logs no Loki, traces no Tempo e métricas do Prometheus. Tinha que descobrir se a causa era nossa ou de um provedor, avisar quem precisava saber e corrigir o que era do nosso lado. Também acompanhava as métricas da infraestrutura como um todo.',
      },
      infrastructure: {
        title: 'Infraestrutura e releases',
        text: 'Kubernetes na AWS (EKS), com Argo CD e Terraform. Eu cuidava do build das imagens, dos deploys e dos rolling updates, e de serviços como S3, ElastiCache e Secrets Manager. Também redimensionei a produção serviço por serviço, porque ela era maior do que precisava, e nada ficou mais lento.',
      },
      tests: {
        title: 'Testes automatizados',
        text: 'Testes unitários e de integração com JUnit e Mockito, testes de API com RestAssured, testes de interface com Cypress e Maestro, e testes de carga com K6.',
      },
      refinement: {
        title: 'Refinamento técnico',
        text: 'Antes de alguém começar a programar, eu escrevia o que precisava ser feito: decisões de arquitetura, casos de uso, contratos, regras de negócio, critérios de aceite e casos de teste. Outros devs trabalhavam a partir desses planos.',
      },
      meetings: {
        title: 'Reuniões e stakeholders',
        text: 'Participei de reuniões com o time de produto, o comercial, os provedores e outros stakeholders, para entender o que eles precisavam e dizer o que era possível.',
      },
      agents: {
        title: 'Agentes de IA',
        text: 'Fui uma das primeiras pessoas do time a usar MCP e subagentes. Com o tempo, montei agentes para planejar, escrever, revisar e testar código, para mapear as telas de um app e para investigar incidentes no Grafana. Uma pessoa sempre aprovava o plano e revisava o que saía, e alguns colegas também usaram.',
      },
      talks: {
        title: 'Revisar e ensinar',
        text: 'Revisei código todos os dias, fiz o onboarding de devs juniores e ajudei um colega a passar de monitoramento para desenvolvimento. Também dei palestras internas sobre idempotência, engenharia de prompt, AWS com Terraform e como o MCP funciona, e uma sobre testes automatizados para outra empresa.',
      },
      erp: {
        title: 'A plataforma do ERP',
        text: 'Tudo precisava ser configurável, até um único campo de formulário, porque cada cliente precisava de uma coisa diferente. Refiz a maior parte do layout, criei temas e suporte a várias janelas ao mesmo tempo, e deixei módulos lentos mais rápidos. Também reescrevi o tratamento de erros, então uma tela quebrada diz se o problema está no código ou na configuração.',
      },
      components: {
        title: 'Componentes',
        text: 'Tabelas, formulários, editores de texto, mapas com o Google Maps e um explorador de arquivos para o S3. Outros devs configuravam cada um para o cliente deles, sem mexer no código.',
      },
      email: {
        title: 'Editor de e-mail',
        text: 'Um editor de arrastar e soltar para montar templates de e-mail inteiros, um pouco como o Canva. Apps de e-mail aceitam muito pouco CSS, então todo estilo tinha que ser inline. Ele também tinha um linter que dava uma nota para o e-mail antes do envio.',
      },
      configurator: {
        title: 'Configurador de produtos',
        text: 'Outro sistema, em que você monta um produto passo a passo e cada escolha muda as próximas. Peguei ele cheio de bugs e refatorei tudo. Montar um produto passou de uns 20 segundos para 11 milissegundos. Ele também passou a registrar cada ação, então eu conseguia repetir um bug em vez de adivinhar o que a pessoa tinha clicado.',
      },
      documentation: {
        title: 'Documentação',
        text: 'Fiz um motor de documentação. Você descreve um componente em JSON, e ele gera a wiki, a tipagem e os exemplos.',
      },
      github: {
        title: 'GitHub',
        text: 'A empresa não tinha controle de versão. Montei a organização no GitHub junto com o CEO e levei o código para lá: times, acessos, CI/CD no GitHub Actions e o modelo de branches.',
      },
    },
    projects: {
      lab: {
        text: 'Peguei um notebook velho e transformei no meu servidor de casa. Ele roda meus servidores de jogo, backups, ferramentas do dia a dia e agentes de IA.',
        more: [
          'Começou porque eu e meus amigos queríamos jogar Satisfactory, um jogo de fábrica. Éramos mais de sete, e o servidor tinha que ficar ligado dia e noite. Hoje também cuida da automação de casa, tem um leitor de mangá e registra meu tempo de código.',
          'Cuido de tudo nele como código, com Terraform e Docker Compose, e o GitHub Actions confere cada mudança. Não tenho acesso ao meu roteador, então a entrada fica por conta do Tailscale e dos túneis da Cloudflare, e o NGINX leva cada endereço ao serviço certo. Os backups são feitos com Restic, que só guarda o que mudou.',
        ],
      },
      pepper: {
        text: 'Minha assistente de IA. Eu falo com ela pelo chat, e ela cuida dos meus lembretes, e-mail e agenda, dia e noite.',
        more: [
          'Ela roda no meu homelab, em um framework de agentes chamado Hermes, e abre pull requests com a própria conta no GitHub.',
          'Também tenho um segundo agente, o Lemon, que ajuda meus amigos a programar um jogo de Roblox pelo Discord. Cada um tem o seu trabalho e as suas conexões, e o repositório mostra como eles são configurados.',
        ],
      },
      plog: {
        text: 'Meu blog, o PLOG. Escrevo sobre o que estou estudando enquanto aprendo, em português e inglês.',
        more: [
          'Os posts são sobre fundamentos, arquitetura de software, sistemas distribuídos e experimentos, com uma opinião aqui e ali.',
          'É um site estático. O Astro transforma os posts em páginas, e só a busca usa Preact. Este site usa a mesma base.',
        ],
      },
      demiurge: {
        text: 'Fiz um agente de IA que escreve as instruções de outros agentes. Ele roda no Claude Code.',
        more: [
          'É tudo Markdown puro: prompts, skills, planos e handoffs. Um agente projeta os outros e as etapas de revisão que eles seguem, incluindo o que fazer quando uma etapa falha e quando parar.',
          'É público, com licença MIT.',
        ],
      },
      'fam-mcp': {
        text: 'O portal da minha faculdade não tem API, então fiz um servidor que deixa assistentes de IA lerem minhas notas, faltas e provas.',
        more: [
          'É um servidor MCP, que é como assistentes de IA se conectam a outros sistemas. Ele entra no portal como eu e devolve os dados estruturados. São 21 ferramentas, todas só de leitura.',
          'Está publicado no PyPI.',
        ],
      },
      'roblox-with-swe': {
        text: 'Um jogo de Roblox que estou fazendo com meus amigos. Cuido dele como um projeto de software, com controle de versão, testes e releases.',
        more: [
          'Os places ficam em controle de versão, com lint, testes automatizados, Git Flow e releases em staging e produção, tudo no Linux.',
          'Meus amigos não precisam escrever código. Eles pedem uma mudança no Discord, e o Lemon, um dos meus agentes, escreve e abre um pull request.',
        ],
      },
    },
    about: {
      paragraphs: [
        'Gosto de criar coisas desde criança. Lá pelos 12, 14 anos eu já editava vídeo, tinha canal no YouTube e fazia uns jogos dentro de outros jogos. Foi nessa época também que aprendi inglês, jogando online com gente de fora.',
        'Conheci a programação no ensino médio, em um curso técnico, e gostei. Era mais um jeito de criar coisas, e dava para fazer muito mais com ele.',
        'Meu primeiro emprego foi fazendo as peças que outros devs usavam para montar sistemas inteiros. Depois fui para pagamentos, onde a parte bancária era toda nova para mim, e aprendi construindo.',
        'O que eu mais gosto em software é que dá para criar quase qualquer coisa, do equipamento usado em uma cirurgia até o jogo que você abre para relaxar com os amigos.',
        'Provavelmente vou programar até morrer. Mesmo rico, eu ia continuar fazendo jogos, testando alguma besteira ou ajudando minha família.',
      ],
      life: {
        title: 'Fora do trabalho',
        text: 'Gosto de vôlei, jogos indie e puzzles de ARG, que são mistérios que as pessoas resolvem juntas pela internet. Um dia quero lançar um jogo meu.',
      },
      education: 'Formação',
    },
    contactNote: 'Costumo responder em até um dia, em português ou inglês.',
    docs: {
      rootLabel: 'docs',
      back: 'Voltar',
      toTop: 'Topo',
      openMenu: 'Menu',
      closeMenu: 'Fechar',
      tocLabel: 'Navegação da página',
      sectionLabels: {
        overview: 'Introdução',
        changelog: 'Experiência',
        projects: 'Projetos',
        homelab: 'Homelab',
        agents: 'Agentes de IA',
        activity: 'Atividade',
        about: 'Sobre',
        technologies: 'Stack',
      },
      routes: {
        changelog: 'Os lugares em que trabalhei, e o que fiz em cada um.',
        projects: 'Coisas que fiz porque eu quis, ou porque eu precisava.',
        homelab: 'Um notebook velho meu que virou servidor.',
        agents: 'Conheça a Pepper e o Lemon, e as ferramentas que fiz para agentes.',
        activity: 'Quanto eu tenho programado ultimamente.',
        about: 'Como eu comecei, do que eu gosto e o que estudei.',
        technologies: 'O que eu uso para construir as coisas, e onde usei cada uma.',
      },
      faces: {
        server: 'serviços no ar',
        services: 'serviços em casa',
        agents: 'horas de código, somando os dois',
        agentCount: 'agentes de IA',
        years: 'anos como dev',
        projects: 'projetos no GitHub',
        mainProjects: 'principais',
        period: 'últimos 30 dias',
        hours: 'de código',
        hello: 'OI',
        studies: 'meus estudos, ano a ano',
        technologies: 'tecnologias',
        leastUsed: 'menos usadas',
        mostUsed: 'mais usadas',
      },
      now: 'Agora',
      clockLabel: 'São Paulo',
      welcome: 'BOAS-VINDAS',
      pagerLabel: 'Página anterior e próxima',
      groupLabels: {
        sections: 'Seções',
        elsewhere: 'Outras páginas',
      },
      newestFirst: 'Mais recente primeiro',
      copyEmail: 'Copiar',
      emailCopied: 'E-mail copiado',
      copyFailed: 'Não foi possível copiar o e-mail',
      checksSummary: '{up}/{total} no ar',
      unavailable: 'Fonte indisponível no momento.',
      activeDaysLabel: 'Dias ativos',
      longestStreakLabel: 'Maior sequência',
      busiestDayLabel: 'Dia mais ativo',
      daysUnit: 'dias',
      contributionsUnit: 'contribuições',
      portalLabel: 'Portal da faculdade',
      latestPostLabel: 'Último post',
      noPostsLabel: 'Nenhum post disponível agora.',
      noCommitsLabel: 'Nenhum commit público ainda.',
      dayModeLabel: 'Alternar entre dia e noite: dia',
      nightModeLabel: 'Alternar entre dia e noite: noite',
      moreDetails: 'Mais detalhes',
      sceneTools: {
        mail: 'Gmail',
        calendar: 'Agenda',
        drive: 'Drive',
        reminders: 'Lembretes',
        research: 'Pesquisa',
        pulls: 'PRs',
        discord: 'Discord',
        roblox: 'Roblox',
        luau: 'Luau',
        models: 'Modelos',
        tests: 'Testes',
        grades: 'Notas',
        absences: 'Faltas',
        exams: 'Provas',
        tasks: 'Entregas',
        classes: 'Aulas',
        invoices: 'Boletos',
        agents: 'Agentes',
        prompts: 'Prompts',
        skills: 'Skills',
        plans: 'Planos',
        handoffs: 'Handoffs',
        reviews: 'Revisões',
      },
      writtenAgents: {
        architect: 'Planeja o trabalho',
        executor: 'Escreve o código',
        'executor-test-reviewer': 'Revisa os testes',
      },
    },
  },
  pages: {
    languageSwitch: 'Idioma',
    apps: {
      title: 'Apps',
      lead: 'Umas páginas menores, e uns brinquedos que eu fiz.',
      items: {
        resume: { title: 'Currículo', text: 'Uma página, pronta para imprimir.' },
        contact: { title: 'Contato', text: 'Escreva uma mensagem para mim.' },
        blog: { title: 'Blog', text: 'O que escrevo enquanto estudo.' },
        repositories: { title: 'Todos os projetos', text: 'Tudo que está no meu GitHub.' },
        terminal: { title: 'Terminal', text: 'O mesmo site, digitando.' },
        trash: { title: 'Lixeira', text: 'O que eu larguei, e por quê.' },
        crow: { title: 'Corvo', text: 'Veja ele pousar de novo.' },
      },
      shortcut: 'abre de qualquer página',
    },
    homelab: {
      title: 'Homelab',
      lead: 'Este é um notebook velho meu que virou servidor. Uso para as minhas ferramentas, meus agentes de IA, meus backups e alguns servidores de jogo para os meus amigos.',
      description:
        'O servidor doméstico de Fernando Petri: o que roda nele, como se chega nele e o status ao vivo.',
      facts: {
        up: { label: 'Serviços no ar', note: 'um para cada serviço' },
        uptime: { label: 'No ar, 30 dias', note: 'cada serviço, 99 a 100%' },
        checks: { label: 'Verificação', note: 'as últimas 50' },
        backups: { label: 'Backup', note: '72 por dia, até agora' },
      },
      checksEvery: 'a cada minuto',
      backupsEvery: 'a cada 20 min',
      mapHeading: 'Como tudo se encaixa',
      doors: {
        internet: {
          from: 'Da internet',
          text: 'O que é privado pede um código por e-mail.',
          through: 'Túnel da Cloudflare',
        },
        devices: {
          from: 'Dos meus aparelhos',
          text: 'Os meus e alguns de amigos, em uma rede privada.',
          through: 'Tailscale',
        },
      },
      roles: {
        agents: 'Agentes de IA',
        tools: 'Dia a dia',
        network: 'Rede e backups',
        monitoring: 'Monitoramento',
      },
      machine: 'O notebook',
      machineSpec: '8 núcleos, 16 GB, Ubuntu',
      replyChart: 'Tempo de resposta, últimas 24 horas',
      replyPeak: 'maior: {value} ms',
      uptimeUnit: 'no ar em 30 dias',
      replyUnit: 'para responder, em média',
      howHeading: 'Como eu cuido dele',
      how: [
        {
          title: 'Como código',
          text: 'Descrevo a rede no Terraform e os serviços no Docker Compose, e o GitHub Actions confere cada mudança que eu faço.',
        },
        {
          title: 'Sem portas abertas',
          text: 'Não tenho acesso ao meu roteador, então tudo entra por um túnel ou por uma rede privada.',
        },
        {
          title: 'Com pouca memória',
          text: 'O notebook só tem 16 GB, então dei um limite para cada container. A maioria usa menos de 64 MB.',
        },
      ],
      commitsLabel: 'Commits desde o primeiro dia',
    },
    agents: {
      title: 'Agentes de IA',
      lead: 'Tenho dois agentes de IA morando no meu servidor de casa, e eles me respondem a qualquer hora. Cada um tem o seu trabalho, as suas ferramentas e a sua conta no GitHub.',
      description:
        'Pepper e Lemon, os agentes de IA de Fernando Petri, e as ferramentas que ele fez para agentes.',
      items: {
        pepper: {
          role: 'Minha assistente',
          asked: ['Telegram', 'Discord'],
          works: ['E-mail', 'Agenda', 'Lembretes', 'Pesquisa', 'Pull requests'],
          more: 'como ela é configurada',
        },
        lemon: {
          role: 'Faz um jogo de Roblox com meus amigos',
          asked: ['Discord'],
          works: ['Roblox Studio', 'Código do jogo', 'Modelos 3D', 'Pull requests'],
          more: 'o jogo em que ele trabalha',
        },
      },
      askedLabel: 'Recebe por',
      worksLabel: 'Trabalha com',
      codingUnit: 'de código',
      chart: 'Horas de código por semana',
      pullRequests: '{opened} pull requests públicos, {merged} aceitos',
      latest: 'Últimos trabalhos públicos',
      toolsHeading: 'Ferramentas que fiz para agentes',
      toolsText:
        'Servidores MCP, plugins e skills que venho fazendo. É tudo público, e as descrições vêm do GitHub, em inglês.',
      workHeading: 'No trabalho',
      workText:
        'Montei fluxos de agentes para estas quatro etapas, e meus colegas também usaram. Uma pessoa sempre revisava o que saía.',
      workSteps: ['Refinamento', 'Implementação', 'Code review', 'Incidentes'],
      workReview: 'uma pessoa revisa',
      workLink: 'o emprego',
    },
    repositories: {
      title: 'Todos os projetos',
      lead: 'Isto é tudo que eu tenho público no GitHub, {count} repositórios. As descrições vêm de lá, em inglês.',
      description:
        'Todos os repositórios públicos de Fernando Petri, com a linguagem e a história de cada um.',
      filterLabel: 'Filtrar por linguagem',
      all: 'Todas',
      nameColumn: 'Projeto',
      timeColumn: 'Do primeiro dia à última mudança',
      shownFirst: 'Um dos seis que mostro primeiro',
      moreHeading: 'Mais do meu GitHub (descrições em inglês)',
      seeAll: 'Ver os {count} projetos',
      openSource: {
        heading: 'Open source',
        lead: 'Às vezes eu contribuo com projetos open source. Estes são alguns deles:',
        project: 'Projeto',
        opened: 'O que eu abri',
        state: 'Estado',
        date: 'Data',
        states: { open: 'aberto', merged: 'aceito', closed: 'fechado' },
      },
    },
    project: {
      commitsChart: 'Commits, do primeiro dia à última mudança',
      languages: 'Linguagens',
      started: 'Começou',
      lastChange: 'Última mudança',
      commits: 'Commits',
      stars: 'Estrelas',
      website: 'site',
      liveHomelab: 'veja funcionando',
      liveAgents: 'conheça os agentes',
      readme: 'README, do GitHub, em inglês',
      readMore: 'Ler o resto',
    },
    contact: {
      lead: 'Pode me escrever sobre trabalho, um projeto ou algo que você viu aqui. Costumo responder em até um dia, em português ou inglês.',
      timeHeading: 'Meu horário e o seu',
      mine: 'Eu',
      yours: 'Você',
      same: 'Estamos no mesmo fuso.',
      ahead: 'Você está {hours} h à minha frente.',
      behind: 'Você está {hours} h atrás de mim.',
    },
    blog: {
      lead: 'Escrevo sobre o que estou estudando enquanto aprendo. Todo post sai em português e inglês.',
      read: 'ler no blog',
      feeds: 'RSS',
    },
    trash: {
      lead: 'Coisas que larguei, por quê, e o que ficou de cada uma.',
      stayed: 'O que ficou',
    },
    experience: {
      servicesTitle: '37 microsserviços',
      services: '28 foram para um repositório só. Por um tempo, só eu cuidava dos 37.',
      servicesNote: '28 de 37 microsserviços foram para um repositório só',
      fix: 'Uma correção para quatro clientes',
      fixBefore: 'cerca de 6 horas, uma branch para cada',
      fixAfter: 'um deploy',
      assembly: 'Montar um produto',
      assemblyBefore: 'antes, cerca de 20 segundos',
      assemblyAfter: 'depois, 11 milissegundos',
    },
    stack: {
      lead: 'Estas são as linguagens e ferramentas com que eu trabalho. Escolha uma e eu mostro onde usei.',
      atWork: 'No trabalho',
      inProjects: 'Nos meus projetos',
      otherProjects: 'Projetos menores',
    },
    activity: {
      weeks: 'Horas por semana',
      most: 'maior: {value}',
      weekdays: 'Por dia da semana, em média',
      weekdaysText: 'Média por dia, desde que comecei a contar.',
      legend: 'Cada quadrado é um dia. Quanto maior, mais coisa eu fiz.',
    },
  },
  errors: {
    404: {
      title: 'Página não encontrada',
      heading: 'Esta página não existe',
      description:
        'O endereço pode estar errado, ou a página mudou de lugar com a reforma do site.',
      back: 'Voltar para o início',
    },
    500: {
      title: 'Erro no servidor',
      heading: 'Algo deu errado',
      description:
        'Não foi possível carregar a página. Tente novamente em instantes ou volte para o início.',
      back: 'Voltar para o início',
    },
  },
  desktop: {
    skipToContent: 'Ir para o conteúdo',
    dismissToast: 'Dispensar',
    status: {
      searchShortcut: 'Ctrl K',
    },
    palette: {
      dialogLabel: 'Paleta de comandos',
      placeholder: 'Busque uma página, um projeto ou uma tecnologia',
      emptyState: 'Nada encontrado. Tente "lab", "java" ou "lixeira".',
      moveHint: 'mover',
      openHint: 'abrir',
      shortcutHint: 'Ctrl K ou / em qualquer lugar',
      groups: {
        windows: 'Páginas',
        projects: 'Projetos',
        experience: 'Experiência',
        stack: 'Stack',
        trash: 'Lixeira',
        actions: 'Ações',
        links: 'Links',
      },
      actions: {
        copyEmail: 'Copiar endereço de e-mail',
        switchToDay: 'Mudar para o dia',
        switchToNight: 'Mudar para a noite',
        closeWindow: 'Fechar janela',
        openPrefix: 'Abrir',
      },
      keywords: {
        copyEmail: 'email e-mail contato mail contact',
        switchToDay: 'tema claro modo claro theme light mode',
        switchToNight: 'tema escuro modo escuro theme dark mode',
        closeWindow: 'voltar área de trabalho back desktop',
      },
    },
    greetings: {
      morning: 'Bom dia,',
      afternoon: 'Boa tarde,',
      evening: 'Boa noite,',
      late: 'Acordado até tarde? Então,',
    },
  },
  apps: {
    about: {
      label: 'Sobre',
    },
    contact: {
      label: 'Contato',
    },
    resume: {
      label: 'Currículo',
    },
  },
  readme: {
    title: 'Desenvolvedor de software',
    description:
      'Desenvolvedor de software há mais de 4 anos, os últimos dois em fintech. Fullstack, infraestrutura, agentes de IA e homelab.',
    role: 'Desenvolvedor de software full-stack há mais de 4 anos, os dois últimos em fintech.',
    tldr: [
      'Uso IA a fundo em ambientes de muita autonomia, entregando código de ponta a ponta.',
      'Fora do trabalho, mexo no meu homelab, escrevo um blog e estudo o que me der curiosidade.',
    ],
    greetingSuffix: 'eu sou',
    sheet: {
      work: 'Trabalho',
      studies: 'Estudos',
      stack: 'Stack',
      home: 'Onde moro',
      languages: 'Idiomas',
    },
    home: 'Brasil, UTC-3',
    languages: 'Português e inglês (C1)',
    tech: ['Java e Quarkus', 'TypeScript e React', 'AWS e Kubernetes'],
    whyHeading: 'Por que você pode gostar de mim',
    aroundHeading: 'Dê uma olhada por aí',
    contactAction: 'Fale comigo',
    writeAction: 'Enviar mensagem',
    traits: {
      fintech: {
        title: 'Fintech',
        text: 'Dois anos em bancos e crédito, onde erro custa caro e regulação e segurança são rígidas.',
        steps: ['PIX', 'Boleto', 'TED', 'Cartão pré-pago', 'Cédula de crédito'],
        link: 'o trabalho em fintech',
      },
      ai: {
        title: 'Construo com IA',
        text: 'Uso IA desde 2022, do autocomplete do Copilot a agentes 24/7 e uma fábrica de software no trabalho.',
        steps: ['Copilot, 2022', 'Cursor', 'OpenCode', 'Claude Code', 'Meus próprios agentes'],
        link: 'conheça os agentes',
      },
      ownership: {
        title: 'Ownership',
        text: 'Levo o trabalho da ideia até a produção e o mantenho funcionando, às vezes sozinho.',
        steps: ['A ideia', 'Backend', 'Telas', 'Infraestrutura', 'O que quebrar depois'],
        link: 'emprego por emprego',
      },
    },
  },
  resume: {
    title: 'Currículo',
    description:
      'Currículo de uma página, para imprimir, de Fernando Petri, desenvolvedor de software.',
    printAction: 'Imprimir',
    downloadAction: 'Baixar PDF',
    role: 'Desenvolvedor de Software | Backend e Full-Stack',
    locationLine: 'Nova Odessa, SP (região de Campinas) | Presencial, híbrido ou remoto',
    contactLine:
      'fernando.petri01@gmail.com | linkedin.com/in/fernando-petri | github.com/Petri-Hub | petri.zip',
    summary:
      'Desenvolvedor de software com quatro anos em produção, os dois últimos em sistemas bancários e de pagamento. Back-end em Java e Quarkus, front-end em TypeScript com Next.js e React Native, entregues em Kubernetes na AWS. Trabalho com agentes de IA no dia a dia, com revisão humana sobre o que produzem.',
    stackLabel: 'Stack',
    languagesText: 'Português (nativo), Inglês (avançado, C1)',
    headings: {
      summary: 'Resumo',
      skills: 'Competências Técnicas',
      experience: 'Experiência Profissional',
      projects: 'Projetos',
      education: 'Formação Acadêmica',
      languages: 'Idiomas',
    },
    skills: [
      { label: 'Linguagens', items: 'Java, TypeScript, JavaScript, Python, SQL' },
      {
        label: 'Back-end',
        items: 'Quarkus, Node.js, NestJS, APIs REST, webhooks, event-driven, microsserviços',
      },
      { label: 'Front-end', items: 'React, Next.js, React Native' },
      { label: 'Dados', items: 'PostgreSQL, MongoDB, Redis, OpenSearch' },
      {
        label: 'Cloud e DevOps',
        items: 'AWS, Kubernetes, Docker, Argo CD, Terraform, GitHub Actions, CI/CD',
      },
      {
        label: 'Segurança e observabilidade',
        items: 'Keycloak, OAuth2, OIDC, Grafana, Prometheus, Loki, Tempo',
      },
      {
        label: 'Engenharia com IA',
        items: 'Claude Code, MCP, fluxos de agentes de IA, human-in-the-loop',
      },
    ],
    jobs: [
      {
        organization: 'Globals',
        role: 'Desenvolvedor de Software',
        location: 'Americana, SP',
        when: '11/2024 - Atual',
        scope:
          'Fintech com dois produtos de pagamento whitelabel e multi-tenant, banking as a service e antecipação de recebíveis. Conduzi funcionalidades da demanda à produção, passando por arquitetura, implementação, QA e release.',
        points: [
          'Integrei quatro provedores bancários e de crédito de ponta a ponta, via APIs REST e webhooks: PIX, boleto, TED, onboarding com KYC, cartão pré-pago e CCB, com idempotência, conciliação e trilha de auditoria.',
          'Construí do primeiro commit a plataforma de antecipação de recebíveis: API event-driven em Java e Quarkus com compilação AOT, backoffice, CLI operacional e Keycloak (OAuth2, OIDC) como código em Terraform.',
          'Transformei um app React Native e um internet banking em Next.js, de uma branch por cliente, numa base whitelabel única. Corrigir algo para quatro clientes passou de cerca de seis horas para um deploy.',
          'Mantive 37 microsserviços Java e Quarkus em Kubernetes (EKS) com Argo CD e Terraform, parte do tempo como único engenheiro neles, e consolidei 28 deles em um monorepo.',
          'Construí fluxos de agentes de IA para refinamento técnico, implementação, code review e investigação de incidentes sobre logs e traces, com revisão humana (human-in-the-loop), usados por mim e por colegas.',
          'Dei palestras internas sobre idempotência, internals do MCP e prompt engineering, e fiz onboarding de juniores.',
        ],
        stack:
          'Java, Quarkus, TypeScript, Next.js, React Native, Expo, Node.js, NestJS, PostgreSQL, MongoDB, Redis, OpenSearch, Keycloak, Flyway, Docker, Kubernetes, Argo CD, Terraform, AWS, Grafana, Prometheus, Loki, Tempo',
      },
      {
        organization: 'Allinsys',
        role: 'Desenvolvedor de Software',
        location: 'Remoto',
        when: '07/2022 - 10/2024',
        scope:
          'Consultoria de software com uma plataforma low-code em JavaScript sobre a qual outros desenvolvedores montavam ERPs inteiros em JSON.',
        points: [
          'Construí a camada de componentes que esses desenvolvedores consumiam: tabelas, formulários, mapas, editores de texto e explorador de arquivos, cada um configurável por cliente até um único input de formulário.',
          'Montei com o CEO a organização da empresa no GitHub, numa empresa sem controle de versão: times, gestão de acesso, CI/CD no GitHub Actions e modelo de branch.',
          'Refatorei um configurador de produtos com regras de compatibilidade em cascata. Eliminei a iteração fatorial e a montagem caiu de 20 segundos para 11 milissegundos.',
        ],
      },
    ],
    projects: [
      {
        name: 'fam-mcp',
        stack: 'Python, FastMCP',
        description:
          'Servidor MCP com 21 ferramentas somente leitura que transforma um portal universitário sem API em dados estruturados para assistentes de IA. Publicado no PyPI.',
      },
      {
        name: 'lab',
        stack: 'Terraform, Docker Compose',
        description:
          'Homelab num notebook, declarado como código: túnel Cloudflare com acesso por código de uso único, proxy reverso NGINX, backup deduplicado com Restic e validação de Terraform no GitHub Actions.',
      },
      {
        name: 'demiurge',
        stack: 'Claude Code, Markdown',
        description:
          'Harness público em que um agente projeta outros agentes e os fluxos de revisão que eles seguem: fases, caminhos de falha e condições de saída. Licença MIT.',
      },
    ],
    education: [
      {
        detail: 'Bacharelado em Ciência da Computação, Faculdade de Americana (FAM)',
        when: 'Previsão: jun/2028',
      },
      {
        detail: 'Técnico em Desenvolvimento de Sistemas, ETEC Polivalente de Americana',
        when: '2019 - 2021',
      },
      {
        detail: 'Medalha de Prata, Olimpíada Brasileira de Física das Escolas Públicas (OBFEP)',
        when: '2018',
      },
    ],
  },
  experience: {
    title: 'Experiência',
    description: 'Quatro anos em produção, entre pagamentos em fintech e uma plataforma low-code.',
    timeline: {
      now: 'agora',
    },
    jobs: {
      globals: {
        title: 'Desenvolvedor de Software',
        when: 'nov. 2024 até agora',
        description:
          'Uma fintech. Produtos multi-tenant e whitelabel que outras empresas oferecem aos próprios clientes: banking as a service e antecipação de recebíveis.',
        points: [
          'Mantive mais de 30 microsserviços (Java / Quarkus) no ar, parte desse tempo como a única pessoa neles e na infra.',
          'Integrei 4 provedores bancários e de crédito de ponta a ponta: webhooks, PIX e boleto, transferências, onboarding com KYC, emissão de cartão pré-pago.',
          'Construí a plataforma de antecipação de recebíveis (receber antes o que os clientes ainda devem) desde o primeiro commit: emissão de CCB, módulos, funcionalidades, testes.',
          'Transformei um app React Native e um internet banking em Next.js, que tinham uma branch por cliente, em um whitelabel de verdade. Uma correção para 4 clientes: ~6 horas -> 1 deploy.',
          'Reuni 28 microsserviços em um monorepo e refiz a configuração do Argo CD. Uma mudança deixou de significar 28 repositórios para versionar, publicar e manter em sincronia.',
        ],
      },
      allinsys: {
        title: 'Desenvolvedor de Software, remoto',
        when: 'jul. 2022 a out. 2024',
        description:
          'Consultoria de software brasileira, remoto. Uma plataforma low-code: outros devs montavam ERPs (sistemas empresariais) inteiros em JSON, em cima do que eu construí.',
        points: [
          'Refatorei um configurador de produtos com regras de compatibilidade em cascata: de ~20 segundos para ~11 ms para montar um produto.',
          'Montei a organização da empresa no GitHub junto com o CEO e movi o código para lá: times, gestão de acessos, CI/CD no GitHub Actions, modelo de branches.',
          'Construí um motor de documentação: documente um componente em JSON e saem a wiki, a tipagem e os exemplos.',
          'Construí a camada de componentes que esses devs usavam e um novo tratamento de erros: uma tela quebrada diz se a culpa é do código ou da configuração.',
        ],
      },
    },
    education: {
      fam: {
        what: 'Ciência da Computação',
        shortLabel: 'Ciência da Computação',
        where: 'Faculdade de Americana (FAM)',
        when: '2024 a 2028',
      },
      etec: {
        what: 'Desenvolvimento de sistemas, curso técnico',
        shortLabel: 'ETEC',
        where: 'ETEC Polivalente de Americana, junto com o ensino médio',
        when: '2019 a 2021',
      },
      alura: {
        what: 'Alura',
        shortLabel: 'Alura',
        where: 'Educação continuada: 3 formações, 54 cursos',
        when: 'desde 2021',
      },
      olympiads: {
        what: 'Olimpíadas',
        shortLabel: 'Olimpíadas',
        where:
          'Prata na Olimpíada Brasileira de Física das Escolas Públicas (OBFEP), 2018. Bronze na OBMEP, 2015.',
        when: '2015 a 2018',
      },
    },
  },
  projects: {
    title: 'Projetos',
    lead: 'Estes são os projetos de que eu mais gosto, os mais recentes e os que fiz com mais cuidado. Tem mais no final da página.',
    description:
      'Projetos paralelos feitos fora do trabalho: homelab, agentes de IA, blog e ferramentas open source.',
    allRepositoriesLabel: 'Todos os projetos',
    noReadme: 'Este ainda não tem README.',
    readmeFallback: 'Não foi possível carregar o README.',
    readOnGithub: 'leia no GitHub',
    linkLabels: {
      repository: 'repositório',
      status: 'página de status',
      blog: 'blog',
      pypi: 'pypi',
      play: 'jogar',
    },
    items: {
      lab: {
        name: 'Homelab',
        summary: 'Meu servidor em casa: um notebook velho, gerenciado inteiramente como código.',
        text: 'Começou como um servidor de Satisfactory (jogo de fábrica) 24/7 para mais de 7 de nós. Hoje roda servidores de jogo, backups, ferramentas do dia a dia e meus agentes de IA, em Terraform + Docker Compose. Sem acesso ao meu roteador, então Tailscale + túneis da Cloudflare cuidam da entrada.',
      },
      pepper: {
        name: 'Pepper',
        summary: 'A casa dos meus agentes Hermes 24/7, no meu homelab.',
        text: 'Cada agente tem o seu trabalho e as suas conexões. A Pepper é a principal: lembretes, e-mail e agenda, e ela abre pull requests.',
      },
      plog: {
        name: 'Blog',
        summary: 'Meu blog, em português + inglês.',
        text: 'O que estou estudando e testando, escrito enquanto aprendo: fundamentos, arquitetura, sistemas distribuídos, experimentos, algumas opiniões. O Astro transforma os posts em páginas estáticas.',
      },
      demiurge: {
        name: 'Demiurge',
        summary: 'Meu meta-harness: um agente que escreve as instruções de outros agentes.',
        text: 'Um harness do Claude Code em Markdown puro: prompts, skills, planos e handoffs. Público, com licença MIT.',
      },
      'fam-mcp': {
        name: 'MCP da faculdade',
        summary: 'O portal da minha faculdade não tem API, então fiz um MCP para ele.',
        text: 'Um servidor MCP: ele entra como eu e entrega a assistentes de IA minhas notas, faltas e provas como dados estruturados. Publicado no PyPI.',
      },
      'roblox-with-swe': {
        name: 'Roblox com SWE',
        summary: 'Um jogo de Roblox construído como um projeto de software.',
        text: 'Places em controle de versão, lint, testes automatizados, Git Flow e releases em staging e produção, tudo no Linux. Próximo passo: amigos construindo por branches e pull requests revisados, com um agente ajudando pelo Discord.',
      },
    },
  },
  stack: {
    description:
      'Linguagens, frameworks, infraestrutura, bancos de dados e ferramentas de observabilidade que uso.',
    groups: {
      languages: 'Linguagens',
      frameworks: 'Frameworks',
      infrastructure: 'Nuvem e infraestrutura',
      data: 'Dados',
      observability: 'Observabilidade',
    },
  },
  contact: {
    title: 'Contato',
    description: 'Fale com Fernando Petri por e-mail, GitHub, LinkedIn ou PLOG.',
    toLabel: 'Para',
    subjectLabel: 'Assunto',
    defaultSubject: 'Olá do petri.zip',
    messageLabel: 'Mensagem',
    defaultBody: 'Oi, Fernando,\n\n',
    sendAction: 'Abrir no seu app de e-mail',
    copyAction: 'Copiar endereço',
    links: {
      github: 'Onde vai parar a maior parte do que eu testo.',
      linkedin: 'Minha versão formal, e onde eu posto sobre o meu homelab.',
      blog: 'O que estou estudando e testando, escrito enquanto aprendo.',
    },
    toasts: {
      openingMailTitle: 'Abrindo seu app de e-mail',
      copiedTitle: 'Endereço copiado',
      copyFailedTitle: 'Não foi possível copiar',
    },
  },
  activity: {
    description:
      'O que venho fazendo: horas de código, linguagens, commits e pull requests no GitHub.',
    ranges: {
      week: 'Semana',
      month: '30 dias',
      all: 'Sempre',
    },
    lab: {
      heading: 'Meu servidor doméstico: {up} de {total} serviços no ar.',
      downLabel: 'fora do ar',
      checksLabelTemplate: '{uptime}% das últimas {count} verificações passaram',
      serviceDescriptions: {
        'AI Memory':
          'Uma memória de longo prazo que meus agentes de IA compartilham entre máquinas',
        Hermes: 'O framework de agentes que roda a Pepper e o Lemon',
        'Home Assistant': 'Automação residencial e o assistente de voz de casa',
        Wakapi: 'Registra o tempo de código, o meu e o dos meus agentes',
        BTOP: 'Um monitor de sistema ao vivo, no navegador',
        cAdvisor: 'Mede o que cada container consome',
        Cloudflared: 'Um túnel que traz o tráfego público para dentro com segurança',
        NGINX: 'Leva cada domínio ao serviço certo',
        'Node Exporter': 'Informa CPU, memória e disco do notebook',
        Prometheus: 'Guarda 180 dias desses números',
        Rclone: 'Envia os backups para o Cloudflare R2',
        UpSnap: 'Liga meu PC principal pela rede',
        'Lemon Pairing': 'Conecta o Lemon ao Roblox Studio na máquina de um amigo',
        'Lemon Sandbox': 'O espaço de trabalho do Lemon para o jogo de Roblox',
      },
    },
    coding: {
      unavailable:
        'Não foi possível carregar os números de código agora. Eles voltam na próxima atualização, que acontece três vezes por dia.',
    },
    agents: {
      items: {
        pepper: {
          title: 'Minha assistente pessoal, pelo chat',
        },
        lemon: {
          title: 'Programa um jogo de Roblox com meus amigos, pelo Discord',
        },
      },
    },
  },
  blog: {
    title: 'Blog',
    description: 'PLOG: textos técnicos e experimentos em português e inglês.',
    noPostsText:
      'O blog é novo. Os posts novos aparecem aqui algumas horas depois de publicados no PLOG.',
  },
  terminal: {
    title: 'Terminal',
    description: 'Um pequeno shell interativo para o petri.zip.',
    introLine:
      'O mesmo site, digitando. Tente whoami, projects ou lab, ou digite help para ver tudo.',
    helpHeading: 'Comandos',
    commands: {
      help: 'lista os comandos',
      whoami: 'quem fez isto',
      ls: 'lista as páginas e os arquivos',
      cat: 'lê um arquivo, como cat about.txt',
      open: 'abre uma página, como open projects',
      projects: 'os projetos que mostro primeiro',
      repos: 'tudo que está no meu GitHub',
      stack: 'as ferramentas com que trabalho',
      wakapi: 'meu tempo de código, direto do rastreador',
      lab: 'como está meu servidor doméstico',
      agents: 'Pepper e Lemon, meus agentes de IA',
      neofetch: 'eu, num relance',
      contact: 'como falar comigo',
      theme: 'dia ou noite',
      date: 'a data e a hora',
      sudo: 'experimente',
      rm: 'experimente, com cuidado',
      hire: 'escreva uma mensagem para mim',
      clear: 'limpa a tela',
      exit: 'volta para a primeira página',
    },
    commandLabel: 'Comando',
    notFoundPrefix: 'fish: Comando desconhecido:',
    notFoundSuffix: 'Tente help.',
    openingPrefix: 'Abrindo',
    missingAppPrefix: 'open: nenhuma página chamada',
    missingAppSuffix: 'Tente:',
    missingFilePrefix: 'cat:',
    missingFileSuffix: 'Arquivo ou diretório inexistente',
    missingFilePrompt: 'cat: qual arquivo? Tente about.txt',
    sudoResponse: 'petri não está no arquivo sudoers. Este incidente será reportado à Pepper.',
    rmResponse: 'Movido para a Lixeira. Já está ficando cheia lá.',
    hireResponse: 'Abrindo uma mensagem...',
    secretHint: 'E mais dois que não estão nesta lista.',
    snakeKeys: 'Setas ou WASD para virar, deslize no celular, q para sair.',
    snakeScore: 'Quadrados comidos:',
    crowResponse: 'Olha para cima.',
    themeDay: 'Mudou para o dia.',
    themeNight: 'Mudou para a noite.',
  },
  trash: {
    title: 'Lixeira',
    description: 'Projetos, designs e ferramentas deixados para trás, e o que ficou de cada um.',
    emptyAction: 'Esvaziar Lixeira',
    notEmptiedToast: 'Não foi esvaziada',
    groups: {
      designs: 'Designs',
      projects: 'Projetos',
      tools: 'Ferramentas',
    },
    items: {
      nextjs: {
        deleted: 'dez. 2026',
        why: 'O site anterior a este, em Next.js.',
        kept: 'O domínio. O site passou para o Astro, em português e inglês.',
      },
      redesigns: {
        deleted: 'dez. 2026',
        why: 'Três tentativas anteriores deste site: salas vazias em dither e ASCII, um prédio em que se desce um andar por seção e um rack de servidor em 3D.',
        kept: 'O texto e os dados ao vivo do lab, que foram para o Monitor de Atividade.',
      },
      terrariaform: {
        deleted: '2025',
        why: 'Um servidor tModLoader implantado com Terraform. Eu usava as ferramentas erradas para o problema, e a arquitetura que eu queria não se sustentava assim.',
        kept: 'Foi onde aprendi EC2, Terraform e meus primeiros pedaços de AWS, que depois usei em produção.',
      },
      search: {
        deleted: '2026',
        why: 'Um crawler em Python para indexar um site de puzzles e cifras, para eu construir minha própria busca em cima dele.',
        kept: 'O crawler. O mecanismo de busca nunca veio.',
      },
      jarvis: {
        deleted: '2025',
        why: 'Uma ideia de assistente pessoal, com cliente desktop. Escopo demais para o tempo que eu tinha.',
        kept: 'A Pepper faz parte disso hoje.',
      },
      glsl: {
        deleted: '2025',
        why: 'Shaders, estudados para uma palestra interna.',
        kept: 'glsl-self-study.',
      },
      jquery: {
        deleted: 'out. 2024',
        why: 'Dois anos disso na Allinsys, incluindo um editor drag-and-drop de templates de e-mail, com estilos inline por toda parte porque clientes de e-mail exigem.',
        kept: 'Saber o que o DOM faz por baixo de todo framework.',
      },
      grunt: {
        deleted: 'out. 2024',
        why: 'A ferramenta de build dos tempos de Allinsys.',
        kept: 'Nada. Os bundlers assumiram.',
      },
      php: {
        deleted: 'out. 2024',
        why: 'Um pouco de PHP, nas minhas próprias palavras.',
        kept: 'É só isso que vou dizer.',
      },
      vscode: {
        deleted: 'Ainda não',
        why: 'Ainda instalado.',
        kept: 'A sincronização de configurações, só por garantia.',
      },
      segfault: {
        deleted: 'FAM, 2025',
        why: 'Um segfault de um trabalho da faculdade em C.',
        kept: 'Ponteiros.',
      },
    },
  },
  about: {
    description:
      'Sobre Fernando Petri: como comecei a programar, o que estudei e do que gosto fora do trabalho.',
    fields: {
      engineer: 'Desenvolvedor',
      role: 'Cargo',
      location: 'Local',
      languages: 'Idiomas',
      shell: 'Shell',
    },
    values: {
      role: 'Desenvolvedor de software, fullstack',
      location: 'Brasil, UTC-3',
      languages: 'Português, inglês',
      shell: 'fish',
    },
  },
}
