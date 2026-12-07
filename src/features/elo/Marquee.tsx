const values = ["Escuta de verdade", "Ideias com intenção", "Cuidado nos detalhes", "Novos começos"];

/** Faixa "O que nos move": mesma linguagem e mesmo movimento do marquee do hero
 *  (faixa azul, brilho, ✦ luminoso e animação por transform, fluida no navegador). */
export default function Marquee() {
 return <section id="conexoes" className="signature-marquee" aria-label="O que nos move">
  <p className="signature-label"><b aria-hidden="true">✦</b>O que nos move<b aria-hidden="true">✦</b></p>
  <div className="signature-window">
   <div className="signature-track">
    {[0, 1].map(copy => <div className="signature-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
     {values.map((value, index) => <span className={`signature-item${index % 2 ? " is-script" : ""}`} key={value}>
      <span>{value}</span><b aria-hidden="true">✦</b>
     </span>)}
    </div>)}
   </div>
  </div>
  <label className="marquee-pause"><input type="checkbox"/> Pausar faixas em movimento</label>
 </section>;
}
