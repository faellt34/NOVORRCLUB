import { CheckCircle2, Circle, Landmark, CreditCard, Ticket, ArrowRight } from "lucide-react";

export const PartnerOnboarding = ({ currency = "eur", hasIban, connect, hasCampaign, onIban, onConnect }) => {
  const connectDone = connect?.status_verified !== false && !connect?.requires_admin_link && (currency === "brl" ? !!connect?.receiving_ready : !!(connect?.charges_enabled && connect?.payouts_enabled));
  const connectUnavailable = connect?.available === false || connect?.status_verified === false || connect?.requires_admin_link === true;
  const steps = [
    { id: "iban", icon: Landmark, done: hasIban, title: "1. IBAN de recebimento", desc: hasIban ? "Conta bancária definida" : "Indique a conta onde recebe os pagamentos por QR", cta: hasIban ? "Alterar" : "Adicionar IBAN", onClick: onIban },
    { id: "connect", icon: CreditCard, done: connectDone, optional: connectUnavailable, title: currency === "brl" ? "2. Configurar recebimentos Pix" : "2. Ligar Stripe (split automático)", desc: connect?.requires_admin_link ? (connect.reason || "Uma conta Stripe existente precisa de associação pelo administrador; não crie outra conta.") : connect?.status_verified === false ? "Não foi possível verificar o Stripe. Tente novamente mais tarde." : connectDone ? "Stripe Connect ativo — confirme cada transferência e depósito bancário na Stripe" : connectUnavailable ? currency === "brl" ? "Recebimentos Pix aguardam a configuração da plataforma. Nenhuma transferência manual foi programada." : "Recebimentos automáticos indisponíveis. Confirme as opções com a administração." : connect?.connected ? "Onboarding iniciado — conclua os dados no Stripe" : "Receba automaticamente a sua parte de cada pagamento", cta: connectDone ? null : connect?.connected ? "Continuar" : "Ativar", onClick: onConnect, disabled: connectUnavailable },
    { id: "campaign", icon: Ticket, done: hasCampaign, title: "3. Primeiro cupão QR", desc: hasCampaign ? "Cupão ativo — imprima o cartaz A5 e coloque na mesa/balcão" : "O admin cria a campanha com o seu influencer; peça em Mensagens", cta: null },
  ].filter((step) => currency !== "brl" || step.id !== "iban");
  const done = steps.filter((s) => s.done).length;
  if (done === steps.length) return null;
  return (
    <div data-testid="partner-onboarding" className="card-soft p-5 border-l-4 border-purple-500">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Comece a receber em {steps.length} passos</h3>
          <p className="text-xs text-slate-500">Configuração inicial do parceiro</p>
        </div>
        <span data-testid="partner-onboarding-progress" className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">{done}/{steps.length}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map((s, index) => (
          <div key={s.id} data-testid={`onboarding-step-${s.id}`} className={`rounded-2xl p-4 border ${s.done ? "bg-emerald-50/60 border-emerald-100" : "bg-slate-50 border-slate-100"}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.done ? "bg-emerald-100 text-emerald-600" : "bg-white text-purple-600"}`}><s.icon className="w-4 h-4" /></span>
              {s.done ? <CheckCircle2 className="w-5 h-5 text-emerald-500" data-testid={`onboarding-step-${s.id}-done`} /> : <Circle className="w-5 h-5 text-slate-300" />}
            </div>
            <p className="text-sm font-semibold text-slate-900">{index + 1}. {s.title.replace(/^\d+\. /, "")}</p>
            <p className="text-xs text-slate-500 mt-0.5 min-h-[32px]">{s.desc}</p>
            {s.cta && !s.done && (
              <button data-testid={`onboarding-step-${s.id}-cta`} disabled={s.disabled} onClick={s.onClick} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:underline disabled:opacity-50 disabled:no-underline">{s.cta} <ArrowRight className="w-3 h-3" /></button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
