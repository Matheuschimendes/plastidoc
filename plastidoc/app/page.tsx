import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, FileText, History, ListChecks, Stethoscope } from "lucide-react";
import { Brand } from "@/app/components/brand";
import { LandingHeader } from "@/app/components/home/LandingHeader";
import { ProductPreview } from "@/app/components/home/ProductPreview";
import styles from "./home.module.css";

const resources = [
  { number: "01", icon: ClipboardList, title: "Um caminho guiado", text: "Selecione o procedimento e avance pelas etapas. As perguntas ajudam a organizar os detalhes do seu registro." },
  { number: "02", icon: ListChecks, title: "Consistência na escrita", text: "Parta de modelos estruturados, personalize as escolhas e revise o texto de acordo com o procedimento realizado." },
  { number: "03", icon: History, title: "Tudo no mesmo lugar", text: "Uma área dedicada às suas descrições, com status e informações organizadas para facilitar a consulta." },
];

const steps = [
  { title: "Escolha o procedimento", text: "Comece pela cirurgia realizada e encontre as opções relacionadas." },
  { title: "Conte os detalhes", text: "Selecione as técnicas e acrescente as observações que fazem a diferença." },
  { title: "Revise a descrição", text: "Confira o texto completo, ajuste o necessário e finalize seu registro." },
];

const questions = [
  { question: "Para quem o PlastiDoc foi pensado?", answer: "Para cirurgiões plásticos que buscam organizar a documentação de seus procedimentos e tornar o preenchimento das descrições mais prático." },
  { question: "Posso revisar a descrição antes de finalizar?", answer: "Sim. O fluxo permite conferir a prévia e incluir observações antes de finalizar. O médico responsável deve sempre revisar o conteúdo e garantir que ele corresponde ao procedimento realizado." },
  { question: "Quais procedimentos estão disponíveis?", answer: "A demonstração inclui mamoplastia de aumento, mamoplastia redutora, mastopexia, abdominoplastia e lipoaspiração. As opções são apresentadas no fluxo de nova descrição." },
  { question: "Como posso conhecer a plataforma?", answer: "Acesse a tela de login com as credenciais da conta de demonstração fornecidas pelo administrador. Você poderá explorar o painel e o fluxo de criação de descrições com dados de exemplo." },
];

export default function Home() {
  return (
    <div id="top" className={styles.page}>
      <a href="#conteudo" className={styles.skipLink}>Ir para o conteúdo</a>
      <LandingHeader />
      <main id="conteudo">
        <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><span />PENSADO PARA CIRURGIÕES PLÁSTICOS</div>
            <h1 id="hero-title">Sua expertise.<br />Seu registro.<br /><em>Mais simples.</em></h1>
            <p className={styles.heroDescription}>Transforme os detalhes de cada procedimento em uma descrição organizada. Menos tempo preenchendo, mais espaço para o cuidado.</p>
            <div className={styles.heroActions}>
              <Link href="/login" className={styles.primaryButton}>Acessar plataforma<ArrowUpRight size={19} aria-hidden="true" /></Link>
              <a href="#como-funciona" className={styles.textButton}>Conheça o PlastiDoc<ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className={styles.heroNote}><span><Check size={13} aria-hidden="true" /></span>Você no controle, do primeiro clique à revisão final.</div>
          </div>
          <ProductPreview />
        </section>

        <div className={`${styles.container} ${styles.specialtyStrip}`}>
          <span>MAIS FLUIDEZ NA SUA PRÁTICA</span>
          <div><Stethoscope size={18} aria-hidden="true" />Sua especialidade em foco</div>
          <div><FileText size={18} aria-hidden="true" />Descrições estruturadas</div>
          <div><Check size={18} aria-hidden="true" />Revisão em cada detalhe</div>
        </div>

        <section id="recursos" className={`${styles.container} ${styles.resources}`} aria-labelledby="resources-title">
          <div className={styles.sectionHeading}>
            <div><span className={styles.sectionKicker}>MENOS ATRITO. MAIS CLAREZA.</span><h2 id="resources-title">A rotina já é complexa.<br />Seu registro não precisa ser.</h2></div>
            <p>Do primeiro detalhe à descrição completa, um fluxo que acompanha a sua forma de trabalhar.</p>
          </div>
          <div className={styles.resourceGrid}>
            {resources.map(({ number, icon: Icon, title, text }) => (
              <article key={number} className={styles.resource}>
                <div className={styles.resourceTop}><Icon size={27} strokeWidth={1.4} aria-hidden="true" /><span>{number}</span></div>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="como-funciona" className={styles.workflow} aria-labelledby="workflow-title">
          <div className={`${styles.container} ${styles.workflowInner}`}>
            <div className={styles.workflowCopy}>
              <span className={styles.sectionKicker}>UM FLUXO QUE FAZ SENTIDO</span>
              <h2 id="workflow-title">Do procedimento<br />à descrição.<br /><em>Passo a passo.</em></h2>
              <p>Seu conhecimento conduz o processo.<br />O PlastiDoc ajuda a organizar o caminho.</p>
              <Link href="/login" className={styles.textButton}>Começar uma descrição<ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.workflowNumber}>0{index + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                  {index === 2 && <span className={styles.finalCheck}><Check size={17} aria-hidden="true" /></span>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="duvidas" className={`${styles.container} ${styles.faq}`} aria-labelledby="faq-title">
          <div><span className={styles.sectionKicker}>PODEMOS ESCLARECER?</span><h2 id="faq-title">Boas perguntas.<br />Respostas diretas.</h2><p>Conheça um pouco mais sobre<br />a experiência PlastiDoc.</p></div>
          <div className={styles.faqList}>
            {questions.map(({ question, answer }) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}
          </div>
        </section>

        <section className={`${styles.container} ${styles.finalCta}`} aria-labelledby="cta-title">
          <div><span>SEU TEMPO MERECE ESSE CUIDADO</span><h2 id="cta-title">Mais presença.<br /><em>Menos preenchimento.</em></h2></div>
          <div><p>Conheça um jeito mais simples de<br />organizar suas descrições cirúrgicas.</p><Link href="/login">Entrar no PlastiDoc<ArrowRight size={18} aria-hidden="true" /></Link></div>
        </section>
      </main>
      <footer className={`${styles.container} ${styles.footer}`}>
        <Link href="/" aria-label="PlastiDoc — início"><Brand /></Link>
        <p>Feito para a sua prática. Pensado para o seu tempo.</p>
        <span>© 2026 PlastiDoc</span>
      </footer>
    </div>
  );
}
