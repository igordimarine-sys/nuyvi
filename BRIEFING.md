# NUYVII (NUY Health) — cópia do nuyvi com vídeos de fundo novos

Criado em 25/11/2026 a partir de `projetos/nuyvi/app` (o nuyvi continua intacto). Só a versão React (`app/`).

- **Vídeos de fundo trocados** (os antigos tinham ~5 s e o recomeço travava):
  - `ciclismo.mp4`: Google Flow, Omni 1.2 Flash, 10 s.
  - `corrida.mp4` e `natacao.mp4`: Google Flow, Veo 3.1 Lite, 8 s.
  - `volei.mp4`: Google Flow, Omni 1.2 Flash, 10 s.
  - Originais do Flow em `assets/flow-videos/`. Tratamento: `fim` se funde ao começo em 1 s (loop sem salto), H.264 720p em alta qualidade (CRF 18, até 5,5 Mbps), keyframe a cada 1 s, faststart, sem áudio. Script: veja a seção "Como refazer".
- "Últimas notícias" escondida (também no nuyvi), menu "Novidades" trocado por "Parceiros".
- **Endereço principal (27/11/2026):** https://nuyhealth.vercel.app (domínio do projeto `nuyvii` na Vercel; https://nuyvii.vercel.app continua funcionando). Publicar: `vercel deploy --prod` dentro de `app/`.
- **Apresentação da landing:** https://claude.ai/artifact/TnptczYrMVmP7Am2c5jVBk
- **Rodar:** `cd app && npm run dev` (ou `npm run build` e servir `dist/`).

## Como refazer o loop de um vídeo
ffmpeg: corta os últimos 1 s, faz `xfade` deles com o primeiro 1 s e coloca no fim; codifica com `-crf 18 -tune film -maxrate 5500k -g 24 -movflags +faststart -an`.

## Ajustes de 25/11/2026 (tarde)
- Travamentos: removida a animação "deriva" (zoom infinito) dos vídeos; zooms da rolagem reduzidos (1,08 / 1,1 / 1,12); fibras WebGL desligadas nas seções com vídeo de fundo; vídeos em camada própria.
- Imagens novas (Google Flow, Nano Banana 2.1, 1K) em `app/public/img/nuyvii/`: 4 verticais da Explore e 2 da Loja. Originais em `assets/flow-imagens/`.
- Modal de lançamento/parceiro com animação de entrada, saída e troca de aba; cor laranja (`window.NUY_COR` no `index.html`).
- Textos sem percentual de desconto na Explore e na Loja.
- Para 1080p: o Flow cobra créditos pela versão "Aprimorada" (não foi feito).

## Direção "Placar" (26/11/2026)
Reformulação para acabamento premium (referência: composição em blocos da "Profi" e os princípios de design engineering de Emil Kowalski, repositório emilkowalski/skills). Código anterior em `backup/src-antes-premium-2026-11-26/`.
- Rótulos numerados (01 a 07) e índice fixo vertical na margem esquerda (só no computador).
- A troca com zoom em profundidade ficou só na saída da abertura; as outras seções rolam normalmente.
- Planos: bloco claro (#ECEEEA); tabela comparativa no computador (coluna Gold escura); carrossel no celular.
- Parceiros: lista numerada com linhas finas. História: frase acende palavra por palavra. Explore: grade em blocos (computador), com abertura por recorte. Loja: assimétrica.
- Curvas: `cubic-bezier(.23,1,.32,1)` (CSS) e `power4.out` (GSAP); botões com `:active scale(.97)`; zoom de imagem no hover 1,03.
- Auditado pelo revisor-design; correções de contraste, leitor de tela e áreas de toque aplicadas.

## Formulários de cadastro (27/11/2026)
`app/public/js/nuy-contato.js` reescrito com os textos do cliente: "Quero praticar" (usuários) e "Quero ser parceiro" (parceiros). Versão anterior em `backup/nuy-contato-antes-2026-11-27.js`.
- Asterisco nos obrigatórios + aviso "Campos com * são obrigatórios"; opção separada, opcional e desmarcada de novidades pelo WhatsApp; link da Política de Privacidade junto ao botão.
- Cidade e estado fixos em Itabaiana/SE (o lançamento é lá): aparecem como informação e vão no envio por campos ocultos. A consulta ao IBGE foi removida.
- Modal leve no celular (27/11): sem desfoque animado, sem cascata nos campos, gaveta de 0,34 s, sem abrir o teclado sozinho; vídeos e fibras de fundo pausam enquanto o modal está aberto (evento `nuy:modal`).
- Cada envio registra Tipo de contato (Usuário/Parceiro), Data do cadastro (horário de Brasília) e Receber novidades pelo WhatsApp (Sim/Não).
- Sem CPF, documentos, endereço completo ou dados de saúde. Os botões de usuário da página agora dizem "Quero praticar".
- Pendente: atualizar a Política de Privacidade com os novos dados coletados (atividades de interesse, rotina, opção de WhatsApp).

## Correção no celular (27/11/2026)
- Vídeos de fundo com versão leve para celular (540p, ~1,2 MB cada, `*-cel.mp4` em `app/public/video/esportes/`); antes o celular baixava as de 720p (~21 MB no total). Escolha em `videoEsporte()` (`src/lib/ambiente.ts`). Para refazer: `ffmpeg -i X.mp4 -vf scale=-2:540 -c:v libx264 -profile:v main -level 3.1 -pix_fmt yuv420p -crf 26 -maxrate 1300k -bufsize 2600k -g 24 -movflags +faststart -an X-cel.mp4`.
- Vídeos marcados como mudos e em linha também no HTML (`prepararVideo` em `src/lib/midia.ts`), exigência do iPhone para tocar sozinho.
- Imagens dos carrosséis carregam quando a seção se aproxima (antes só ao deslizar, e apareciam em branco).

## Modalidades e Dúvidas (27/11/2026)
- Seções novas: **02 Modalidades** (lista tipográfica com foto que segue o cursor no computador; faixa de cartões no celular) e **08 Dúvidas** (título fixo + sanfona). A página agora tem 9 seções numeradas.
- Fotos das modalidades geradas no Google Flow (Nano Banana 2.1, 3:4, 1K, sem créditos), projeto do Flow "nov. 27 - 15:00". Originais em `assets/flow-imagens/modalidades/`; versões do site (640 px, WebP) em `app/public/img/modalidades/`.
- Seção 01 virou **Fique por dentro**: só o título "Aqui você encontra [palavra]"; saíram os vídeos "Veja por dentro", "Avatar 3D" e "Especialistas por vídeo" (em 27/11 os vídeos sem uso foram para a Lixeira do Windows: avatar360, pordentro, videochamada e esportes/academia, orientacao, relogio; as páginas antigas `versao-2.html` e `versao-anterior.html` perderam esses vídeos).
- Rótulo de Modalidades: "Várias modalidades num só app".

---
## Histórico herdado do nuyvi
# NUYVI (teste de design da N.UY)

Variante experimental da landing da N.UY. O projeto oficial continua em `projetos/nuy/`; o briefing completo da marca está em `projetos/nuy/BRIEFING.md`.

- **Ideia:** estrutura de página de lançamento de jogo grande: abertura em tela cheia com vídeo, logo real recortado em fragmentos que se monta na rolagem, grade de vídeos com tela cheia, destaques do Premium e do plano anual, história presa na tela, cartões, loja, novidades e rodapé.
- **Regra:** só a estrutura e o estilo de animação são de referência. Fotos, logo, textos e marca são sempre da N.UY.
- **Página:** `site/index.html` (HTML + CSS próprio, GSAP 3.13 + ScrollTrigger, Lenis só no computador).
- **Idioma de movimento:** o mesmo da N.UY (`MOV`: entrada power3.out, saída power2.in, tempos .2 / .4 / .8 s).
- **Publicado em:** https://nuy-app.vercel.app (Vercel, projeto `nuyvi`; o endereço antigo https://nuyvi.vercel.app ainda funciona; nuy.vercel.app já é de outra conta; para atualizar: `vercel deploy --prod` dentro de `site/`). Cópia também em https://claude.ai/artifact/NWugEH3pBVC1wa4ca4vvs3
- **Pendente:** fotos reais do cliente em alta resolução (1600 e 2400 px + corte vertical), notícias reais, links das lojas.
- **Versão anterior (antes da abertura em palco parado):** `site/versao-anterior.html`, online em https://nuyvi.vercel.app/versao-anterior.html
- **Versão 2 (abertura em palco, antes do palco entre todas as seções e dos carrosséis de Explore/Novidades):** `site/versao-2.html`, online em https://nuyvi.vercel.app/versao-2.html
- **Código no GitHub:** https://github.com/igordimarine-sys/nuyvi (público, ramo `main`; a pasta do repositório é `projetos/nuyvi/`). O GitHub não publica sozinho: a Vercel continua sendo atualizada com `vercel deploy --prod` dentro de `site/`.

## Ajustes pedidos pelo cliente (25/11/2026) — NUY Health
- Marca nos textos: **NUY Health** (logo aprovada mantida).
- Pré-lançamento: botões "Quero participar do lançamento" e "Quero ser parceiro" abrem um formulário (`js/nuy-contato.js`; no nuyvi, `app/public/js/`). Os envios vão para comercial@nuyhealth.com.br pelo FormSubmit (formsubmit.co). **Pendente:** no primeiro envio chega um e-mail de ativação nesse endereço; o cliente precisa clicar no link uma vez.
- Seção de parceiros (academias, arenas, profissionais). Benefícios descritos são proposta, a validar.
- Planos sem preços ("Valores no lançamento"), sem a consulta mensal do Premium e sem percentuais de desconto. Aviso de funções em validação.
- Depoimentos de exemplo removidos.
- Contato comercial: (79) 99114-6836 · comercial@nuyhealth.com.br · Itabaiana/SE.
- Termos de uso e Política de privacidade ligados; continuam como modelo para revisão jurídica (campos entre colchetes a preencher). A política cita os formulários e o FormSubmit.
- **Publicado em:** https://nuyvii.vercel.app (Vercel, projeto `nuyvii`; para atualizar: `vercel deploy --prod` dentro de `app/`, que roda o build). Publicado em 25/11/2026.
