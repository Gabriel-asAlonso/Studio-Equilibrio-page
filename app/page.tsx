"use client";

import { FormEvent, useState } from "react";

const baseMessage = "Olá! Gostaria de agendar uma aula experimental no Studio Equilíbrio Pilates.";
const whatsapp = (message = baseMessage) =>
  `https://wa.me/?text=${encodeURIComponent(message)}`;

const benefits = [
  ["01", "Mais consciência corporal", "Perceba melhor seus movimentos e desenvolva uma relação mais atenta com o próprio corpo."],
  ["02", "Força com controle", "Trabalhe estabilidade e força de forma progressiva, respeitando seus limites e seu momento."],
  ["03", "Mobilidade e fluidez", "Movimentos orientados podem contribuir para uma rotina com mais liberdade e conforto."],
  ["04", "Postura no dia a dia", "A prática estimula alinhamento, coordenação e presença nas atividades cotidianas."],
  ["05", "Respiração consciente", "Respiração e movimento caminham juntos para criar uma experiência mais concentrada."],
  ["06", "Pausa para você", "Um encontro na semana para desacelerar, se movimentar e cuidar do seu bem-estar."],
];

const classes = [
  { tag: "Exclusivo", title: "Pilates individual", text: "Uma aula totalmente dedicada aos seus objetivos, com acompanhamento próximo e ajustes em cada movimento.", details: ["50 minutos", "Plano personalizado", "Horários flexíveis"] },
  { tag: "Em dupla", title: "Pilates duo", text: "Compartilhe a prática com alguém próximo sem abrir mão da atenção e da qualidade do acompanhamento.", details: ["Até 2 alunos", "Ritmos compatíveis", "Atenção individual"] },
  { tag: "Pequenos grupos", title: "Turmas reduzidas", text: "A energia de praticar em grupo com poucas pessoas, orientação cuidadosa e ambiente tranquilo.", details: ["Até 4 alunos", "Turmas organizadas", "Evolução acompanhada"] },
];

const faqs = [
  ["Nunca fiz Pilates. Posso começar?", "Sim. A aula experimental serve justamente para conhecer você, seu momento e seus objetivos. Os movimentos são apresentados de forma progressiva."],
  ["Preciso ter condicionamento físico?", "Não. A prática é adaptável e o acompanhamento considera seu nível atual, sempre com orientação profissional."],
  ["Quanto tempo dura cada aula?", "As aulas têm duração aproximada de 50 minutos, incluindo preparação, prática e orientações finais."],
  ["O que devo vestir?", "Prefira roupas confortáveis que permitam se movimentar com liberdade. Não é necessário nenhum equipamento próprio."],
  ["Como funciona a aula experimental?", "Começamos com uma conversa breve, entendemos suas expectativas e conduzimos uma prática introdutória para você conhecer o método e o estúdio."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("nome") || "").trim();
    const interest = String(data.get("interesse") || "aula experimental");
    const time = String(data.get("horario") || "a combinar");
    const message = `Olá! Meu nome é ${name || "visitante"}. Gostaria de saber mais sobre ${interest}. Melhor período: ${time}.`;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className="site-header">
        <div className="header-inner container">
          <a className="brand" href="#inicio" aria-label="Studio Equilíbrio Pilates — início">
            <span className="brand-name">equilíbrio<span className="brand-spark">✦</span></span>
            <span className="brand-caption">Studio de Pilates</span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            {[["Início","inicio"],["O estúdio","estudio"],["Benefícios","beneficios"],["Aulas","aulas"],["Dúvidas","faq"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <a className="header-cta" href={whatsapp()} target="_blank" rel="noreferrer">Agendar aula</a>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Movimento <i /> Força <i /> Bem-estar</p>
            <h1 id="hero-title">Seu corpo em equilíbrio. Sua vida em movimento.</h1>
            <p className="hero-lead">Aulas de Pilates personalizadas para você se movimentar com mais confiança, consciência e leveza.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsapp()} target="_blank" rel="noreferrer">Agende sua aula experimental <span>↗</span></a>
              <a className="button button-outline" href="#estudio">Conheça o estúdio</a>
            </div>
            <div className="trust-points" aria-label="Diferenciais do estúdio">
              <div className="trust-point"><span className="trust-number">01</span><span>Acompanhamento<br />individual</span></div>
              <div className="trust-divider" />
              <div className="trust-point"><span className="trust-number">02</span><span>Turmas<br />reduzidas</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/hero-pilates.png" alt="Aluna adulta praticando Pilates em um aparelho Reformer" />
            <div className="availability-card"><span className="availability-dot" /><span><strong>Agenda aberta</strong>Aulas experimentais</span></div>
          </div>
        </section>

        <div className="movement-strip"><div className="container"><span>Pilates Reformer</span><i>✦</i><span>Mat Pilates</span><i>✦</i><span>Aulas individuais</span><i>✦</i><span>Turmas reduzidas</span></div></div>

        <section className="about section" id="estudio">
          <div className="container about-grid">
            <div className="about-visual reveal-shape">
              <img src="/images/studio-interior.png" alt="Ambiente acolhedor do Studio Equilíbrio com aparelhos de Pilates" />
              <span className="photo-note">Um espaço pensado<br />para você se sentir bem.</span>
            </div>
            <div className="about-copy">
              <p className="section-kicker">O Studio Equilíbrio</p>
              <h2>Cuidado em cada detalhe. Presença em cada movimento.</h2>
              <p className="section-lead">Mais do que um espaço para se exercitar, criamos uma experiência acolhedora, atenta e tranquila. Cada aula parte de uma escuta cuidadosa para que a prática faça sentido para você.</p>
              <p>Nossos encontros combinam os princípios do Pilates com acompanhamento próximo, equipamentos completos e turmas realmente reduzidas.</p>
              <div className="about-stats">
                <div><strong>50</strong><span>minutos de presença</span></div>
                <div><strong>04</strong><span>alunos por turma</span></div>
                <div><strong>01</strong><span>plano para cada pessoa</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits section" id="beneficios">
          <div className="container">
            <div className="section-heading split-heading">
              <div><p className="section-kicker light">Por que praticar</p><h2>Movimento que se reflete em toda a sua rotina.</h2></div>
              <p>O Pilates trabalha corpo e atenção de forma integrada. Com consistência e orientação, a prática pode contribuir para uma vida mais ativa e consciente.</p>
            </div>
            <div className="benefits-grid">
              {benefits.map(([number,title,text]) => <article className="benefit-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="method section">
          <div className="container method-grid">
            <div className="method-intro"><p className="section-kicker">Sua jornada</p><h2>Comece no seu ritmo. Evolua com consciência.</h2><p>Um processo simples e acompanhado desde o primeiro contato.</p><a className="text-link" href="#contato">Quero começar <span>→</span></a></div>
            <ol className="steps">
              <li><span>01</span><div><h3>Conversa inicial</h3><p>Entendemos sua rotina, experiência e o que você busca na prática.</p></div></li>
              <li><span>02</span><div><h3>Aula experimental</h3><p>Você conhece o espaço, os equipamentos e sente o método na prática.</p></div></li>
              <li><span>03</span><div><h3>Plano personalizado</h3><p>Definimos o formato e a frequência mais coerentes para seu momento.</p></div></li>
              <li><span>04</span><div><h3>Evolução acompanhada</h3><p>Ajustamos as aulas conforme seu desenvolvimento e suas necessidades.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="classes section" id="aulas">
          <div className="container">
            <div className="section-heading centered"><p className="section-kicker">Formatos de aula</p><h2>Um jeito de praticar que combina com você.</h2><p>Escolha o formato ideal e conte com orientação próxima em todos eles.</p></div>
            <div className="classes-grid">
              {classes.map((item,index) => <article className={`class-card ${index === 0 ? "featured" : ""}`} key={item.title}><span className="class-tag">{item.tag}</span><span className="class-index">0{index+1}</span><h3>{item.title}</h3><p>{item.text}</p><ul>{item.details.map(d => <li key={d}>{d}</li>)}</ul><a href={whatsapp(`Olá! Gostaria de saber mais sobre ${item.title}.`)} target="_blank" rel="noreferrer">Tenho interesse <span>↗</span></a></article>)}
            </div>
          </div>
        </section>

        <section className="care section">
          <div className="container care-grid">
            <div className="care-quote"><span className="big-spark">✦</span><blockquote>“Não é sobre fazer mais. É sobre se movimentar melhor, com presença e intenção.”</blockquote></div>
            <div className="care-values">
              <p className="section-kicker light">Nosso jeito de cuidar</p>
              <div><span>01</span><h3>Escuta verdadeira</h3><p>Cada pessoa chega com uma história e um objetivo diferente.</p></div>
              <div><span>02</span><h3>Orientação atenta</h3><p>Você entende o movimento e recebe apoio durante toda a aula.</p></div>
              <div><span>03</span><h3>Ambiente acolhedor</h3><p>Um espaço tranquilo, organizado e preparado para a sua prática.</p></div>
            </div>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="container faq-grid">
            <div><p className="section-kicker">Dúvidas frequentes</p><h2>Tudo o que você precisa saber antes da primeira aula.</h2><p>Ainda ficou com alguma dúvida? Fale com a gente e teremos prazer em ajudar.</p><a className="text-link" href={whatsapp("Olá! Tenho uma dúvida sobre as aulas de Pilates.")} target="_blank" rel="noreferrer">Falar com o studio <span>↗</span></a></div>
            <div className="faq-list">{faqs.map(([q,a],index) => <details key={q} open={index === 0}><summary><span>{q}</span><i>+</i></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="contact section" id="contato">
          <div className="container contact-shell">
            <div className="contact-copy"><p className="section-kicker light">Seu primeiro movimento</p><h2>Experimente o Pilates do seu jeito.</h2><p>Conte um pouco sobre o que procura e abra uma conversa pelo WhatsApp. Vamos encontrar o melhor formato para você.</p><div className="contact-meta"><div><span>Atendimento</span><strong>Com hora marcada</strong></div><div><span>Localização</span><strong>São Paulo — SP</strong></div></div></div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Como podemos te chamar?<input name="nome" type="text" placeholder="Seu nome" required /></label>
              <label>Qual formato te interessa?<select name="interesse" defaultValue="aula experimental"><option value="uma aula experimental">Aula experimental</option><option value="Pilates individual">Pilates individual</option><option value="Pilates duo">Pilates duo</option><option value="turmas reduzidas">Turmas reduzidas</option></select></label>
              <label>Melhor período<select name="horario" defaultValue="manhã"><option value="manhã">Manhã</option><option value="tarde">Tarde</option><option value="noite">Noite</option><option value="a combinar">A combinar</option></select></label>
              <button className="button form-button" type="submit">Conversar pelo WhatsApp <span>↗</span></button>
              <small>Ao continuar, o WhatsApp será aberto com uma mensagem pronta para você revisar.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-grid"><a className="brand footer-brand" href="#inicio"><span className="brand-name">equilíbrio<span className="brand-spark">✦</span></span><span className="brand-caption">Studio de Pilates</span></a><p>Movimento, presença e cuidado<br />em cada encontro.</p><div className="footer-links"><a href="#estudio">O estúdio</a><a href="#aulas">Aulas</a><a href="#faq">Dúvidas</a><a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp ↗</a></div><div className="footer-bottom"><span>© 2026 Studio Equilíbrio Pilates</span><span>Site demonstrativo — personalize os dados antes de publicar ao público.</span></div></div></footer>
      <a className="floating-contact" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Agendar aula pelo WhatsApp"><span>✦</span> Agendar aula</a>
    </>
  );
}
