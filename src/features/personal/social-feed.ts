/** Server-side data boundary. Replace this demo provider with an authorized Meta API adapter.
 * Keep access tokens on the server. Normalize API media into SocialPost before rendering.
 * Live mode should supply real permalinks/counts; never relabel demo data as live. */
export type SocialPost = { id: string; image: string; alt: string; category: string; caption: string; permalink?: string };
export type SocialFeed = { mode: 'demo' | 'live'; name: string; handle: string; profileUrl?: string; posts: SocialPost[] };
export async function getSocialFeed(): Promise<SocialFeed> {
 return { mode: 'demo', name: 'Dante Voss', handle: '@dantevoss.personal', posts: [
 { id:'tecnica',image:'/images/dante/service-presencial.webp',alt:'Personal orientando a execução de um exercício',category:'Técnica',caption:'O detalhe muda o movimento. Antes de aumentar a carga, encontre uma execução que você consiga controlar do início ao fim.' },
 { id:'rotina',image:'/images/dante/service-consultoria.webp',alt:'Personal organizando o acompanhamento online',category:'Bastidores',caption:'Seu treino começa antes da primeira repetição. Planejamento, escuta e ajustes fazem parte do acompanhamento.' },
 { id:'forca',image:'/images/dante/service-hipertrofia.webp',alt:'Exercício de força com halteres',category:'Força',caption:'Mais peso não é o único sinal de evolução. Controle, amplitude e regularidade também contam.' },
 { id:'cardio',image:'/images/dante/service-condicionamento.webp',alt:'Personal acompanhando uma sessão de bicicleta',category:'Condicionamento',caption:'Encontre seu ritmo e construa a partir dele. Um bom desafio respeita o seu ponto de partida.' },
 { id:'consistencia',image:'/images/dante/consistency.webp',alt:'Preparação para iniciar o treino',category:'Rotina',caption:'O treino possível de repetir é o que encontra lugar na sua vida. Comece com um compromisso que você consiga manter.' },
 { id:'descanso',image:'/images/dante/recovery.webp',alt:'Momento de recuperação após o treino',category:'Recuperação',caption:'Recuperar também faz parte do plano. Dê ao seu corpo espaço para responder ao esforço.' },
 ] };
}
