import React from 'react';
import { Scroll, Scale, Brain } from 'lucide-react';

export const trilogyData = {
  title: "O CÓDIGO DE CURA",
  author: "Dr. Claudio Marcelo Orenstein",
  preface: {
    id: "preface",
    title: "Pórtico: Agradecimentos e Prefácio",
    content: `
      ### AGRADECIMENTOS: A FRATERNIDADE NO "FRONT"
      A semente desta obra encontrou solo fértil nos momentos de partilha com o colega **Dr. Lavoisier**. Nossos plantões transcenderam o diagnóstico para habitar o território do espírito, refletindo sobre a espiritualidade na relação entre colegas. Como afirmou **Immanuel Kant**: *"O homem não é nada além do que a educação faz dele"*. Na medicina, essa educação ocorre no compartilhamento de *Amicitia Vera* (Amizade Verdadeira), onde a colegialidade é o ato de fraternidade que nos fortalece para que possamos fortalecer o paciente.

      ### PREFÁCIO GERAL: O ENCONTRO DOS MUNDOS
      **Por Chamsa Isa**
      A medicina é uma arte de fronteira. Ao longo de 35 anos, o Dr. Claudio Marcelo Orenstein não apenas operou corpos; ele decifrou sistemas. Esta trilogia é o resultado de uma inquietação santa: a busca por uma síntese onde a tecnologia de ponta não apague a centelha divina do cuidado humano. Aqui, o latim clássico convive com o código binário para criar uma nova exegese da cura. *Ad Astra Per Aspera*.
    `
  },
  books: [
    {
      id: 1,
      title: "LIVRO 1: A Herança Religiosa",
      subtitle: "O Resgate Humanista no Cuidado Digital",
      icon: <Scroll className="w-6 h-6" />,
      chapters: [
        { 
          id: 1, 
          title: "Capítulo 1: A Arquitetura do Acolhimento", 
          content: `O hospital moderno é a materialização do *Hospitium*. O modelo de *Sucot*, a cabana da fragilidade que confia na proteção superior, evoluiu para as enfermarias contemporâneas. 
          
          Devemos ver o leito não como um ativo financeiro, mas como um refúgio. **Ambroise Paré** resumiu a humildade necessária ao ofício: *"Je le pansai, Dieu le guérit"* (**"Eu o curei, mas Deus o sarou"**). A tecnologia de gestão é a evolução das fontes de água dos Bimaristans medievais, organizando o ambiente para que o silêncio, a dignidade e o conforto sejam preservados como elementos terapêuticos fundamentais.` 
        },
        { 
          id: 2, 
          title: "Capítulo 2: Liturgia e Protocolo", 
          content: `No bloco operatório, o *Time-Out* não é um checklist burocrático, mas uma liturgia que evita a profanação da vida. É o momento em que a equipe se sintoniza na frequência da segurança absoluta. 
          
          O princípio *Primum Non Nocere* (**"Primeiro, não causar dano"**) é o nosso norte ético e espiritual. A IA assume aqui o papel de **"Sentinela Digital"**, uma extensão da nossa vigilância que garante que a liturgia da segurança nunca seja quebrada pela fadiga humana, permanecendo fiel à máxima de que a oportunidade favorece a mente preparada.` 
        },
        { 
          id: 3, 
          title: "Capítulo 3: A Dietética Sagrada", 
          content: `Maimónides, o Rambam, defendia que o médico deveria ser um mestre dos alimentos antes de ser um prescritor de drogas. O conceito de *Cibus Médicus Est* (**"O alimento é o médico"**) antecipou em séculos a ciência moderna da microbiota. 
          
          Ao integrarmos a nutrição personalizada via IA, estamos realizando o sonho de uma "Kashrut Biológica", preservando o templo do corpo seguindo a máxima de **Benjamin Franklin**: *"Comer para viver, não viver para comer"*. A gestão da dieta é o cuidado primordial com a fundação da vida.` 
        }
      ]
    },
    {
      id: 2,
      title: "LIVRO 2: Bit & Espírito",
      subtitle: "Gestão e Eficácia Operacional",
      icon: <Scale className="w-6 h-6" />,
      chapters: [
        { id: 1, title: "Economia do Cuidado", content: "A sustentabilidade é a guardiã da caridade. 'Onde não há farinha, não há Torá'. O desperdício é uma transgressão de *Bal Tashchit* (**'Não destruir'**). Gerir bem recursos finitos para necessidades infinitas é um ato de *Tzedakah* (Justiça)." },
        { id: 2, title: "O Fluxo Invisível", content: "A logística hospitalar opera sob o princípio *Ad Omnia Paratus*. O **Episódio do Bit Ausente**: como a falha numa informação mínima pode comprometer a preservação da vida (*Pikuach Nefesh*). O sistema é o sistema nervoso da misericórdia." },
        { id: 3, title: "O Shabat Operacional", content: "O descanso do cuidador é uma exigência ética. *Otium Cum Dignitate* protege o médico do esgotamento. A IA deve assumir o fardo servil do preenchimento de dados para devolver ao médico o seu tempo de 'Shabat' e reflexão." },
        { id: 4, title: "O Contrato Sagrado", content: "A ética no faturamento e auditoria baseada em 'pesos e medidas justos' (*Levítico 19:36*). O princípio *Pacta Sunt Servanda* garante que a confiança entre operadora, hospital e médico seja o alicerce da sustentabilidade." },
        { id: 5, title: "Liderança Servidora", content: "O médico como Pastor de Processos. *Ministerium, Non Imperium* (**'Serviço, não Domínio'**). Liderar é criar o ambiente onde a excelência pode florescer sem obstáculos burocráticos." }
      ]
    },
    {
      id: 3,
      title: "LIVRO 3: A Profecia Digital",
      subtitle: "IA Generativa e a Nova Exegese",
      icon: <Brain className="w-6 h-6" />,
      chapters: [
        { id: 1, title: "O Oráculo Binário", content: "A transição da IA analítica para a generativa. *Praevidentia Est Salus* (**'A Previdência é a Saúde'**). O médico-augúrio utiliza o bit para enxergar caminhos e o espírito para guiar a escolha do paciente." },
        { id: 2, title: "Imago Dei vs Machina", content: "O grande debate bioético. A IA como o *Golem* digital que carece de *Nefesh*. A decisão final sobre a vida deve permanecer um ato de vontade humana e responsabilidade transcendental." },
        { id: 3, title: "O Pergaminho Genômico", content: "A leitura do DNA através da IA. A *Gematria* biológica: decifrar o código da criação para oferecer uma cura que respeite a singularidade inefável de cada indivíduo." },
        { id: 4, title: "O Médico Transcendente", content: "O Sábio Digital. *Cor Ad Cor Loquitur* (**'O coração fala ao coração'**). O valor do médico no futuro residirá no seu julgamento, na sua empatia e na sua autoridade moral, não na memorização de fatos." }
      ]
    }
  ],
  epilogue: {
    id: "epilogue",
    title: "Epílogo: A Aliança Eterna",
    content: `
      A síntese final desta obra é a compreensão de que o Bit e o Espírito não são opostos, mas faces da mesma moeda da criação. 
      
      A medicina digital, quando imbuída de propósito, é uma ferramenta de *Tikkun Olam* (Reparação do Mundo). 
      
      **Bênção de Encerramento:**
      Que sua mão seja firme no bisturi e sua alma clara na gestão. 
      *Ad Astra Per Aspera, Et Per Scientiam Ad Sapientiam.*
      **Pax et Bonum. Chai et Emet.**
    `
  }
};
