"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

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

const testimonials = [
  { name: "Marina L.", role: "Pilates individual", text: "Cheguei sem nenhuma prática e hoje sinto meu corpo muito mais forte, alinhado e presente no dia a dia." },
  { name: "Carolina R.", role: "Turmas reduzidas", text: "O acompanhamento próximo faz toda a diferença. Sinto que cada aula é pensada para o meu momento." },
  { name: "Beatriz S.", role: "Pilates duo", text: "Praticar com minha irmã e ainda assim receber atenção individual foi exatamente o que eu procurava." },
  { name: "Ana C.", role: "Pilates individual", text: "Nunca imaginei que cuidar da postura pudesse ser tão prazeroso. A equipe entende o que eu preciso." },
  { name: "Juliana P.", role: "Turmas reduzidas", text: "Ambiente tranquilo, turma pequena e uma evolução que sinto semana após semana." },
  { name: "Fernanda M.", role: "Pilates duo", text: "Recuperei mobilidade que achava que tinha perdido. Recomendo de olhos fechados." },
  { name: "Renata S.", role: "Pilates individual", text: "Aqui me tratam como pessoa, não como número. O plano é realmente feito para mim." },
  { name: "Camila O.", role: "Turmas reduzidas", text: "A evolução foi gradual e consciente, exatamente como eu precisava depois de tanto tempo parada." },
];

const weekdays = [
  { id: "seg", label: "Segunda-feira" },
  { id: "ter", label: "Terça-feira" },
  { id: "qua", label: "Quarta-feira" },
  { id: "qui", label: "Quinta-feira" },
  { id: "sex", label: "Sexta-feira" },
  { id: "sab", label: "Sábado" },
];

const slots = ["07:00", "08:00", "09:00", "10:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [day, setDay] = useState(weekdays[0].id);
  const [slot, setSlot] = useState(slots[0]);
  const [nome, setNome] = useState("");

  const heroImgRef = useRef<HTMLImageElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statTargets = useRef<HTMLElement[]>([]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const targets = [50, 4, 1];
    const els = statTargets.current;
    if (!statsRef.current || els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          const duration = 1100;
          const start = performance.now();
          function tick(now: number) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            els.forEach((el, i) => {
              const value = Math.round(targets[i] * eased);
              el.textContent = String(value).padStart(2, "0");
            });
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(statsRef.current);
    return () => io.disconnect();
  }, []);

  function handleHeroMove(event: React.MouseEvent<HTMLDivElement>) {
    const img = heroImgRef.current;
    if (!img) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    img.style.transform = `scale(1.05) translate(${px * -16}px, ${py * -16}px)`;
  }
  function handleHeroLeave() {
    const img = heroImgRef.current;
    if (img) img.style.transform = "";
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("nome") || "").trim();
    const interest = String(data.get("interesse") || "aula experimental");
    const message = `Olá! Meu nome é ${name || "visitante"}. Gostaria de saber mais sobre ${interest}.`;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dayLabel = weekdays.find((d) => d.id === day)?.label ?? "a combinar";
    const message = `Olá! Meu nome é ${nome.trim() || "visitante"}. Gostaria de agendar uma aula experimental de Pilates na ${dayLabel} às ${slot}.`;
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner container">
          <a className="brand" href="#inicio" aria-label="Studio Equilíbrio Pilates — início">
            <span className="brand-name">equilíbrio<span className="brand-spark">✦</span></span>
            <span className="brand-caption">Studio de Pilates</span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            {[["Início","inicio"],["O estúdio","estudio"],["Benefícios","beneficios"],["Aulas","aulas"],["Depoimentos","depoimentos"],["Dúvidas","faq"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <a className="header-cta" href={whatsapp()} target="_blank" rel="noreferrer">Agendar aula</a>
        </div>
        <span className="scroll-progress" style={{ width: `${progress}%` }} />
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">São Paulo · Brasil <i /> Reformer & Mat <i /> Turmas reduzidas</p>
            <h1 id="hero-title">Seu corpo em <em>equilíbrio</em>. Sua vida em movimento.</h1>
            <p className="hero-lead">Aulas de Pilates personalizadas para você se movimentar com mais confiança, consciência e leveza.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsapp()} target="_blank" rel="noreferrer">Agende sua aula experimental</a>
              <a className="button button-outline" href="#estudio">Conheça o estúdio</a>
            </div>
            <div className="trust-points" aria-label="Diferenciais do estúdio">
              <div className="trust-point"><span className="trust-number">01</span><span>Acompanhamento<br />individual</span></div>
              <div className="trust-divider" />
              <div className="trust-point"><span className="trust-number">02</span><span>Turmas<br />reduzidas</span></div>
            </div>
          </div>
          <div className="hero-visual" onMouseMove={handleHeroMove} onMouseLeave={handleHeroLeave}>
            <img ref={heroImgRef} src="/images/hero-pilates.png" alt="Aluna adulta praticando Pilates em um aparelho Reformer" />
            <div className="availability-card"><span className="availability-dot" /><span><strong>Agenda aberta</strong>Aulas experimentais</span></div>
          </div>
        </section>

        <div className="movement-strip">
          <div className="marquee-mask">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div className="marquee-group" key={group}>
                  <span>Pilates Reformer</span><i>✦</i><span>Mat Pilates</span><i>✦</i><span>Aulas individuais</span><i>✦</i><span>Turmas reduzidas</span><i>✦</i>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="about section" id="estudio">
          <div className="container about-grid">
            <div className="about-visual reveal-shape" data-reveal>
              <img src="/images/studio-interior.png" alt="Ambiente acolhedor do Studio Equilíbrio com aparelhos de Pilates" />
              <span className="photo-note">Um espaço pensado<br />para você se sentir bem.</span>
            </div>
            <div className="about-copy" data-reveal>
              <p className="section-kicker">O Studio Equilíbrio</p>
              <h2>Cuidado em cada detalhe. Presença em cada <em>movimento</em>.</h2>
              <p className="section-lead">Mais do que um espaço para se exercitar, criamos uma experiência acolhedora, atenta e tranquila. Cada aula parte de uma escuta cuidadosa para que a prática faça sentido para você.</p>
              <p>Nossos encontros combinam os princípios do Pilates com acompanhamento próximo, equipamentos completos e turmas realmente reduzidas.</p>
              <div className="about-stats" ref={statsRef}>
                <div><strong ref={(el) => { if (el) statTargets.current[0] = el; }}>00</strong><span>minutos de presença</span></div>
                <div><strong ref={(el) => { if (el) statTargets.current[1] = el; }}>00</strong><span>alunos por turma</span></div>
                <div><strong ref={(el) => { if (el) statTargets.current[2] = el; }}>00</strong><span>plano para cada pessoa</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits section" id="beneficios">
          <div className="container">
            <div className="section-heading split-heading" data-reveal>
              <div><p className="section-kicker light">Por que praticar</p><h2>Movimento que se reflete em toda a sua <em>rotina</em>.</h2></div>
              <p>O Pilates trabalha corpo e atenção de forma integrada. Com consistência e orientação, a prática pode contribuir para uma vida mais ativa e consciente.</p>
            </div>
            <div className="benefits-grid">
              {benefits.map(([number,title,text], i) => <article className="benefit-card" key={number} data-reveal style={{ transitionDelay: `${i * 70}ms` }}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="method section">
          <div className="container method-grid">
            <div className="method-intro" data-reveal><p className="section-kicker">Sua jornada</p><h2>Comece no seu ritmo. Evolua com <em>consciência</em>.</h2><p>Um processo simples e acompanhado desde o primeiro contato.</p><a className="text-link" href="#contato">Quero começar</a></div>
            <ol className="steps">
              <li data-reveal><span>01</span><div><h3>Conversa inicial</h3><p>Entendemos sua rotina, experiência e o que você busca na prática.</p></div></li>
              <li data-reveal style={{ transitionDelay: "70ms" }}><span>02</span><div><h3>Aula experimental</h3><p>Você conhece o espaço, os equipamentos e sente o método na prática.</p></div></li>
              <li data-reveal style={{ transitionDelay: "140ms" }}><span>03</span><div><h3>Plano personalizado</h3><p>Definimos o formato e a frequência mais coerentes para seu momento.</p></div></li>
              <li data-reveal style={{ transitionDelay: "210ms" }}><span>04</span><div><h3>Evolução acompanhada</h3><p>Ajustamos as aulas conforme seu desenvolvimento e suas necessidades.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="classes section" id="aulas">
          <div className="container">
            <div className="section-heading centered" data-reveal><p className="section-kicker">Formatos de aula</p><h2>Um jeito de praticar que combina com <em>você</em>.</h2><p>Escolha o formato ideal e conte com orientação próxima em todos eles.</p></div>
            <div className="classes-grid">
              {classes.map((item,index) => <article className={`class-card ${index === 0 ? "featured" : ""}`} key={item.title} data-reveal style={{ transitionDelay: `${index * 90}ms` }}><span className="class-tag">{item.tag}</span><span className="class-index">0{index+1}</span><h3>{item.title}</h3><p>{item.text}</p><ul>{item.details.map(d => <li key={d}>{d}</li>)}</ul><a href={whatsapp(`Olá! Gostaria de saber mais sobre ${item.title}.`)} target="_blank" rel="noreferrer">Tenho interesse</a></article>)}
            </div>
          </div>
        </section>

        <section className="care section">
          <div className="container care-grid">
            <div className="care-quote" data-reveal><span className="big-spark">✦</span><blockquote>&ldquo;Não é sobre fazer mais. É sobre se movimentar <em>melhor</em>, com presença e intenção.&rdquo;</blockquote></div>
            <div className="care-values" data-reveal>
              <p className="section-kicker light">Nosso jeito de cuidar</p>
              <div><span>01</span><h3>Escuta verdadeira</h3><p>Cada pessoa chega com uma história e um objetivo diferente.</p></div>
              <div><span>02</span><h3>Orientação atenta</h3><p>Você entende o movimento e recebe apoio durante toda a aula.</p></div>
              <div><span>03</span><h3>Ambiente acolhedor</h3><p>Um espaço tranquilo, organizado e preparado para a sua prática.</p></div>
            </div>
          </div>
        </section>

        <section className="testimonials section" id="depoimentos">
          <div className="container">
            <div className="section-heading centered" data-reveal>
              <p className="section-kicker">Palavra de quem pratica</p>
              <h2>Resultados que se sentem <em>por si</em>.</h2>
              <p>Histórias reais de quem transformou a rotina com o Pilates no Studio Equilíbrio.</p>
            </div>
          </div>
          <div className="testimonial-mask" data-reveal>
            <div className="testimonial-track">
              {[0, 1].map((group) => (
                <div className="testimonial-group" key={group}>
                  {testimonials.map((t) => (
                    <article className="testimonial-card" key={`${group}-${t.name}`}>
                      <div className="stars" aria-hidden="true">★★★★★</div>
                      <p>&ldquo;{t.text}&rdquo;</p>
                      <footer>
                        <span className="avatar">{t.name.charAt(0)}</span>
                        <span><strong>{t.name}</strong><em>{t.role}</em></span>
                      </footer>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="container faq-grid">
            <div data-reveal><p className="section-kicker">Dúvidas frequentes</p><h2>Tudo o que você precisa saber antes da <em>primeira aula</em>.</h2><p>Ainda ficou com alguma dúvida? Fale com a gente e teremos prazer em ajudar.</p><a className="text-link" href={whatsapp("Olá! Tenho uma dúvida sobre as aulas de Pilates.")} target="_blank" rel="noreferrer">Falar com o studio</a></div>
            <div className="faq-list">{faqs.map(([q,a],index) => <details key={q} open={index === 0} data-reveal style={{ transitionDelay: `${index * 60}ms` }}><summary><span>{q}</span><i>+</i></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="contact section" id="contato">
          <div className="container contact-shell">
            <div className="contact-copy" data-reveal>
              <p className="section-kicker light">Seu primeiro movimento</p>
              <h2>Experimente o Pilates do seu <em>jeito</em>.</h2>
              <p>Escolha o dia e o horário que combinam com sua rotina. Você recebe a confirmação e pode ajustar tudo pelo WhatsApp.</p>
              <div className="contact-meta">
                <div><span>Atendimento</span><strong>Com hora marcada</strong></div>
                <div><span>Localização</span><strong>São Paulo — SP</strong></div>
              </div>
              <form className="contact-form-mini" onSubmit={handleSubmit}>
                <label>Prefere contar mais sobre você primeiro?
                  <input name="nome" type="text" placeholder="Seu nome" />
                </label>
                <select name="interesse" defaultValue="aula experimental">
                  <option value="uma aula experimental">Aula experimental</option>
                  <option value="Pilates individual">Pilates individual</option>
                  <option value="Pilates duo">Pilates duo</option>
                  <option value="turmas reduzidas">Turmas reduzidas</option>
                </select>
                <button className="text-link" type="submit">Falar direto pelo WhatsApp</button>
              </form>
            </div>

            <form className="booking-card" onSubmit={handleBooking} data-reveal style={{ transitionDelay: "80ms" }}>
              <p className="booking-step">01 · Escolha o dia <span>domingo fechado</span></p>
              <div className="day-picker">
                {weekdays.map((d) => (
                  <button type="button" key={d.id} className={`day-chip ${day === d.id ? "active" : ""}`} onClick={() => setDay(d.id)}>{d.label.replace("-feira","")}</button>
                ))}
              </div>

              <p className="booking-step">02 · Escolha o horário</p>
              <div className="slot-grid">
                {slots.map((s) => (
                  <button type="button" key={s} className={`slot-chip ${slot === s ? "active" : ""}`} onClick={() => setSlot(s)}>{s}</button>
                ))}
              </div>

              <label className="booking-name-label">Como podemos te chamar?
                <input className="booking-name" type="text" placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} />
              </label>

              <div className="booking-summary">
                <div><span>Serviço</span><strong>Aula experimental</strong></div>
                <div><span>Dia</span><strong>{weekdays.find((d) => d.id === day)?.label}</strong></div>
                <div><span>Horário</span><strong>{slot}</strong></div>
                <div><span>Duração</span><strong>50 minutos</strong></div>
              </div>

              <button className="button form-button" type="submit">Confirmar agendamento</button>
              <small>Você recebe a confirmação pelo WhatsApp. Cancelamento gratuito até 2h antes.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-grid"><a className="brand footer-brand" href="#inicio"><span className="brand-name">equilíbrio<span className="brand-spark">✦</span></span><span className="brand-caption">Studio de Pilates</span></a><p>Movimento, presença e cuidado<br />em cada encontro.</p><div className="footer-links"><a href="#estudio">O estúdio</a><a href="#aulas">Aulas</a><a href="#depoimentos">Depoimentos</a><a href="#faq">Dúvidas</a><a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp</a></div><div className="footer-bottom"><span>© 2026 Studio Equilíbrio Pilates</span><span>Site demonstrativo — personalize os dados antes de publicar ao público.</span></div></div></footer>
      <a className="floating-contact" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Agendar aula pelo WhatsApp">Agendar aula</a>
    </>
  );
}
