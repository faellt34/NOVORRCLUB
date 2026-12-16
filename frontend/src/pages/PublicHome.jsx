import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, BarChart3, QrCode, Store, Ticket, Users } from "lucide-react";

const steps = [
  { icon: Ticket, title: "Crie uma oferta", text: "Escolha o benefício que o cliente pode usar na loja." },
  { icon: QrCode, title: "Compartilhe o cupom", text: "O criador divulga o link. O cliente apresenta o cupom no balcão." },
  { icon: BarChart3, title: "Veja as vendas confirmadas", text: "A loja confirma a compra e a campanha mostra de onde veio a venda." },
];

export default function PublicHome() {
  return (
    <main className="min-h-screen bg-[#f7f6fc] text-[#19152e]">
      <button type="button" onClick={() => { const main = document.getElementById("rr-conteudo"); main?.focus({ preventScroll: true }); main?.scrollIntoView({ block: "start" }); }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Ir para o conteúdo</button>
      <header className="border-b border-[#e7e1f4] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-[#4b268a] text-xs font-black text-white">RR</span>
            RR Club
          </div>
          <Link to="/login" className="inline-flex min-h-[44px] items-center rounded-full border border-[#d9cdec] px-4 text-sm font-bold text-[#3d236b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Entrar</Link>
        </div>
      </header>
      <div id="rr-conteudo" tabIndex={-1} className="mx-auto max-w-6xl px-5 pb-12 pt-9 sm:px-8 md:pt-16">
        <section aria-labelledby="rr-titulo" className="grid items-center gap-7 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-[#5b408c]">Para lojas e criadores locais</p>
            <h1 id="rr-titulo" className="max-w-xl text-[2.4rem] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Do cupom à venda confirmada.</h1>
            <p className="mt-4 max-w-md text-base leading-7 text-[#514764]">Conecte uma oferta da sua loja a um criador e acompanhe as compras confirmadas no balcão.</p>
            <div className="mt-6 grid max-w-md gap-2.5 sm:grid-cols-2">
              <Link to="/login" className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl bg-[#4b268a] px-4 py-3 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><Store size={17} aria-hidden="true" /> Sou lojista <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link to="/login" className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-[#d9cdec] bg-white px-4 py-3 text-sm font-bold text-[#3d236b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><Users size={17} aria-hidden="true" /> Sou criador <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="rounded-3xl bg-[#21143a] p-5 text-white sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#ddcfff]">Como funciona no balcão</p>
            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-4 text-[#25183d]">
              <span className="shrink-0 rounded-xl bg-[#eee6fe] p-3 text-[#4b268a]"><QrCode aria-hidden="true" size={27} /></span>
              <div><p className="font-bold">Cupom da campanha</p><p className="mt-0.5 text-sm text-[#504565]">O cliente apresenta na loja</p></div>
            </div>
            <div className="px-4 py-2 text-[#ddcfff]"><ArrowDown aria-hidden="true" size={17} /></div>
            <div className="rounded-2xl border border-[#7556a2] bg-[#392656] px-4 py-3">
              <p className="font-bold">Venda confirmada pela loja</p>
              <p className="mt-1 text-sm text-[#e2d7f6]">A origem da compra fica registrada.</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="rr-passos" className="mt-10 border-t border-[#e4dcef] pt-7 sm:mt-14">
          <h2 id="rr-passos" className="text-2xl font-bold tracking-tight">Três passos, da oferta ao balcão</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="rounded-2xl border border-[#e4dcef] bg-white p-4 sm:p-5">
                <p className="flex items-center gap-2 text-sm font-bold text-[#4b268a]"><Icon size={17} aria-hidden="true" /> Passo {index + 1}</p>
                <h3 className="mt-2 text-base font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#514764]">{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <footer className="mt-8 flex items-center justify-between gap-4 border-t border-[#e4dcef] pt-4 text-sm text-[#514764]">
          <span>RR Club</span><Link to="/privacidade" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">Privacidade</Link>
        </footer>
      </div>
    </main>
  );
}
