import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Check, FileText, LockKeyhole } from "lucide-react";
import { Brand } from "@/app/components/brand";
import { LoginForm } from "@/app/components/auth/LoginForm";
import { getSession } from "@/lib/auth";

export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fcfbf9] p-5 sm:p-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#e7e1eb] bg-white lg:min-h-[660px] lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden flex-col bg-[#2e2441] p-12 text-white lg:flex">
          <Link href="/" aria-label="PlastiDoc — início"><Brand light /></Link>
          <div className="my-auto py-14">
            <span className="text-[9px] tracking-[0.2em] text-[#b8a7cc]">MAIS FLUIDEZ NA SUA PRÁTICA</span>
            <h2 className="mt-6 text-[43px] leading-[1.12] font-medium tracking-[-1.8px]">Seu conhecimento.<br /><em className="font-serif font-normal text-[#d3bce9]">Bem documentado.</em></h2>
            <p className="mt-7 max-w-xs text-sm leading-7 text-[#b5a6c2]">Um caminho mais simples entre o procedimento realizado e uma descrição organizada.</p>
            <div className="mt-9 space-y-3.5">
              {["Escolha o procedimento", "Personalize os detalhes", "Revise com tranquilidade"].map((item) => <p key={item} className="flex items-center gap-3 text-xs text-[#d4c9de]"><Check size={14} className="text-[#aa8dcd]" aria-hidden="true" />{item}</p>)}
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 pt-6"><FileText size={19} strokeWidth={1.3} className="text-[#ab92c6]" aria-hidden="true" /><p className="text-[10px] text-[#ac9bbd]">Feito para a sua prática.<br />Pensado para o seu tempo.</p></div>
        </section>
        <section className="flex flex-col px-6 py-7 sm:px-12 sm:py-9">
          <Link href="/" className="mb-10 inline-flex w-fit items-center gap-2 text-xs text-muted transition hover:text-brand"><ArrowLeft size={15} aria-hidden="true" />Voltar para o início</Link>
          <div className="my-auto w-full max-w-sm self-center py-2">
            <div className="mb-8 lg:hidden"><Brand /></div>
            <div className="mb-8">
              <span className="text-[9px] font-medium tracking-[0.17em] text-[#9782b2]">SEU ESPAÇO DE TRABALHO</span>
              <h1 className="mt-4 text-[29px] leading-tight font-medium tracking-[-1px] text-primary-dark">Bem-vindo de volta.</h1>
              <p className="mt-3 text-sm leading-6 text-muted">Entre para continuar suas descrições.</p>
            </div>
            <LoginForm />
            <p className="mt-7 flex items-start gap-2 rounded-xl bg-[#f7f5fa] px-4 py-3 text-[11px] leading-5 text-[#8e809b]"><LockKeyhole size={14} className="mt-0.5 shrink-0" aria-hidden="true" />Use as credenciais fornecidas para acessar o ambiente de demonstração.</p>
          </div>
          <p className="mt-10 text-center text-[10px] text-[#b0a5b8]">© 2026 PlastiDoc · Cada detalhe importa.</p>
        </section>
      </div>
    </main>
  );
}
