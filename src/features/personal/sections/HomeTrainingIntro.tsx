const pillars = [
  { title: 'Treinamento de força', description: 'Técnica e progressão em cada movimento.', icon: 'strength' },
  { title: 'Acompanhamento individual', description: 'Um plano pensado para a sua rotina.', icon: 'person' },
  { title: 'Evolução no seu ritmo', description: 'Consistência para construir o próximo passo.', icon: 'progress' },
] as const;

export default function HomeTrainingIntro() {
  return (
    <section lang="pt-BR" className="training-intro-section" aria-labelledby="training-intro-title">
      <div className="container">
        <div className="training-intro-grid">
          <div className="training-intro-copy">
            <div className="training-intro-eyebrow text-size-14"><span aria-hidden="true" />Abra espaço para o movimento</div>
            <h2 id="training-intro-title" className="heading-44">Treine no seu ritmo.</h2>
            <p className="text-size-18">Da primeira sessão ao próximo desafio, encontre uma forma de treinar que faça sentido para você.</p>
          </div>
          <div className="training-pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="training-pillar" key={pillar.icon}>
                <div className="training-pillar-top">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {pillar.icon === 'strength' ? <><path d="M8 12h8M3 12H1m22 0h-2" /><rect x="3" y="5" width="5" height="14" rx="1" /><rect x="16" y="5" width="5" height="14" rx="1" /></> : pillar.icon === 'person' ? <><circle cx="10" cy="7" r="4" /><path d="M3 21v-3a7 7 0 0 1 14 0v3m1-12 2 2 3-4" /></> : <><path d="M4 20v-5m8 5V10m8 10V4M3 10l6-5 5 1 6-4" /></>}
                  </svg>
                  <span className="training-pillar-index">0{index + 1}</span>
                </div>
                <div><h3 className="text-size-18 text-weight-medium">{pillar.title}</h3><p className="text-size-14">{pillar.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
