import { useRef, type ReactNode } from 'react';
import { useCarrossel } from '../hooks/useCarrossel';
import { Linhas, Palavras, Pontos, Rotulo, Setas, VideoFundo, LinkLogin } from './ui';
import { REDES, videoEsporte } from '../lib/ambiente';

const ICONES_REDES: Array<[keyof typeof REDES, string, ReactNode]> = [
  ['instagram', 'Instagram', <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></>],
  ['facebook', 'Facebook', <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z" />],
  ['linkedin', 'LinkedIn', <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v6M8 7.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6" /></>],
];
/* Ícones brancos das redes; sem endereço, ficam visíveis mas sem link */
function Redes() {
  return (
    <ul className="m-0 mt-5 flex list-none gap-2 p-0" aria-label="Redes sociais da NUY Health">
      {ICONES_REDES.map(([k, nome, ic]) => {
        const url = REDES[k];
        const svg = <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ic}</svg>;
        const cls = 'grid size-11 place-items-center rounded-pilula border border-[rgba(255,255,255,.25)] text-branco no-underline transition-colors duration-200 hover:bg-branco hover:text-preto';
        return <li key={k}>{url
          ? <a className={cls} href={url} target="_blank" rel="noopener" aria-label={`${nome} da NUY Health (abre em nova aba)`}>{svg}</a>
          : <span className={cls + ' cursor-default'} role="img" aria-label={`${nome} (em breve)`}>{svg}</span>}</li>;
      })}
    </ul>
  );
}

const PARCEIROS = [
  ['Academias e estúdios', 'Apareça para quem treina perto e traga novos alunos.'],
  ['Arenas e quadras', 'Mostre os horários livres e receba grupos já formados.'],
  ['Profissionais', 'Encontre clientes na região e atenda presencialmente ou por vídeo.'],
];

/* 03. Parceiros */
export function Bonus() {
  return (
    <section className="secao" id="parceiros" aria-labelledby="bonus-titulo" data-cor="#2a0f1c" data-indice="04" data-nome="Parceiros">
      <div className="grid items-center gap-8 nv:grid-cols-[1.15fr_1fr] nv:gap-[clamp(2rem,6vw,6rem)]">
        <div className="moldura aspect-[4/5] nv:order-2 nv:aspect-[5/6]" data-revela-img>
          <VideoFundo deriva="31s" style={{ objectPosition: '60% 50%' }} src={videoEsporte('natacao')} poster="/img/esportes/natacao-poster.webp" data-zoom aria-hidden="true" />
        </div>
        <div>
          <Rotulo n="04">Parceiros · Itabaiana/SE</Rotulo>
          <h2 id="bonus-titulo" className="text-t-medio" data-titulo><Linhas linhas={[['Academias, arenas', ''], ['e profissionais', 'apoio']]} /></h2>
          <p className="texto mt-5">Estamos formando a rede de parceiros para o lançamento. Quem entra agora aparece desde o primeiro dia.</p>
          <ol className="parceiros-lista mx-0 mt-8 mb-0 list-none p-0">
            {PARCEIROS.map(([titulo, texto], k) => (
              <li key={titulo}>
                <span className="parceiros-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
                <span><strong className="block text-branco">{titulo}</strong><span className="text-nevoa">{texto}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <LinkLogin className="bt bt-claro" tipo="parceiro">Quero ser parceiro</LinkLogin>
          </div>
          <p className="texto mt-4 text-[.92rem]">Comercial: <a className="inline-block py-3 font-bold text-branco" href="mailto:comercial@nuyhealth.com.br">comercial@nuyhealth.com.br</a></p>
          <Redes />
        </div>
      </div>
    </section>
  );
}

/* 7. História (presa na tela) */
export function Historia() {
  return (
    <section className="historia" id="historia" aria-labelledby="historia-titulo" data-cor="#07090A" data-indice="05" data-nome="História">
      <div className="palco">
        <div className="absolute inset-0 -z-2" aria-hidden="true">
          <VideoFundo className="size-full object-cover" deriva="27s" src={videoEsporte('volei')} poster="/img/esportes/volei-poster.webp" data-hist-img />
        </div>
        <div className="px-lado" data-hist-texto>
          <Rotulo n="05">Sua cidade, sua rede</Rotulo>
          <h2 id="historia-titulo" className="text-historia"><Linhas linhas={[['Treine junto.', ''], ['Evolua conectado.', 'sol']]} /></h2>
          <p className="historia-frase mt-8 max-w-[52rem] text-historia-texto text-branco" data-hist-frase><Palavras texto="O app esportivo que reúne parceiros de treino, quadras, eventos, especialistas e inteligência artificial num só lugar. Abra o mapa e veja quem corre no seu bairro, onde tem quadra livre hoje à noite e qual evento começa no fim de semana." /></p>
        </div>
      </div>
    </section>
  );
}


const CARTOES = [
  { href: '#historia', img: '/img/nuyvii/explore-comunidade.webp', w: 896, h: 1200, pos: '50% 50%', titulo: 'Comunidade', texto: 'Feed, stories e chat com quem treina com você.' },
  { href: '#videos', img: '/img/nuyvii/explore-performance.webp', w: 896, h: 1200, pos: '50% 50%', titulo: 'Performance e IA', texto: 'Foto do prato, Personal IA e evolução no avatar 3D.' },
  { href: '#premium', img: '/img/nuyvii/explore-gamificacao.webp', w: 896, h: 1200, pos: '50% 50%', titulo: 'Gamificação', texto: 'Missões, sequência de dias e ranking entre amigos.' },
  { href: '#loja', img: '/img/nuyvii/explore-loja.webp', w: 896, h: 1200, pos: '50% 50%', titulo: 'Loja', texto: 'Equipamento com vantagens para assinantes.' },
];

// no computador (a partir de 1024px) o Explore é uma grade em blocos, não um carrossel (lido ao abrir a página)
const grade = matchMedia('(min-width: 1024px)').matches;

/* 05. Explore: carrossel no celular, grade em blocos no computador */
export function Explore() {
  const ref = useRef<HTMLElement>(null);
  useCarrossel(ref);
  return (
    <section ref={ref} className="secao" id="explore" aria-labelledby="explore-titulo" data-cor="#07090A" data-indice="06" data-nome="Explore">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Rotulo n="06">Explore</Rotulo>
          <h2 id="explore-titulo" className="text-t-medio" data-titulo><Linhas linhas={[['Tudo num', ''], ['só app', 'apoio']]} /></h2>
        </div>
        <div className="lg:hidden"><Setas alvo="explore-trilho" anterior="Cartão anterior" proximo="Próximo cartão" /></div>
      </div>
      <div className="car" {...(grade ? {} : { role: 'region', 'aria-roledescription': 'carrossel', 'aria-label': 'Recursos do app' })}>
        <ul className="car-trilho cartoes" id="explore-trilho" data-car-trilho data-blocos>
          {CARTOES.map((c, k) => (
            <li key={c.titulo} {...(grade ? {} : { role: 'group', 'aria-roledescription': 'slide', 'aria-label': `${k + 1} de ${CARTOES.length}` })}>
              <a className="cartao relative isolate block aspect-[3/4] overflow-hidden rounded-cartao bg-grafite no-underline lg:aspect-auto lg:h-full" href={c.href} data-bloco>
                <img className="absolute inset-0 -z-2 size-full object-cover" src={c.img} alt="" loading="lazy" width={c.w} height={c.h} style={{ objectPosition: c.pos }} />
                <span className="cartao-n" aria-hidden="true">{String(k + 1).padStart(2, '0')} / {String(CARTOES.length).padStart(2, '0')}</span>
                <span className="cartao-ir" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 11 11 5M6 5h5v5" /></svg></span>
                <div className="absolute inset-x-5 bottom-5 lg:inset-x-6 lg:bottom-6">
                  <h3 className="text-cartao lg:text-cartao-mesa">{c.titulo}</h3>
                  <p className="mt-2 max-w-[24rem] text-[.92rem] text-nevoa-clara">{c.texto}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:hidden"><Pontos total={CARTOES.length} /></div>
    </section>
  );
}

const PRODUTOS = [
  { img: '/img/nuyvii/loja-calcados.webp', w: 1200, h: 896, alt: 'Vendedor mostra um tênis de corrida a uma cliente na loja', titulo: 'Calçados', texto: 'Tênis de corrida, treino e quadra, com ajuda para escolher o seu.' },
  { img: '/img/nuyvii/loja-roupas.webp', w: 1200, h: 896, alt: 'Prateleiras com camisetas dobradas, garrafas e bolas', titulo: 'Roupas e acessórios', texto: 'Camisetas, garrafas, bolas e mais. Vantagens para assinantes.' },
];

/* 9. Loja */
export function Loja() {
  return (
    <section className="secao" id="loja" aria-labelledby="loja-titulo" data-cor="#140a0e" data-indice="07" data-nome="Loja">
      <Rotulo n="07">Loja NUY Health</Rotulo>
      <h2 id="loja-titulo" className="text-t-medio" data-titulo><Linhas linhas={[['Equipado', ''], ['sem sair do app', 'apoio']]} /></h2>
      <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-[1.45fr_1fr] md:items-end">
        {PRODUTOS.map((p, k) => (
          <a key={p.titulo} className="produto flex flex-col no-underline" href="#baixar" data-revela-card>
            <span className={`foto block overflow-hidden rounded-cartao bg-grafite ${k === 0 ? 'aspect-[5/4] md:aspect-[4/3]' : 'aspect-[5/4] md:aspect-[4/5]'}`}><img className="size-full object-cover" src={p.img} alt={p.alt} loading="lazy" width={p.w} height={p.h} /></span>
            <span className="mt-5 flex flex-col gap-2 border-t border-[rgba(255,255,255,.12)] pt-5">
              <span className="text-[.75rem] font-bold tracking-[.16em] text-nevoa uppercase tabular-nums" aria-hidden="true">{String(k + 1).padStart(2, '0')} / {String(PRODUTOS.length).padStart(2, '0')}</span>
              <h3 className="text-produto">{p.titulo}</h3>
              <p className="text-nevoa">{p.texto}</p>
              <span className="produto-cta mt-auto inline-flex items-center gap-2 pt-3 text-[.85rem] font-bold tracking-[.06em] text-laranja uppercase">Comprar no app <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* Baixe o app (antes das novidades) */
export function Baixar() {
  return (
    <section className="faixa" id="baixar" aria-labelledby="baixar-titulo" data-cor="#07090A" data-indice="09" data-nome="Lançamento">
      <div className="absolute inset-0 -z-2" aria-hidden="true">
        <VideoFundo className="size-full object-cover" deriva="29s" src={videoEsporte('corrida')} poster="/img/esportes/corrida-poster.webp" data-paralaxe />
      </div>
      <div>
        <Rotulo n="09">Pré-lançamento · Itabaiana/SE</Rotulo>
        <h2 id="baixar-titulo" className="text-t-grande" data-titulo><Linhas linhas={[['Participe do', ''], ['lançamento', 'sol']]} /></h2>
        <p className="texto mt-5">Deixe seu contato e avisamos você primeiro quando a NUY Health abrir. O app chega à App Store e ao Google Play no lançamento.</p>
        <div className="flex flex-wrap gap-3">
          <LinkLogin className="bt bt-claro mt-7">Quero praticar</LinkLogin>
          <LinkLogin className="bt bt-linha mt-7" tipo="parceiro">Quero ser parceiro</LinkLogin>
        </div>
      </div>
    </section>
  );
}

const NOTICIAS = [
  { img: '/img/esportes/centro.webp', w: 947, h: 530, titulo: 'Título da notícia 1' },
  { img: '/img/esportes/orientacao.webp', w: 947, h: 527, titulo: 'Título da notícia 2' },
  { img: '/img/esportes/nutricao.webp', w: 900, h: 542, titulo: 'Título da notícia 3' },
];

/* 10. Novidades (notícias ainda são espaço reservado: o cliente vai enviar as reais) */
export function Novidades() {
  const ref = useRef<HTMLElement>(null);
  useCarrossel(ref);
  return (
    <section ref={ref} className="secao" id="novidades" aria-labelledby="novidades-titulo" data-cor="#07090A">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="rotulo">Novidades</span>
          <h2 id="novidades-titulo" className="text-t-medio" data-titulo><Linhas linhas={[['Últimas', ''], ['notícias', 'vazado']]} /></h2>
        </div>
        <Setas alvo="novidades-trilho" anterior="Notícia anterior" proximo="Próxima notícia" />
      </div>
      <div className="car" role="region" aria-roledescription="carrossel" aria-label="Últimas notícias">
        <ul className="car-trilho noticias" id="novidades-trilho" data-car-trilho tabIndex={0}>
          {NOTICIAS.map((n, k) => (
            <li key={n.titulo} role="group" aria-roledescription="slide" aria-label={`${k + 1} de ${NOTICIAS.length}`}>
              <article className="overflow-hidden rounded-cartao border border-[rgba(255,255,255,.08)] bg-grafite" data-revela-card>
                <div className="aspect-video overflow-hidden"><img className="size-full object-cover" src={n.img} alt="" loading="lazy" width={n.w} height={n.h} /></div>
                <div className="p-5"><time className="text-[.75rem] font-bold tracking-[.14em] text-laranja uppercase">Em breve</time><h3 className="mt-2 text-[1.15rem] leading-[1.1]">{n.titulo}</h3></div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <Pontos total={NOTICIAS.length} />
    </section>
  );
}
