
const nav = [['#videos', 'Fique por dentro'], ['#premium', 'Planos'], ['#explore', 'Explore'], ['#loja', 'Loja'], ['#baixar', 'Lançamento']];

export default function Topo() {
  return (
    <header className="topo fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 py-3 px-lado bg-[linear-gradient(180deg,rgba(7,9,10,.75),rgba(7,9,10,0))]">
      <a className="marca flex min-h-11 items-center gap-3 no-underline" href="#topo" aria-label="NUY Health, voltar ao início">
        <img className="h-[30px] w-auto" src="/img/logo-header.webp" alt="NUY Health" width="160" height="66" />
        <span className="max-w-[8.5rem] border-l border-l-[rgba(255,255,255,.22)] pl-3 text-[.72rem] leading-[1.2] font-semibold tracking-[.02em] text-nevoa sm:max-w-none sm:whitespace-nowrap sm:text-[.8rem]">Conexões para viver melhor</span>
      </a>
      <nav aria-label="Principal">
        <ul className="m-0 hidden list-none gap-6 p-0 text-[.875rem] font-semibold lg:flex">
          {nav.map(([href, rotulo]) => (
            <li key={href}><a className="inline-block py-3 text-nevoa no-underline transition-[color] duration-200 ease-entra hover:text-branco" href={href}>{rotulo}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
