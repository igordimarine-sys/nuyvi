import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Rotulo } from './ui';

/*
 * 02. Modalidades: lista tipográfica com foto que segue o cursor.
 * Computador com mouse (>960px): nomes gigantes; a foto mora no vão entre nomes e descrições,
 *   segue o ponteiro na vertical (e só 12% na horizontal), inclina com a velocidade e troca por recorte.
 * Toque ou ≤960px: faixa horizontal de cartões com foto (scroll-snap), sangrando até as bordas.
 * Cada item abre o formulário "Quero praticar" (data-form="lancamento") já com o esporte marcado (data-k).
 */
type Esporte = { k: string; nome: string; desc: string; foto: string | null; pos?: string };
// Fotos verticais (3:4) geradas no Google Flow (Nano Banana 2.1) em 27/11/2026; originais em assets/flow-imagens/modalidades/.
// Se alguma faltar no futuro, use foto: null e aparece o espaço reservado.
const ESPORTES: Esporte[] = [
  { k: 'corrida', nome: 'Corrida', desc: 'Grupos para treinar no seu ritmo', foto: '/img/modalidades/corrida.webp', pos: '50% 60%' },
  { k: 'volei', nome: 'Vôlei', desc: 'Feche o time e reserve a quadra', foto: '/img/modalidades/volei.webp', pos: '50% 40%' },
  { k: 'futebol', nome: 'Futebol', desc: 'Complete a pelada da semana', foto: '/img/modalidades/futebol.webp', pos: '50% 50%' },
  { k: 'pedal', nome: 'Ciclismo', desc: 'Pedais e rotas com quem sai cedo', foto: '/img/modalidades/pedal.webp', pos: '50% 55%' },
  { k: 'natacao', nome: 'Natação', desc: 'Parceiros e horários de piscina', foto: '/img/modalidades/natacao.webp', pos: '50% 50%' },
  { k: 'academia', nome: 'Academia', desc: 'Treino com IA e com companhia', foto: '/img/modalidades/academia.webp', pos: '50% 50%' },
];

const Seta = () => <svg className="m-seta" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" /></svg>;
const Reservado = ({ nome }: { nome: string }) => <span className="m-reservado" aria-hidden="true">Foto de {nome.toLowerCase()} em breve</span>;

export default function Modalidades() {
  const secao = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  // as imagens dos cartões (celular) carregam quando a seção se aproxima, não só ao deslizar
  useGSAP(() => {
    const s = secao.current!;
    if (matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)').matches) return;
    const imgs = [...s.querySelectorAll<HTMLImageElement>('.m-foto img')];
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { imgs.forEach(i => { i.loading = 'eager'; }); io.disconnect(); } }, { rootMargin: '100% 0px' });
    io.observe(s);
    return () => io.disconnect();
  }, { scope: secao });

  // foto que segue o cursor (só computador com mouse e sem 'reduzir movimento')
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lista = secao.current!.querySelector<HTMLElement>('.m-lista')!;
      const caixa = cursor.current!;
      const camadas = new Map([...caixa.querySelectorAll<HTMLElement>('[data-k]')].map(c => [c.dataset.k!, c]));
      const larg = () => caixa.offsetWidth, alt = () => caixa.offsetHeight;
      gsap.set(caixa, { autoAlpha: 0, scale: .86, x: 0, y: 0, rotation: 0 });
      const xTo = gsap.quickTo(caixa, 'x', { duration: .6, ease: 'power3' });
      const yTo = gsap.quickTo(caixa, 'y', { duration: .6, ease: 'power3' });
      const rTo = gsap.quickTo(caixa, 'rotation', { duration: .6, ease: 'power3' });

      let px = 0, py = 0, ativo = '', dentro = false, baixou = false, z = 1, parar = 0, ultimoX = 0, ultimoT = 0;
      // baixa as fotos só quando o mouse chega à lista
      const baixar = () => { if (baixou) return; baixou = true; caixa.querySelectorAll<HTMLImageElement>('img[data-src]').forEach(i => { i.src = i.dataset.src!; }); };
      // posição: no vão entre nomes e descrições, com 12% do movimento horizontal do ponteiro
      const mover = (x: number, y: number, imediato = false) => {
        const r = lista.getBoundingClientRect();
        const base = r.left + r.width * .6 - larg() / 2;
        const nx = base + (x - (base + larg() / 2)) * .12, ny = y - alt() / 2;
        if (imediato) { xTo(nx, nx); yTo(ny, ny); }   // (valor, início): entra já no lugar, sem deslizar de longe
        else { xTo(nx); yTo(ny); }
      };
      const trocar = (k: string) => {
        if (k === ativo) return; ativo = k;
        const c = camadas.get(k); if (!c) return;
        c.style.zIndex = String(++z);
        gsap.fromTo(c, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .6, ease: 'expo.out', overwrite: true });
        const img = c.querySelector('img, .m-reservado');
        if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: .6, ease: 'expo.out', overwrite: true });
      };
      const mostrar = () => { if (dentro) return; dentro = true; gsap.to(caixa, { autoAlpha: 1, scale: 1, duration: .5, ease: 'expo.out', overwrite: 'auto' }); };
      const esconder = () => { if (!dentro) return; dentro = false; ativo = ''; gsap.to(caixa, { autoAlpha: 0, scale: .86, duration: .3, ease: 'expo.out', overwrite: 'auto' }); };
      const itemEm = (x: number, y: number) => (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>('.m-item');

      const aoMover = (e: PointerEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>('.m-item');
        if (!item) { esconder(); return; }
        baixar();
        if (!dentro) mover(px, py, true);
        mostrar(); trocar(item.dataset.k!); mover(px, py);
        // inclina até ±6° conforme a velocidade horizontal; volta a 0 quando o ponteiro para
        const agora = performance.now(), dt = Math.max(16, agora - ultimoT), vx = (px - ultimoX) / dt;
        ultimoX = px; ultimoT = agora;
        rTo(gsap.utils.clamp(-6, 6, vx * 6));
        clearTimeout(parar); parar = window.setTimeout(() => rTo(0), 120);
      };
      // rolando com o mouse parado: confere o que ficou sob o ponteiro
      const aoRolar = () => {
        if (!px && !py) {
          // só teclado: a foto some quando a lista sai da tela ou perde o foco
          if (!dentro) return;
          const r = lista.getBoundingClientRect();
          if (!lista.matches(':focus-within') || r.bottom < 0 || r.top > innerHeight) esconder();
          return;
        }
        const item = itemEm(px, py);
        if (item) { baixar(); mostrar(); trocar(item.dataset.k!); } else esconder();
      };
      // posição do ponteiro na página toda (não só na lista), zerada quando ele sai da janela
      const aoPonteiro = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
      const aoSairJanela = () => { px = py = 0; esconder(); };
      // teclado: a foto acompanha o item em foco
      const aoFocar = (e: FocusEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>('.m-item');
        if (!item || !item.matches(':focus-visible')) return;
        const r = item.getBoundingClientRect(); baixar();
        mover(r.left + r.width * .6, r.top + r.height / 2, !dentro); mostrar(); trocar(item.dataset.k!);
      };
      const aoSair = () => esconder();
      // Tab entre itens não esconde e mostra de novo: só some quando o foco sai da lista
      const aoDesfocar = (e: FocusEvent) => { if (!lista.contains(e.relatedTarget as Node | null)) esconder(); };
      lista.addEventListener('pointermove', aoMover);
      lista.addEventListener('pointerleave', aoSair);
      lista.addEventListener('focusin', aoFocar);
      lista.addEventListener('focusout', aoDesfocar);
      addEventListener('pointermove', aoPonteiro, { passive: true });
      document.documentElement.addEventListener('mouseleave', aoSairJanela);
      // a checagem na rolagem só fica ligada enquanto a seção está na tela
      const st = ScrollTrigger.create({ trigger: secao.current!, start: 'top bottom', end: 'bottom top',
        onToggle: s => { if (s.isActive) addEventListener('scroll', aoRolar, { passive: true }); else { removeEventListener('scroll', aoRolar); esconder(); } } });
      return () => {
        clearTimeout(parar); st.kill();
        lista.removeEventListener('pointermove', aoMover); lista.removeEventListener('pointerleave', aoSair);
        lista.removeEventListener('focusin', aoFocar); lista.removeEventListener('focusout', aoDesfocar);
        removeEventListener('pointermove', aoPonteiro); removeEventListener('scroll', aoRolar);
        document.documentElement.removeEventListener('mouseleave', aoSairJanela);
      };
    });
    return () => mm.revert();
  }, { scope: secao });

  return (
    <section ref={secao} className="secao modalidades" id="modalidades" aria-labelledby="modalidades-titulo" data-cor="#07090A" data-indice="02" data-nome="Modalidades">
      <div className="m-topo">
        <div className="max-w-[560px]">
          <div className="sobe"><Rotulo n="02">Várias modalidades num só app</Rotulo></div>
          <h2 id="modalidades-titulo" className="m-titulo sobe">Escolha o seu esporte. <span className="apoio">A gente acha a sua turma.</span></h2>
        </div>
        <p className="m-sub sobe">Do pedal de sábado à pelada de quarta: escolha o esporte e veja quem já está chamando.</p>
      </div>
      <ul className="m-lista sobe">
        {ESPORTES.map(e => (
          <li key={e.k}>
            <a className="m-item" href="#contato" data-form="lancamento" data-k={e.k}>
              <span className="m-foto" aria-hidden="true">
                {e.foto ? <img src={e.foto} alt="" loading="lazy" width="640" height="857" style={{ objectPosition: e.pos }} /> : <Reservado nome={e.nome} />}
              </span>
              <span className="m-nome">{e.nome}</span>
              <span className="m-desc">{e.desc}<Seta /></span>
              <span className="sr-only">. Participar do lançamento</span>
            </a>
          </li>
        ))}
      </ul>
      {/* foto que segue o cursor: fora da seção (no body), para nenhuma transformação de ancestral deslocar o position:fixed */}
      {createPortal(
        <div ref={cursor} className="m-cursor" aria-hidden="true">
          {ESPORTES.map(e => (
            <div key={e.k} className="m-cursor-foto" data-k={e.k}>
              {e.foto ? <img data-src={e.foto} alt="" width="640" height="857" style={{ objectPosition: e.pos }} /> : <Reservado nome={e.nome} />}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </section>
  );
}
