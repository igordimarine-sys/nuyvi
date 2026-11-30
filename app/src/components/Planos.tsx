import { useRef } from 'react';
import { useCarrossel } from '../hooks/useCarrossel';
import { PLANOS, RECURSOS, type Plano } from '../data/planos';
import { Linhas, Pontos, Rotulo, Setas } from './ui';

const Check = () => <svg className="size-[1.05rem]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>;

/* Celular e tablet: cartão escuro dentro do bloco claro (carrossel) */
function CartaoPlano({ p, i }: { p: Plano; i: number }) {
  const itens = RECURSOS.filter(r => r[i + 1] !== false).map(r => r[i + 1] === true ? r[0] : `${r[0]}: ${r[i + 1]}`);
  return (
    <li className={`plano flex snap-start flex-col overflow-hidden rounded-cartao border bg-[linear-gradient(180deg,#1b1216,#111517_55%)] text-branco ${p.destaque ? 'border-[rgba(255,122,46,.7)]' : 'border-transparent'}`}
      role="group" aria-roledescription="slide" aria-label={`${i + 1} de ${PLANOS.length}: ${p.nome}`}>
      <div className="capa relative aspect-video overflow-hidden">
        {p.destaque && <span className="absolute top-[.9rem] left-[.9rem] z-1 rounded-pilula bg-laranja px-[.7rem] py-[.3rem] text-[.72rem] font-extrabold tracking-[.1em] text-preto uppercase">{p.destaque}</span>}
        <img className="size-full object-cover" src={p.capa} alt="" loading="lazy" width="930" height="530" />
      </div>
      <div className="relative -mt-5 flex flex-1 flex-col gap-[.4rem] px-[1.4rem] pb-6">
        <h3 className="text-plano">{p.nome}</h3>
        <p className="text-[.95rem] text-nevoa">{p.texto}</p>
        <p className="mt-3 font-display text-[1.35rem] leading-tight font-black font-stretch-[125%]">Valores no lançamento</p>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 text-[.92rem] text-nevoa-clara">
          {itens.map(t => <li key={t} className="flex items-baseline gap-[.6rem]">{t}</li>)}
        </ul>
        <div className="mt-6 flex"><a className={`bt ${p.destaque ? 'bt-claro' : 'bt-linha'} mt-auto self-start`} href="#contato" data-form="lancamento">Quero praticar</a></div>
      </div>
    </li>
  );
}

/* Computador: tabela comparativa, com o plano em destaque numa coluna escura */
function TabelaPlanos() {
  const cls = (p: Plano) => p.destaque ? 'col-destaque' : '';
  return (
    <table className="planos-tabela">
      <caption className="sr-only">Comparação dos planos da NUY Health</caption>
      <thead>
        <tr>
          <td />
          {PLANOS.map((p, i) => (
            <th key={p.id} scope="col" className={cls(p)} abbr={p.nome}>
              <span className="planos-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {p.destaque && <span className="planos-selo">{p.destaque}</span>}
              <span className="planos-nome">{p.nome}</span>
              <span className="planos-texto">{p.texto}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {RECURSOS.map(([nome, ...vals]) => (
          <tr key={nome}>
            <th scope="row">{nome}</th>
            {vals.map((v, k) => (
              <td key={k} className={cls(PLANOS[k])}>
                {v === true ? <><Check /><span className="sr-only">Incluído</span></>
                  : v === false ? <><span aria-hidden="true" className="planos-nao">—</span><span className="sr-only">Não incluído</span></>
                  : <span className="planos-detalhe">{v}</span>}
              </td>
            ))}
          </tr>
        ))}
        <tr className="planos-rodape">
          <th scope="row">Valores no lançamento</th>
          {PLANOS.map(p => (
            <td key={p.id} className={cls(p)}>
              <a className={`bt ${p.destaque ? 'bt-claro' : 'bt-escuro'} min-h-11 px-5 text-[.88rem]`} href="#contato" data-form="lancamento">Quero praticar<span className="sr-only"> no plano {p.nome}</span></a>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

/* 02. Planos: bloco claro que quebra a sequência de fundos escuros */
export default function Planos() {
  const ref = useRef<HTMLElement>(null);
  useCarrossel(ref);
  return (
    <section ref={ref} className="secao bloco-claro" id="premium" aria-labelledby="planos-titulo" data-cor="#07090A" data-indice="03" data-nome="Planos">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Rotulo n="03">Planos</Rotulo>
          <h2 id="planos-titulo" className="text-t-medio" data-titulo><Linhas linhas={[['Escolha', ''], ['seu ritmo', 'apoio']]} /></h2>
        </div>
        <p className="max-w-[22rem] text-[.95rem] text-[#4a524e] max-lg:hidden">Quatro níveis, da comunidade gratuita ao acompanhamento completo com IA e especialistas.</p>
        <div className="lg:hidden"><Setas alvo="planos-trilho" anterior="Plano anterior" proximo="Próximo plano" /></div>
      </div>
      <div className="planos-car lg:hidden" role="region" aria-roledescription="carrossel" aria-label="Planos da NUY Health">
        <ul className="planos-trilho" id="planos-trilho" data-car-trilho>
          {PLANOS.map((p, i) => <CartaoPlano key={p.id} p={p} i={i} />)}
        </ul>
      </div>
      <div className="lg:hidden"><Pontos total={PLANOS.length} /></div>
      <div className="mt-12 max-lg:hidden" data-revela-tabela><TabelaPlanos /></div>
      <p className="mt-6 text-[.82rem] text-[#4a524e] lg:text-center">Planos, valores e benefícios em validação; os detalhes serão divulgados no lançamento. As funções também estão em validação, e algumas chegam nas próximas etapas.</p>
    </section>
  );
}
