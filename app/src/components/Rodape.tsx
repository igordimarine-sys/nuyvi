import { voltarAoTopo } from '../lib/movimento';
import { LinkLogin, LinkLoja } from './ui';

/* Botão "voltar ao topo": aparece na última seção (classe .visivel posta pelo ScrollTrigger) */
export function VoltarTopo() {
  return (
    <button type="button" className="voltar-topo fixed right-lado bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-45 grid size-[52px] cursor-pointer place-items-center rounded-pilula [border:0] bg-branco text-preto [box-shadow:0_10px_30px_-8px_rgba(0,0,0,.6)] hover:bg-laranja"
      data-voltar-topo aria-label="Voltar ao topo" onClick={e => { e.preventDefault(); voltarAoTopo(); }}>
      <svg className="size-5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg>
    </button>
  );
}

/* Contato comercial e formulários do pré-lançamento */
function Contato() {
  return (
    <div>
      <p className="font-bold">Fale com a NUY Health</p>
      <p className="texto mt-2 text-[.95rem]">Itabaiana/SE</p>
      <ul className="m-0 mt-3 grid list-none gap-1 p-0">
        <li><a className="inline-block py-[.5rem] font-bold text-branco no-underline hover:text-laranja" href="mailto:comercial@nuyhealth.com.br">comercial@nuyhealth.com.br</a></li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <LinkLogin className="bt bt-claro">Quero praticar</LinkLogin>
        <LinkLogin className="bt bt-linha" tipo="parceiro">Quero ser parceiro</LinkLogin>
      </div>
    </div>
  );
}

const links = [['#videos', 'Fique por dentro'], ['#premium', 'Planos'], ['#explore', 'Explore'], ['#loja', 'Loja'], ['#parceiros', 'Parceiros'], ['#duvidas', 'Dúvidas'], ['/politica-de-privacidade.html', 'Política de privacidade'], ['/termos-de-uso.html', 'Termos de uso']];

/* 11. Rodapé */
export default function Rodape() {
  return (
    <footer id="contato" className="border-t border-[rgba(255,255,255,.08)] bg-rodape px-lado pt-[clamp(4rem,8vw,6rem)] pb-10">
      <div className="grid gap-10 nv:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img src="/img/logo-header.webp" alt="NUY Health" width="160" height="66" style={{ height: 40, width: 'auto' }} />
          <p className="texto mt-4 text-[.95rem]">Conexões para viver melhor.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkLoja loja="ios" className="inline-flex rounded-[.6rem] transition-transform duration-200 ease-entra hover:-translate-y-[2px]"><img className="h-12 w-auto" src="/img/lojas/app-store.svg" alt="App Store, no lançamento" height="48" /></LinkLoja>
            <LinkLoja loja="android" className="inline-flex rounded-[.6rem] transition-transform duration-200 ease-entra hover:-translate-y-[2px]"><img className="h-12 w-auto" src="/img/lojas/google-play.png" alt="Google Play, no lançamento" height="48" /></LinkLoja>
          </div>
        </div>
        <Contato />
        <nav aria-label="Rodapé">
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {links.map(([href, rotulo]) => <li key={href}><a className="inline-block py-[.6rem] text-nevoa no-underline hover:text-branco" href={href}>{rotulo}</a></li>)}
          </ul>
        </nav>
      </div>
      {/* Fiel à versão estática: lá a regra que daria espaço ao botão "voltar ao topo" (padding-right) está quebrada e não vale */}
      <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[rgba(255,255,255,.08)] pt-6 text-[.8rem] text-cinza"><span>© 2026 NUY Health · Itabaiana/SE</span><span>Versão de apresentação</span></div>
    </footer>
  );
}
