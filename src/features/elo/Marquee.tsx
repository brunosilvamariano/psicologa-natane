import LoopMarquee from "./LoopMarquee";
const values = ["Escuta de verdade", "Respeito à sua história", "Cuidado com as emoções", "Novos começos"];
export default function Marquee() {
 return <section id="conexoes" className="signature-marquee" aria-label="O que nos move"><p className="signature-label">O que nos move</p><LoopMarquee className="signature-window" items={values}/></section>;
}
