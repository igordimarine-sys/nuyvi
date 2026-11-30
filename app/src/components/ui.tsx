import { useLayoutEffect, useRef, type CSSProperties, type ReactNode, type VideoHTMLAttributes } from 'react';
import { registrarFundo, type Video } from '../lib/midia';
import { LINKS_APP } from '../lib/ambiente';

/* Setas do carrossel. aria-controls aponta para a lista que rola. */
export function Setas({ alvo, anterior, proximo }: { alvo: string; anterior: string; proximo: string }) {
  return (
    <div className="setas">
      <button type="button" className="seta" data-car-ant aria-controls={alvo}><span className="sr-only">{anterior}</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg></button>
      <button type="button" className="seta" data-car-prox aria-controls={alvo}><span className="sr-only">{proximo}</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg></button>
    </div>
  );
}

/* Pontos do carrossel (o estado "atual" é marcado pelo useCarrossel) */
export function Pontos({ total }: { total: number }) {
  return <div className="pontos" data-car-pontos aria-hidden="true">{Array.from({ length: total }, (_, k) => <span key={k} />)}</div>;
}

/* Título em linhas: cada linha sobe por trás de uma máscara. estilo: '' | 'vazado' | 'sol' | 'apoio' */
export function Linhas({ linhas }: { linhas: Array<[string, '' | 'vazado' | 'sol' | 'apoio']> }) {
  return <>{linhas.map(([texto, estilo], k) => <span key={k} className="t-linha"><span className={estilo || undefined}>{texto}</span></span>)}</>;
}

/* Rótulo de seção com número ("03 — Parceiros"): a camada de informação pequena que equilibra os títulos grandes */
export function Rotulo({ n, children, className = '' }: { n: string; children: ReactNode; className?: string }) {
  return <span className={`rotulo ${className}`}><span className="rotulo-n">{n}</span><span className="rotulo-linha" aria-hidden="true" />{children}</span>;
}

/* Texto dividido em palavras (a História acende palavra por palavra com a rolagem). Leitores de tela leem o texto normal. */
export function Palavras({ texto }: { texto: string }) {
  return <><span className="sr-only">{texto}</span><span aria-hidden="true">{texto.split(' ').map((p, k) => <span key={k} className="palavra">{p}{' '}</span>)}</span></>;
}

/* Vídeo de fundo: só toca quando está na tela (muted, playsinline, loop; baixa com uma tela de antecedência) */
export function VideoFundo({ deriva, style, ...props }: VideoHTMLAttributes<HTMLVideoElement> & { deriva?: string; 'data-zoom'?: boolean; 'data-paralaxe'?: boolean; 'data-hist-img'?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useLayoutEffect(() => registrarFundo(ref.current as Video), []);
  const estilo = deriva ? { ...style, '--deriva': deriva } as CSSProperties : style;
  return <video ref={ref} muted loop playsInline preload="none" disablePictureInPicture data-fundo-video data-deriva={deriva} style={estilo} {...props} />;
}

/* Pré-lançamento: abre o formulário (public/js/nuy-contato.js). tipo "lancamento" ou "parceiro" */
export function LinkLogin({ className, children, tipo = 'lancamento', ...props }: { className: string; children: ReactNode; tipo?: 'lancamento' | 'parceiro'; 'aria-label'?: string }) {
  return <a className={className} href="#contato" data-form={tipo} {...props}>{children}</a>;
}

/* Link de loja de aplicativo: abre em nova aba quando houver endereço; senão fica desativado ("Em breve") */
export function LinkLoja({ loja, className, children }: { loja: keyof typeof LINKS_APP; className?: string; children: ReactNode }) {
  const u: string = LINKS_APP[loja];
  if (u !== '#') return <a className={className} href={u} data-loja={loja} target="_blank" rel="noopener">{children}<span className="sr-only"> (abre em nova aba)</span></a>;
  return <a className={className} href="#" data-loja={loja} aria-disabled="true" title="Em breve" onClick={e => e.preventDefault()}>{children}</a>;
}
