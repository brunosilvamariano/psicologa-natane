const pillars = [
  { title: 'Psicoterapia individual', description: 'Compreensão sobre seu funcionamento e sua identidade.', icon: 'strength' },
  { title: 'Supervisão clínica', description: 'Para profissionais que atuam com adultos neurodivergentes.', icon: 'person' },
  { title: 'Grupos e comunidade', description: 'Trocas, psicoeducação e pertencimento.', icon: 'progress' },
] as const;

export default function HomeTrainingIntro() {
  return (
    <section id="care" lang="pt-BR" className="training-intro-section" aria-labelledby="training-intro-title">
      <div className="container">
        <div className="training-intro-grid">
          <div className="training-intro-copy">
            <div className="training-intro-eyebrow text-size-14"><span aria-hidden="true" />Caminhos de acompanhamento</div>
            <h2 id="training-intro-title" className="heading-44">Cuidado que reconhece suas diferenças.</h2>
            <p className="text-size-18">Diferentes espaços para compreender experiências, construir autonomia e encontrar conexões.</p>
          </div>
          <div className="training-pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="training-pillar" key={pillar.icon}>
                <div className="training-pillar-top">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {pillar.icon === 'strength' ? <><path d="M21 11a9 9 0 0 1-9 9H4l-3 3V11a10 10 0 0 1 20 0Z"/><path d="M6 8h10M6 12h7"/></> : pillar.icon === 'person' ? <><circle cx="10" cy="7" r="4" /><path d="M3 21v-3a7 7 0 0 1 14 0v3m1-12 2 2 3-4" /></> : <><circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2 21v-3a6 6 0 0 1 12 0v3m2-7a5 5 0 0 1 6 5v2"/></>}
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
