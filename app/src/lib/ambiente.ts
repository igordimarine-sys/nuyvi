// Condições do aparelho, lidas uma vez ao abrir a página (como na versão estática)
export const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const celular = matchMedia('(max-width: 767px)').matches;
// Vídeos de fundo dos esportes: no celular, a versão de 540p (~1,2 MB) no lugar da de 720p (~5 MB),
// que demorava demais na rede móvel e parecia não carregar
export const videoEsporte = (nome: 'ciclismo' | 'corrida' | 'natacao' | 'volei') => `/video/esportes/${nome}${celular ? '-cel' : ''}.mp4`;
// celular e tablet: menos animação presa à rolagem
export const leve = matchMedia('(max-width: 1023px), (pointer: coarse)').matches;
// aparelhos fracos (poucos núcleos, pouca memória ou economia de dados) ficam sem as fibras
const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
export const fraco = (nav.hardwareConcurrency || 8) <= 2 || (nav.deviceMemory || 8) <= 2 || !!nav.connection?.saveData;

// Idioma de movimento NUY (o mesmo do site original)
// entra: power4.out é o equivalente GSAP do cubic-bezier(.23,1,.32,1) do CSS (ease-out forte, guia de Emil Kowalski)
export const MOV = { entra: 'power4.out', sai: 'power2.in', troca: 'power3.inOut', micro: .16, base: .4, grande: .8, passo: .06, linha: .1, desloca: 16 };

// Links das lojas e do login (o cliente vai enviar). Enquanto forem '#', ficam como "Em breve".
export const LINKS_APP = { ios: '#', android: '#' } as const;
export const LOGIN_URL = '#';

// Redes sociais da NUY Health (o cliente vai enviar). Enquanto estiverem vazias, o ícone aparece sem link.
export const REDES = { instagram: '', facebook: '', linkedin: '' };
