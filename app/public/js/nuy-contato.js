/* =========================================================
   NUY Health · formulários de pré-lançamento e de parceria
   Qualquer elemento com data-form="lancamento" ou data-form="parceiro" abre a janela.
   Os envios vão para o e-mail comercial pelo FormSubmit (formsubmit.co).
   ATENÇÃO: o primeiro envio dispara um e-mail de ativação para DESTINO;
   alguém precisa clicar no link desse e-mail uma vez para liberar o recebimento.
   ========================================================= */
(function () {
'use strict';
const DESTINO = 'comercial@nuyhealth.com.br';
const ENDPOINT = 'https://formsubmit.co/ajax/' + DESTINO;
const PRIVACIDADE = window.NUY_PRIVACIDADE || 'politica-de-privacidade.html';
const COR = window.NUY_COR || '#8BE04E';

const css = `
.nf-fundo{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:16px;visibility:hidden;pointer-events:none}
.nf-fundo:before{content:"";position:absolute;inset:0;background:rgba(5,6,7,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transition:opacity .3s cubic-bezier(.23,1,.32,1)}
.nf-fundo.on{visibility:visible;pointer-events:auto}
.nf-fundo.on:before{opacity:1}
.nf{position:relative;width:min(560px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:#12161A;color:#F4F7F5;border:1px solid rgba(255,255,255,.12);border-radius:var(--nf-raio,18px);padding:30px 28px 26px;font-family:inherit;box-shadow:0 40px 120px rgba(0,0,0,.6);
  opacity:0;transform:translateY(16px) scale(.97);transform-origin:var(--nf-ox,50%) var(--nf-oy,100%);transition:opacity .22s cubic-bezier(.23,1,.32,1),transform .32s cubic-bezier(.23,1,.32,1);will-change:transform,opacity}
.nf-fundo.on .nf{opacity:1;transform:none}
.nf-fundo.saindo:before{opacity:0;transition-duration:.2s}
.nf-fundo.saindo .nf{opacity:0;transform:translateY(8px) scale(.98);transition:opacity .16s cubic-bezier(.23,1,.32,1),transform .2s cubic-bezier(.23,1,.32,1)}
.nf .nf-corpo.troca{animation:nfTroca .38s cubic-bezier(.2,.8,.2,1)}
@keyframes nfTroca{from{opacity:0;transform:translateX(var(--nf-dir,16px))}to{opacity:1;transform:none}}
.nf .nf-feito svg{animation:nfOk .6s cubic-bezier(.16,1.3,.3,1) both}
.nf .nf-feito svg path{stroke-dasharray:24;stroke-dashoffset:24;animation:nfTraco .5s .25s ease-out forwards}
@keyframes nfOk{from{transform:scale(.5);opacity:0}to{transform:none;opacity:1}}
@keyframes nfTraco{to{stroke-dashoffset:0}}
.nf-abas button{transition:background .25s,color .25s}
@media (max-width:520px){
  .nf-fundo{place-items:end center;padding:0}
  .nf-fundo:before{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(5,6,7,.86)}
  .nf{width:100%;max-height:92dvh;border-radius:22px 22px 0 0;opacity:1;transform:translateY(100%);transform-origin:50% 100%;transition:transform .34s cubic-bezier(.32,.72,0,1);will-change:transform}
  .nf-fundo.saindo .nf{opacity:1;transform:translateY(100%);transition:transform .24s cubic-bezier(.32,.72,0,1)}
}
.nf h2{font-size:clamp(22px,3vw,30px);line-height:1.1;margin:0 0 8px;font-weight:800;padding-right:52px}
.nf .nf-sub{color:#A3ABA8;font-size:15px;margin:0 0 20px;line-height:1.5}
.nf-abas{display:flex;gap:6px;margin:0 0 20px;padding:4px;background:rgba(255,255,255,.05);border-radius:calc(var(--nf-raio,18px) - 6px)}
.nf-abas button{flex:1;min-height:44px;border:0;border-radius:calc(var(--nf-raio,18px) - 8px);background:none;color:#C9D0CD;font:inherit;font-weight:700;font-size:14px;cursor:pointer}
.nf-abas button[aria-selected="true"]{background:${COR};color:#0B0D0E}
.nf form{display:grid;gap:14px}
.nf .nf-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.nf label{display:grid;gap:6px;font-size:14px;font-weight:600;color:#DDE3E0}
.nf input,.nf select,.nf textarea{width:100%;min-height:48px;padding:10px 14px;border-radius:calc(var(--nf-raio,18px) - 8px);border:1px solid rgba(255,255,255,.18);background:#0B0D0E;color:#F4F7F5;font:inherit;font-size:16px}
.nf textarea{min-height:90px;resize:vertical}
.nf input:focus,.nf select:focus,.nf textarea:focus{outline:2px solid ${COR};outline-offset:1px;border-color:transparent}
.nf [aria-invalid="true"]{border-color:#FF8A7A}
.nf .nf-ok{display:flex;gap:10px;align-items:flex-start;font-weight:500;font-size:13.5px;color:#A3ABA8;line-height:1.45}
.nf .nf-ok input{width:22px;min-height:22px;height:22px;flex:none;margin-top:1px;accent-color:${COR}}
.nf .nf-ok a{color:${COR}}
.nf .nf-enviar{min-height:52px;border:0;border-radius:calc(var(--nf-raio,18px) - 8px);background:${COR};color:#0B0D0E;font:inherit;font-weight:800;font-size:16px;cursor:pointer}
.nf .nf-enviar:disabled{opacity:.6;cursor:wait}
.nf .nf-msg{min-height:20px;font-size:14px;font-weight:600;margin:0}
.nf .nf-msg.erro{color:#FF8A7A}.nf .nf-msg.certo{color:${COR}}
.nf .nf-fechar{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.06);color:#F4F7F5;font-size:22px;line-height:1;cursor:pointer}
.nf .nf-alt{margin:14px 0 0;font-size:13.5px;color:#A3ABA8;text-align:center}
.nf .nf-alt a{color:#F4F7F5;font-weight:700}
.nf .nf-hp{position:absolute;left:-9999px}
.nf .nf-feito{text-align:center;padding:20px 0 6px}
.nf .nf-feito svg{width:56px;height:56px;color:${COR};margin:0 auto 14px}
.nf :focus-visible{outline:2px solid ${COR};outline-offset:2px}
.nf:focus{outline:none}
.nf fieldset{margin:0;padding:0;border:0;min-width:0;display:grid;gap:8px}
.nf legend{padding:0;margin:0 0 8px;font-size:14px;font-weight:600;color:#DDE3E0}
.nf .nf-ast{color:${COR};margin-left:2px}
.nf .nf-opc{color:#8D9692;font-weight:500}
.nf .nf-obrig{margin:-6px 0 0;font-size:13px;color:#A3ABA8}
.nf .nf-chips{display:flex;flex-wrap:wrap;gap:8px}
.nf .nf-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid rgba(255,255,255,.18);border-radius:999px;font-weight:600;font-size:14px;color:#DDE3E0;cursor:pointer;transition:border-color .16s cubic-bezier(.23,1,.32,1),background-color .16s cubic-bezier(.23,1,.32,1)}
.nf .nf-chip:hover{border-color:rgba(255,255,255,.4)}
.nf .nf-chip:has(input:checked){border-color:${COR};background:color-mix(in srgb,${COR} 14%,transparent);color:#F4F7F5}
.nf .nf-chip input{width:18px;height:18px;min-height:18px;margin:0;padding:0;accent-color:${COR}}
.nf fieldset[aria-invalid="true"] .nf-chip{border-color:#FF8A7A}
.nf .nf-priv{margin:-4px 0 0;font-size:13px;color:#A3ABA8;text-align:center}
.nf .nf-priv a{color:#F4F7F5;font-weight:700}
.nf .nf-dica{font-size:12.5px;font-weight:500;color:#8D9692}
.nf .nf-local{display:grid;gap:5px;font-size:14px;font-weight:600;color:#DDE3E0;align-content:start}
.nf .nf-local-valor{display:flex;align-items:center;gap:8px;min-height:44px;margin:0;padding:8px 12px;border-radius:calc(var(--nf-raio,18px) - 8px);border:1px dashed rgba(255,255,255,.22);background:rgba(255,255,255,.03);color:#F4F7F5;font-size:16px;font-weight:700}
.nf .nf-local-valor svg{width:16px;height:16px;flex:none;color:${COR}}
/* Sem barra de rolagem: no computador o modal é largo e compacto para caber na tela;
   em telas baixas (celular) ele ainda rola com o dedo/roda, só que sem a barra aparente */
.nf{width:min(780px,100%);padding:26px 30px 20px;scrollbar-width:none;-ms-overflow-style:none}
.nf::-webkit-scrollbar{display:none}
.nf h2{font-size:clamp(20px,2.3vw,26px);margin-bottom:6px}
.nf .nf-sub{font-size:14.5px;margin-bottom:16px;max-width:60ch}
.nf-abas{margin-bottom:16px}
.nf form{gap:12px}
.nf label{gap:5px}
.nf input,.nf select{min-height:44px;padding:8px 12px}
.nf .nf-chips{gap:6px}
.nf .nf-chip{min-height:40px;padding:0 13px}
.nf .nf-msg{min-height:0}
.nf .nf-msg:empty{display:none}
.nf .nf-enviar{min-height:48px}
.nf .nf-alt{margin-top:10px}
@media (max-width:520px){.nf{padding:26px 18px 20px}.nf .nf-2{grid-template-columns:1fr}.nf .nf-chip{min-height:44px}.nf input,.nf select{min-height:48px}}
@media (prefers-reduced-motion:reduce){.nf-fundo:before,.nf{transition:opacity .15s!important;transform:none!important}.nf .nf-corpo.troca,.nf .nf-feito svg,.nf .nf-feito svg path{animation:none!important;stroke-dashoffset:0}}`;

const opt = a => a.map(x => `<option>${x}</option>`).join('');
const ast = '<span class="nf-ast" aria-hidden="true">*</span>';
const opc = ' <span class="nf-opc">(opcional)</span>';
const chips = (nome, tipo, itens) => `<div class="nf-chips">${itens.map(x => `<label class="nf-chip"><input type="${tipo}" name="${nome}" value="${x}"> ${x}</label>`).join('')}</div>`;

// Cidade e estado fixos: o lançamento é em Itabaiana/SE. Aparece como informação (não é campo para preencher)
// e vai no envio pelos campos ocultos, para o registro continuar com cidade e estado.
const CIDADE = 'Itabaiana', ESTADO = 'SE';
const local = `
      <div class="nf-local">
        <span>Cidade e estado</span>
        <p class="nf-local-valor"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 14.5s4.5-4.2 4.5-8a4.5 4.5 0 0 0-9 0c0 3.8 4.5 8 4.5 8z"/><circle cx="8" cy="6.5" r="1.6"/></svg>${CIDADE}/${ESTADO} <span class="nf-dica">· cidade do lançamento</span></p>
        <input type="hidden" name="Cidade" value="${CIDADE}">
        <input type="hidden" name="Estado" value="${ESTADO}">
      </div>`;
const zap = `<label><span>WhatsApp com DDD${ast}</span><input name="WhatsApp" type="tel" inputmode="tel" autocomplete="tel" placeholder="(79) 9 0000-0000" pattern="[\\d\\s()+.-]{10,}" required></label>`;
const novidades = `<label class="nf-ok"><input type="checkbox" name="Receber novidades pelo WhatsApp" value="Sim"> <span>Quero receber novidades e oportunidades da NUY pelo WhatsApp.</span></label>`;

const FORMS = {
  lancamento: {
    aba: 'Quero praticar',
    tipo: 'Usuário',
    titulo: 'Seu próximo movimento começa aqui',
    sub: 'Já pratica alguma atividade ou quer começar? Conte o que você procura e acompanhe as novidades da NUY na sua região.',
    assunto: 'NUY Health · cadastro de usuário',
    botao: 'Quero conhecer a NUY',
    ok: 'Pronto! Seu interesse foi registrado.',
    okSub: 'Você receberá informações sobre as novidades da NUY na sua região.',
    html: `
      <div class="nf-2">
        <label><span>Nome completo${ast}</span><input name="Nome completo" autocomplete="name" required></label>
        ${zap}
      </div>
      <div class="nf-2">
        ${local}
        <label><span>E-mail${opc}</span><input name="E-mail" type="email" autocomplete="email"></label>
      </div>
      <fieldset data-grupo-obrigatorio="Escolha pelo menos uma atividade.">
        <legend>Quais atividades despertam seu interesse?${ast} <span class="nf-dica">Pode marcar mais de uma.</span></legend>
        ${chips('Atividades de interesse', 'checkbox', ['Musculação', 'Corrida', 'Futebol', 'Vôlei', 'Natação', 'Ciclismo', 'Lutas', 'Pilates', 'Outras'])}
      </fieldset>
      <fieldset>
        <legend>Como está sua rotina de atividades?${opc}</legend>
        ${chips('Rotina de atividades', 'radio', ['Quero começar', 'Quero voltar a praticar', 'Já pratico regularmente'])}
      </fieldset>`
  },
  parceiro: {
    aba: 'Quero ser parceiro',
    tipo: 'Parceiro',
    titulo: 'Faça parte da rede NUY',
    sub: 'Você representa uma academia, arena ou espaço esportivo? Atua como profissional do esporte? Cadastre seu interesse em fazer parte da NUY.',
    assunto: 'NUY Health · cadastro de parceiro',
    botao: 'Quero ser parceiro NUY',
    ok: 'Recebemos seu cadastro!',
    okSub: 'A equipe NUY entrará em contato para conhecer seu trabalho e conversar sobre a parceria.',
    html: `
      <div class="nf-2">
        <label><span>Nome do responsável${ast}</span><input name="Nome do responsável" autocomplete="name" placeholder="Nome completo" required></label>
        <label><span>Nome do negócio ou nome profissional${ast}</span><input name="Nome do negócio ou profissional" autocomplete="organization" required></label>
      </div>
      <div class="nf-2">
        <label><span>Tipo de parceiro${ast}</span><select name="Tipo de parceiro" required><option value="">Escolha</option>${opt(['Academia', 'Arena ou quadra', 'Estúdio', 'Profissional autônomo', 'Outro'])}</select></label>
        ${local}
      </div>
      <div class="nf-2">
        ${zap}
        <label><span>E-mail${ast}</span><input name="E-mail" type="email" autocomplete="email" required></label>
      </div>
      <div class="nf-2">
        <label><span>Atividades ou serviços oferecidos${ast}</span><input name="Atividades ou serviços" maxlength="160" placeholder="Ex.: musculação, natação, vôlei" required></label>
        <label><span>Instagram ou site${opc}</span><input name="Instagram ou site" autocomplete="url" placeholder="@seunegocio ou seusite.com.br"></label>
      </div>`
  }
};


let fundo, caixa, atual = 'lancamento', voltar = null;

function montar() {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  fundo = document.createElement('div');
  fundo.className = 'nf-fundo';
  fundo.innerHTML = `<div class="nf" role="dialog" aria-modal="true" aria-labelledby="nfTit" tabindex="-1">
    <button type="button" class="nf-fechar" aria-label="Fechar">×</button>
    <div class="nf-corpo"></div>
    <p class="nf-alt">Prefere falar direto? <a href="mailto:${DESTINO}">${DESTINO}</a></p>
  </div>`;
  document.body.appendChild(fundo);
  caixa = fundo.querySelector('.nf');
  fundo.addEventListener('click', e => { if (e.target === fundo || e.target.closest('.nf-fechar')) fechar(); });
  document.addEventListener('keydown', e => {
    if (!fundo.classList.contains('on') || fundo.classList.contains('saindo')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') {
      const f = [...caixa.querySelectorAll('a,button,input,select,textarea')].filter(x => !x.disabled && x.offsetParent);
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
}

function render(tipo, trocando) {
  const antes = atual; atual = tipo;
  const F = FORMS[tipo];
  caixa.querySelector('.nf-corpo').innerHTML = `
    <h2 id="nfTit">${F.titulo}</h2>
    <p class="nf-sub">${F.sub}</p>
    <div class="nf-abas" role="tablist" aria-label="Tipo de cadastro">
      <button type="button" role="tab" data-aba="lancamento" aria-selected="${tipo === 'lancamento'}">${FORMS.lancamento.aba}</button>
      <button type="button" role="tab" data-aba="parceiro" aria-selected="${tipo === 'parceiro'}">${FORMS.parceiro.aba}</button>
    </div>
    <form novalidate>
      <p class="nf-obrig">Campos com <span class="nf-ast">*</span> são obrigatórios.</p>
      ${F.html}
      <input class="nf-hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      ${novidades}
      <p class="nf-msg" role="status" aria-live="polite"></p>
      <button type="submit" class="nf-enviar">${F.botao}</button>
      <p class="nf-priv">Ao enviar, você concorda com a <a href="${PRIVACIDADE}" target="_blank" rel="noopener">Política de Privacidade<span class="nf-hp"> (abre em nova aba)</span></a>.</p>
    </form>`;
  const corpo = caixa.querySelector('.nf-corpo');
  if (trocando) { corpo.style.setProperty('--nf-dir', tipo === 'parceiro' ? '16px' : '-16px'); corpo.classList.remove('troca'); void corpo.offsetWidth; corpo.classList.add('troca'); }
  caixa.querySelectorAll('[data-aba]').forEach(b => b.onclick = () => { if (b.dataset.aba === atual) return; render(b.dataset.aba, true); caixa.querySelector('[data-aba="' + b.dataset.aba + '"]').focus(); });
  const form = caixa.querySelector('form');
  form.addEventListener('submit', enviar);
  // ao marcar uma atividade, o aviso de grupo obrigatório some
  form.querySelectorAll('[data-grupo-obrigatorio]').forEach(g => g.addEventListener('change', () => g.removeAttribute('aria-invalid')));
}

async function enviar(e) {
  e.preventDefault();
  const f = e.currentTarget, msg = f.querySelector('.nf-msg'), bt = f.querySelector('.nf-enviar');
  msg.className = 'nf-msg'; msg.textContent = '';
  let ruim = null;
  f.querySelectorAll('input,select,textarea').forEach(i => {
    i.removeAttribute('aria-invalid');
    if (i.name === '_honey') return;
    // (a cidade fica desativada enquanto a lista carrega; desativado passaria na validação sem valor)
    if ((!i.checkValidity() || (i.disabled && i.required)) && !ruim) ruim = i;
  });
  if (ruim) {
    ruim.setAttribute('aria-invalid', 'true');
    msg.className = 'nf-msg erro';
    msg.textContent = ruim.type === 'email' ? 'Confira o e-mail, por exemplo nome@email.com.' :
      ruim.type === 'tel' ? 'Confira o WhatsApp com DDD, por exemplo (79) 9 0000-0000.' :
      ruim.name === 'Cidade' ? 'Escolha o estado e a cidade.' :
      ruim.tagName === 'SELECT' ? 'Escolha uma opção para continuar.' : 'Preencha este campo para continuar.';
    ruim.focus(); return;
  }
  // grupos de múltipla escolha obrigatórios (pelo menos uma marcada)
  for (const g of f.querySelectorAll('[data-grupo-obrigatorio]')) {
    g.removeAttribute('aria-invalid');
    if (!g.querySelector('input:checked')) {
      g.setAttribute('aria-invalid', 'true');
      msg.className = 'nf-msg erro'; msg.textContent = g.dataset.grupoObrigatorio;
      g.querySelector('input').focus(); return;
    }
  }
  const fd = new FormData(f);
  if (fd.get('_honey')) return;
  fd.delete('_honey');
  // registro interno: tipo de contato, data do cadastro e a escolha sobre novidades (sim ou não, sempre explícito)
  const dados = { 'Tipo de contato': FORMS[atual].tipo,
    'Data do cadastro': new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) };
  for (const k of new Set(fd.keys())) dados[k] = fd.getAll(k).join(', ');
  dados['Receber novidades pelo WhatsApp'] = fd.get('Receber novidades pelo WhatsApp') ? 'Sim' : 'Não';
  dados._subject = FORMS[atual].assunto;
  dados._template = 'table';
  dados._captcha = 'false';
  dados['Página'] = location.href.split('#')[0];
  bt.disabled = true; bt.textContent = 'Enviando…';
  try {
    const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(dados) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === 'false' || j.success === false) throw new Error(j.message || 'falha');
    caixa.querySelector('.nf-corpo').innerHTML = `<div class="nf-feito"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><h2 id="nfTit" tabindex="-1">${FORMS[atual].ok}</h2><p class="nf-sub">${FORMS[atual].okSub}</p></div>`;
    caixa.querySelector('.nf-fechar').focus();
  } catch (err) {
    bt.disabled = false; bt.textContent = FORMS[atual].botao;
    msg.className = 'nf-msg erro';
    msg.textContent = `Não foi possível enviar agora. Tente de novo ou escreva para ${DESTINO}.`;
  }
}

function abrir(tipo, origem) {
  if (!fundo) montar();
  voltar = origem || document.activeElement;
  render(tipo === 'parceiro' ? 'parceiro' : 'lancamento');
  // veio de uma modalidade (data-k)? já marca a atividade correspondente, se ela existir no formulário
  const ATIV = { corrida: 'Corrida', volei: 'Vôlei', futebol: 'Futebol', natacao: 'Natação', pedal: 'Ciclismo', academia: 'Musculação' };
  const k = origem && origem.dataset && ATIV[origem.dataset.k];
  if (k) { const c = caixa.querySelector(`input[name="Atividades de interesse"][value="${k}"]`); if (c) c.checked = true; }
  if (voltar && voltar.getBoundingClientRect && innerWidth > 520) {
    const b = voltar.getBoundingClientRect();
    caixa.style.setProperty('--nf-ox', Math.round(((b.left + b.width / 2) / innerWidth) * 100) + '%');
    caixa.style.setProperty('--nf-oy', b.top > innerHeight / 2 ? '100%' : '0%');
  }
  clearTimeout(fundo._t);
  fundo.classList.remove('saindo');
  void caixa.offsetWidth;
  fundo.classList.add('on');
  document.dispatchEvent(new CustomEvent('nuy:modal', { detail: true }));   // a página pausa vídeos e fibras de fundo
  document.documentElement.style.overflow = 'hidden';
  if (matchMedia('(max-width: 520px), (pointer: coarse)').matches) caixa.focus({ preventScroll: true });
  else setTimeout(() => { const i = caixa.querySelector('input:not(.nf-hp),select'); i && i.focus(); }, 60);
}
function fechar() {
  if (!fundo.classList.contains('on') || fundo.classList.contains('saindo')) return;
  fundo.classList.add('saindo');
  document.dispatchEvent(new CustomEvent('nuy:modal', { detail: false }));
  clearTimeout(fundo._t);
  fundo._t = setTimeout(() => fundo.classList.remove('on', 'saindo'), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320);
  document.documentElement.style.overflow = '';
  voltar && voltar.focus && voltar.focus();
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-form]');
  if (!a) return;
  e.preventDefault(); e.stopPropagation();
  abrir(a.dataset.form, a);
}, true);
window.nuyForm = abrir;
})();
