export type ContentSection = {
  title: string
  description: string
  points?: string[]
}

export type ContentPage = {
  slug: string[]
  title: string
  description: string
  intro: string
  sections: ContentSection[]
}

export const contentPages: ContentPage[] = [
  {
    slug: ['sobre-nos'],
    title: 'Sobre Carol Durando',
    description: 'Conheça Carol Durando, psicóloga e sexóloga, e sua atuação profissional.',
    intro: 'Desde 2012, cuido e desenvolvo pessoas por meio da psicologia clínica, da sexologia e da orientação profissional.',
    sections: [
      { title: 'Um cuidado que respeita você', description: 'Escuta e respeito à singularidade de cada pessoa.' },
      { title: 'Diferentes momentos da vida', description: 'Atendimento para adultos, casais e crianças, presencial e online.' },
      { title: 'Conhecimento e diálogo', description: 'Palestras e orientação profissional com temas pensados para cada público.' },
    ],
  },
  {
    slug: ['servicos'],
    title: 'Serviços e atendimento',
    description: 'Conheça as modalidades de atendimento psicológico de Carol Durando.',
    intro: 'Um espaço de escuta para compreender emoções, lidar com desafios e construir novas possibilidades.',
    sections: [
      { title: 'Psicoterapia', description: 'Acompanhamento psicológico com atenção à história, às necessidades e ao momento de cada pessoa.' },
      { title: 'Sexologia', description: 'Um espaço de conversa e cuidado para questões relacionadas à sexualidade.' },
      { title: 'Orientação profissional', description: 'Reflexão sobre escolhas, interesses e caminhos profissionais.' },
      { title: 'Palestras', description: 'Encontros sobre saúde emocional para diferentes públicos e contextos.' },
    ],
  },
  {
    slug: ['servicos', 'limpeza-de-estofados'],
    title: 'Informações sobre o atendimento',
    description: 'Consulte informações sobre o atendimento psicológico e converse com Carol Durando.',
    intro: 'O atendimento começa com uma conversa sobre o que você busca e quais são as possibilidades de acompanhamento.',
    sections: [
      { title: 'Um primeiro contato', description: 'Compartilhe suas dúvidas e o que gostaria de compreender melhor. As informações ajudam a orientar os próximos passos.' },
      { title: 'Acompanhamento individualizado', description: 'O percurso é construído com escuta, respeito e atenção às necessidades de cada pessoa.' },
    ],
  },
  {
    slug: ['tratamentos'],
    title: 'Modalidades de atendimento',
    description: 'Informações sobre atendimento psicológico presencial e online com Carol Durando.',
    intro: 'O atendimento pode acontecer presencialmente ou online. Entre em contato para conversar sobre disponibilidade e formato.',
    sections: [
      { title: 'Atendimento presencial', description: 'Converse com Carol sobre a disponibilidade e os detalhes do atendimento presencial.' },
      { title: 'Atendimento online', description: 'Uma modalidade de atendimento que permite realizar as sessões à distância.' },
    ],
  },
  {
    slug: ['tratamentos', 'protecao-de-tecidos'],
    title: 'Detalhes das modalidades',
    description: 'Saiba mais sobre as modalidades de atendimento de Carol Durando.',
    intro: 'Cada pessoa tem necessidades e objetivos próprios. O primeiro contato ajuda a esclarecer dúvidas sobre o atendimento.',
    sections: [
      { title: 'Presencial e online', description: 'Converse sobre o formato mais adequado à sua rotina e sobre os horários disponíveis.' },
      { title: 'Próximos passos', description: 'Entre em contato para receber informações e combinar uma conversa inicial.' },
    ],
  },
  {
    slug: ['intervencoes'],
    title: 'Palestras',
    description: 'Conheça as palestras de Carol Durando sobre saúde emocional.',
    intro: 'Palestras que promovem diálogo e conhecimento sobre saúde emocional para diferentes públicos.',
    sections: [
      { title: 'Temas para diferentes públicos', description: 'Os temas e a abordagem são alinhados ao contexto e às necessidades de cada evento.' },
      { title: 'Consulte disponibilidade', description: 'Entre em contato para conversar sobre formatos, temas e datas.' },
    ],
  },
  {
    slug: ['intervencoes', 'preparacao'],
    title: 'Informações sobre palestras',
    description: 'Consulte temas e disponibilidade de Carol Durando para palestras.',
    intro: 'Para preparar uma proposta, conte um pouco sobre o evento, o público e os assuntos que gostaria de abordar.',
    sections: [
      { title: 'Como solicitar informações', description: 'Informe a data prevista, o formato e a duração do evento, além do perfil do público.' },
      { title: 'Alinhamento do conteúdo', description: 'Os objetivos e os temas são conversados previamente para adequar a palestra ao contexto.' },
    ],
  },
  {
    slug: ['porque-nos'],
    title: 'Conheça o atendimento',
    description: 'Conheça a abordagem profissional de Carol Durando.',
    intro: 'Um trabalho orientado pela escuta, pelo respeito à singularidade e pela construção conjunta de possibilidades.',
    sections: [
      { title: 'Escuta cuidadosa', description: 'Cada história é recebida sem julgamentos, com atenção ao momento e às necessidades de quem procura atendimento.' },
      { title: 'Respeito à singularidade', description: 'O cuidado considera a individualidade, o contexto e os objetivos de cada pessoa.' },
      { title: 'Informação e diálogo', description: 'A conversa clara ajuda a compreender o processo e a tomar decisões com segurança.' },
    ],
  },
  {
    slug: ['como-trabalhamos'],
    title: 'Como funciona o atendimento',
    description: 'Entenda os primeiros passos para conversar com Carol Durando.',
    intro: 'Do primeiro contato ao acompanhamento, cada etapa é conduzida com clareza e respeito ao seu tempo.',
    sections: [
      { title: '1. Primeiro contato', description: 'Compartilhe sua dúvida e conheça as opções de atendimento.' },
      { title: '2. Conversa inicial', description: 'Alinhe expectativas, formato e disponibilidade antes de iniciar o acompanhamento.' },
      { title: '3. Acompanhamento', description: 'Construa o percurso de cuidado de acordo com seus objetivos e necessidades.' },
    ],
  },
  {
    slug: ['cuidados'],
    title: 'Informações e cuidados',
    description: 'Informações sobre o processo de atendimento psicológico.',
    intro: 'Buscar apoio é um passo pessoal. Você pode entrar em contato para tirar dúvidas antes de decidir sobre o acompanhamento.',
    sections: [
      { title: 'Um espaço de confiança', description: 'O atendimento é um espaço de escuta e diálogo, respeitando a história e o ritmo de cada pessoa.' },
      { title: 'Dúvidas são bem-vindas', description: 'Converse sobre confidencialidade, formato e disponibilidade no primeiro contato.' },
    ],
  },
  {
    slug: ['contato'],
    title: 'Contato e agendamento',
    description: 'Entre em contato com Carol Durando para consultar horários e informações sobre o atendimento.',
    intro: 'Envie sua mensagem para saber mais sobre o atendimento presencial e online.',
    sections: [],
  },
]

export function getContentPage(segments: string[]) {
  const requestedPath = segments.join('/')
  return contentPages.find(page => page.slug.join('/') === requestedPath)
}
