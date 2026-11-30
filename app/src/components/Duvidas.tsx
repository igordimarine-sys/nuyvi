import { useState, type ReactNode } from 'react';
import { Rotulo } from './ui';

/*
 * 08. Dúvidas: título fixo ao rolar (computador) e sanfona.
 * A resposta abre com grid-template-rows 0fr → 1fr; fechada, fica com visibility:hidden para o leitor de tela não ler.
 * Várias podem ficar abertas ao mesmo tempo.
 */
const link = 'text-laranja font-bold underline decoration-1 underline-offset-2';
const PERGUNTAS: Array<[string, ReactNode]> = [
  ['Quando a NUY Health será lançada?', <>Estamos no pré-lançamento, começando por Itabaiana/SE. Toque em “Quero praticar”, deixe seu contato e avisamos você primeiro.</>],
  ['Vai ter plano gratuito?', <>Sim, a proposta é ter um plano gratuito para começar. Os valores e os benefícios de cada plano serão divulgados no lançamento.</>],
  ['Quais esportes vou encontrar?', <>Corrida, vôlei, futebol, ciclismo, natação e academia. Outras modalidades podem entrar nas próximas etapas.</>],
  ['Quem vê a minha localização?', <>Só quem você escolher: amigos, todos ou ninguém. Dá para mudar a qualquer momento.</>],
  ['A Nutricionista IA substitui um profissional?', <>Não. Ela ajuda no dia a dia com estimativas a partir da foto do prato, mas não substitui a orientação de um nutricionista.</>],
  ['Tenho academia, arena ou atendo como profissional. Como viro parceiro?', <>Toque em “Quero ser parceiro” e conte sobre o seu espaço ou serviço. Se preferir, fale com o comercial pelo <a className={link} href="tel:+5579991146836">(79) 99114-6836</a> ou <a className={link} href="mailto:comercial@nuyhealth.com.br">comercial@nuyhealth.com.br</a>.</>],
  ['O app vai funcionar no Android e no iPhone?', <>Sim, nos dois. Os links das lojas entram aqui no lançamento.</>],
  ['Preciso ter um nível mínimo?', <>Não. Você informa o seu nível e o app sugere parceiros e eventos parecidos com você.</>],
];

export default function Duvidas() {
  const [abertas, setAbertas] = useState<Set<number>>(new Set());
  const alternar = (i: number) => setAbertas(a => { const n = new Set(a); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <section className="secao duvidas" id="duvidas" aria-labelledby="duvidas-titulo" data-cor="#07090A" data-indice="08" data-nome="Dúvidas">
      <div className="d-grade">
        <div className="d-titulo">
          <div className="sobe"><Rotulo n="08">Perguntas frequentes</Rotulo></div>
          <h2 id="duvidas-titulo" className="d-h2 sobe">Dúvidas</h2>
          <p className="d-contato sobe">Não achou o que procurava? <a href="#contato">Fale com a gente</a></p>
        </div>
        <div className="d-lista sobe">
          {PERGUNTAS.map(([p, r], i) => {
            const on = abertas.has(i);
            return (
              <div key={p} className={on ? 'd-item on' : 'd-item'}>
                <h3 className="d-pergunta">
                  <button type="button" id={`duvida-${i}`} aria-expanded={on} aria-controls={`resposta-${i}`} onClick={() => alternar(i)}>
                    <span>{p}</span>
                    <span className="d-mais" aria-hidden="true"><i /><i /></span>
                  </button>
                </h3>
                <div className="d-resp" id={`resposta-${i}`} role="group" aria-labelledby={`duvida-${i}`}>
                  <div className="d-resp-in"><p>{r}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
