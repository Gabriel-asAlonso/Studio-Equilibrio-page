"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const baseMessage = "Olá! Gostaria de agendar uma aula experimental no Studio Equilíbrio Pilates.";
const whatsapp = (message = baseMessage) =>
  `https://wa.me/?text=${encodeURIComponent(message)}`;

type IconProps = { className?: string };

function IconSpark({ className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2c.9 5.6 3.5 8.2 9 9-5.5.8-8.1 3.4-9 9-.9-5.6-3.5-8.2-9-9 5.5-.8 8.1-3.4 9-9Z" fill="currentColor" />
    </svg>
  );
}

function IconChevronLeft({ className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronRight({ className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPlus({ className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconCheck({ className = "" }: IconProps) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const EQ_USERS_KEY = "equilibrio_users";
const EQ_SESSION_KEY = "equilibrio_session_cpf";
const EQ_TRIALS_KEY = "equilibrio_trial_cpfs";

type UserAccount = { nome: string; celular: string; cpf: string; planos: string[] };

const benefits = [
  ["01", "Mais consciência corporal", "Perceba melhor seus movimentos e desenvolva uma relação mais atenta com o próprio corpo."],
  ["02", "Força com controle", "Trabalhe estabilidade e força de forma progressiva, respeitando seus limites e seu momento."],
  ["03", "Mobilidade e fluidez", "Movimentos orientados podem contribuir para uma rotina com mais liberdade e conforto."],
  ["04", "Postura no dia a dia", "A prática estimula alinhamento, coordenação e presença nas atividades cotidianas."],
  ["05", "Respiração consciente", "Respiração e movimento caminham juntos para criar uma experiência mais concentrada."],
  ["06", "Pausa para você", "Um encontro na semana para desacelerar, se movimentar e cuidar do seu bem-estar."],
];

// Planos de assinatura ordenados do mais barato para o mais caro (usado na paginação)
const plans = [
  { tag: "Pequenos grupos", title: "Pilates em grupo", price: 280, text: "A energia de praticar em grupo com poucas pessoas, orientação cuidadosa e ambiente tranquilo.", details: ["Até 4 alunos", "Turmas organizadas", "Evolução acompanhada"] },
  { tag: "Em dupla", title: "Pilates duo", price: 380, text: "Compartilhe a prática com alguém próximo sem abrir mão da atenção e da qualidade do acompanhamento.", details: ["Até 2 alunos", "Ritmos compatíveis", "Atenção individual"] },
  { tag: "Exclusivo", title: "Pilates individual", price: 450, text: "Uma aula totalmente dedicada aos seus objetivos, com acompanhamento próximo e ajustes em cada movimento.", details: ["50 minutos", "Plano personalizado", "Horários flexíveis"] },
];

const faqs = [
  ["Nunca fiz Pilates. Posso começar?", "Sim. A aula experimental serve justamente para conhecer você, seu momento e seus objetivos. Os movimentos são apresentados de forma progressiva."],
  ["Preciso ter condicionamento físico?", "Não. A prática é adaptável e o acompanhamento considera seu nível atual, sempre com orientação profissional."],
  ["Quanto tempo dura cada aula?", "As aulas têm duração aproximada de 50 minutos, incluindo preparação, prática e orientações finais."],
  ["O que devo vestir?", "Prefira roupas confortáveis que permitam se movimentar com liberdade. Não é necessário nenhum equipamento próprio."],
  ["Como funciona a aula experimental?", "Começamos com uma conversa breve, entendemos suas expectativas e conduzimos uma prática introdutória para você conhecer o método e o estúdio."],
];

const testimonials = [
  { name: "Marina L.", role: "Pilates individual", text: "Cheguei sem nenhuma prática e hoje sinto meu corpo muito mais forte, alinhado e presente no dia a dia.", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Carolina R.", role: "Pilates em grupo", text: "O acompanhamento próximo faz toda a diferença. Sinto que cada aula é pensada para o meu momento.", photo: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Beatriz S.", role: "Pilates duo", text: "Praticar com minha irmã e ainda assim receber atenção individual foi exatamente o que eu procurava.", photo: "https://randomuser.me/api/portraits/women/50.jpg" },
  { name: "Ana C.", role: "Pilates individual", text: "Nunca imaginei que cuidar da postura pudesse ser tão prazeroso. A equipe entende o que eu preciso.", photo: "https://randomuser.me/api/portraits/women/65.jpg" },
  { name: "Juliana P.", role: "Pilates em grupo", text: "Ambiente tranquilo, turma pequena e uma evolução que sinto semana após semana.", photo: "https://randomuser.me/api/portraits/women/33.jpg" },
  { name: "Fernanda M.", role: "Pilates duo", text: "Recuperei mobilidade que achava que tinha perdido. Recomendo de olhos fechados.", photo: "https://randomuser.me/api/portraits/women/22.jpg" },
  { name: "Renata S.", role: "Pilates individual", text: "Aqui me tratam como pessoa, não como número. O plano é realmente feito para mim.", photo: "https://randomuser.me/api/portraits/women/56.jpg" },
  { name: "Camila O.", role: "Pilates em grupo", text: "A evolução foi gradual e consciente, exatamente como eu precisava depois de tanto tempo parada.", photo: "https://randomuser.me/api/portraits/women/12.jpg" },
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

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function formatCPF(value: string) {
  const digits = onlyDigits(value).slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatPhone(value: string) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{4})(\d{1,4})$/, "$1-$2");
  }
  return digits.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d{1,4})$/, "$1-$2");
}

function isValidCPF(rawCpf: string) {
  const cpf = onlyDigits(rawCpf);
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf[i], 10) * (10 - i);
  let check1 = 11 - (sum % 11);
  if (check1 >= 10) check1 = 0;
  if (check1 !== parseInt(cpf[9], 10)) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf[i], 10) * (11 - i);
  let check2 = 11 - (sum % 11);
  if (check2 >= 10) check2 = 0;
  return check2 === parseInt(cpf[10], 10);
}

function isValidPhone(rawPhone: string) {
  const digits = onlyDigits(rawPhone);
  return digits.length === 10 || digits.length === 11;
}

function isValidNomeCompleto(value: string) {
  const trimmed = value.trim();
  if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(trimmed)) return false;
  const parts = trimmed.split(/\s+/).filter(Boolean);
  return parts.length >= 2 && parts.every((p) => p.length >= 2);
}

function getUsers(): UserAccount[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(EQ_USERS_KEY) || "[]");
    return (Array.isArray(parsed) ? parsed : []).map((u: UserAccount) => ({ ...u, planos: u.planos ?? [] }));
  } catch {
    return [];
  }
}

function saveUsers(users: UserAccount[]) {
  window.localStorage.setItem(EQ_USERS_KEY, JSON.stringify(users));
}

function getTrialCpfs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(EQ_TRIALS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveTrialCpfs(cpfs: string[]) {
  window.localStorage.setItem(EQ_TRIALS_KEY, JSON.stringify(cpfs));
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [day, setDay] = useState(weekdays[0].id);
  const [slot, setSlot] = useState(slots[0]);
  const [planIndex, setPlanIndex] = useState(0);
  const [serviceType, setServiceType] = useState<string>("Aula experimental");
  const [planFeedback, setPlanFeedback] = useState("");

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [trialUsedCpfs, setTrialUsedCpfs] = useState<string[]>([]);

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "cadastro">("login");
  const [authError, setAuthError] = useState("");
  const [loginCpf, setLoginCpf] = useState("");
  const [signupNome, setSignupNome] = useState("");
  const [signupCelular, setSignupCelular] = useState("");
  const [signupCpf, setSignupCpf] = useState("");

  const [bookingFeedback, setBookingFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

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
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-word]"));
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

  // Restaura sessão de login e lista de CPFs que já usaram a aula experimental
  useEffect(() => {
    setTrialUsedCpfs(getTrialCpfs());
    const sessionCpf = window.localStorage.getItem(EQ_SESSION_KEY);
    if (sessionCpf) {
      const found = getUsers().find((u) => u.cpf === sessionCpf);
      if (found) setCurrentUser(found);
    }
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

  function openAuth(mode: "login" | "cadastro") {
    setAuthMode(mode);
    setAuthError("");
    setAuthOpen(true);
  }

  function closeAuth() {
    setAuthOpen(false);
    setAuthError("");
    setLoginCpf("");
    setSignupNome("");
    setSignupCelular("");
    setSignupCpf("");
  }

  function handleLogout() {
    window.localStorage.removeItem(EQ_SESSION_KEY);
    setCurrentUser(null);
    setBookingFeedback(null);
    setPlanFeedback("");
  }

  function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cpfDigits = onlyDigits(loginCpf);
    if (!isValidCPF(cpfDigits)) {
      setAuthError("Informe um CPF válido para entrar.");
      return;
    }
    const user = getUsers().find((u) => u.cpf === cpfDigits);
    if (!user) {
      setAuthError("Não encontramos cadastro com este CPF. Crie sua conta na aba Cadastro.");
      return;
    }
    window.localStorage.setItem(EQ_SESSION_KEY, user.cpf);
    setCurrentUser(user);
    closeAuth();
  }

  function handleSignupSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidNomeCompleto(signupNome)) {
      setAuthError("Informe seu nome completo (nome e sobrenome).");
      return;
    }
    if (!isValidPhone(signupCelular)) {
      setAuthError("Informe um número de celular válido, com DDD.");
      return;
    }
    if (!isValidCPF(signupCpf)) {
      setAuthError("Informe um CPF válido.");
      return;
    }
    const cpfDigits = onlyDigits(signupCpf);
    const users = getUsers();
    if (users.some((u) => u.cpf === cpfDigits)) {
      setAuthError("Este CPF já possui cadastro. Faça login na aba Entrar.");
      return;
    }
    const newUser: UserAccount = {
      nome: signupNome.trim(),
      celular: onlyDigits(signupCelular),
      cpf: cpfDigits,
      planos: [],
    };
    saveUsers([...users, newUser]);
    window.localStorage.setItem(EQ_SESSION_KEY, newUser.cpf);
    setCurrentUser(newUser);
    closeAuth();
  }

  function handleAddPlan(planTitle: string) {
    if (!currentUser) {
      openAuth("login");
      return;
    }
    if (currentUser.planos.includes(planTitle)) {
      setPlanFeedback(`Você já tem o plano ${planTitle} na sua conta.`);
      return;
    }
    const updatedUser: UserAccount = { ...currentUser, planos: [...currentUser.planos, planTitle] };
    const users = getUsers().map((u) => (u.cpf === updatedUser.cpf ? updatedUser : u));
    saveUsers(users);
    setCurrentUser(updatedUser);
    setServiceType(planTitle);
    setPlanFeedback(`Plano ${planTitle} adicionado à sua conta! Já dá para agendar no formulário abaixo.`);
  }

  function handleBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!currentUser) {
      openAuth("login");
      return;
    }
    if (noServiceAvailable) {
      setBookingFeedback({ type: "error", text: "Este CPF já utilizou a aula experimental gratuita. Escolha um plano para continuar agendando." });
      return;
    }
    if (serviceType === "Aula experimental" && trialUsedCpfs.includes(currentUser.cpf)) {
      setBookingFeedback({ type: "error", text: "Este CPF já utilizou a aula experimental gratuita. Fale com a gente para conhecer nossos planos." });
      return;
    }
    const dayLabel = weekdays.find((d) => d.id === day)?.label ?? "a combinar";
    const serviceLabel = serviceType === "Aula experimental" ? "uma aula experimental" : `uma aula do plano ${serviceType}`;
    const message = `Olá! Meu nome é ${currentUser.nome}. Gostaria de agendar ${serviceLabel} de Pilates na ${dayLabel} às ${slot}. Meu celular: ${formatPhone(currentUser.celular)}.`;
    if (serviceType === "Aula experimental") {
      const updatedTrials = [...trialUsedCpfs, currentUser.cpf];
      saveTrialCpfs(updatedTrials);
      setTrialUsedCpfs(updatedTrials);
    }
    setBookingFeedback({ type: "success", text: "Agendamento enviado! Confirme os detalhes pelo WhatsApp que abriu agora." });
    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  }

  const activePlan = plans[planIndex];
  const trialAlreadyUsed = !!currentUser && trialUsedCpfs.includes(currentUser.cpf);
  const ownedPlans = currentUser?.planos ?? [];
  const serviceOptions = [...(trialAlreadyUsed ? [] : ["Aula experimental"]), ...ownedPlans];
  const noServiceAvailable = serviceOptions.length === 0;

  useEffect(() => {
    if (serviceOptions.length > 0 && !serviceOptions.includes(serviceType)) {
      setServiceType(serviceOptions[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, trialAlreadyUsed]);

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <header className={`site-header ${scrolled ? "has-shadow" : ""}`}>
        <div className="header-inner container">
          <a className="brand" href="#inicio" aria-label="Studio Equilíbrio Pilates — início">
            <span className="brand-name">equilíbrio<span className="brand-spark"><IconSpark /></span></span>
            <span className="brand-caption">Studio de Pilates</span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            {[["Início","inicio"],["O estúdio","estudio"],["Benefícios","beneficios"],["Aulas","aulas"],["Depoimentos","depoimentos"],["Dúvidas","faq"]].map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="header-actions">
            {currentUser ? (
              <div className="nav-auth">
                <span className="user-chip">Olá, {currentUser.nome.split(" ")[0]}</span>
                <button type="button" className="nav-auth-btn" onClick={handleLogout}>Sair</button>
              </div>
            ) : (
              <button type="button" className="nav-auth-btn" onClick={() => openAuth("login")}>Entrar / Cadastrar</button>
            )}
            <a className="header-cta" href="#agendamento">Agendar aula</a>
          </div>
        </div>
        <span className="scroll-progress" style={{ width: `${progress}%` }} />
      </header>

      {authOpen && (
        <div className="auth-overlay" role="dialog" aria-modal="true" aria-label="Login e cadastro">
          <div className="auth-modal">
            <button type="button" className="auth-close" aria-label="Fechar" onClick={closeAuth}>×</button>
            <div className="auth-tabs">
              <button type="button" className={`auth-tab ${authMode === "login" ? "active" : ""}`} onClick={() => { setAuthMode("login"); setAuthError(""); }}>Entrar</button>
              <button type="button" className={`auth-tab ${authMode === "cadastro" ? "active" : ""}`} onClick={() => { setAuthMode("cadastro"); setAuthError(""); }}>Criar conta</button>
            </div>

            {authError && <p className="auth-error">{authError}</p>}

            {authMode === "login" ? (
              <form className="auth-form" onSubmit={handleLoginSubmit}>
                <label>CPF
                  <input type="text" inputMode="numeric" placeholder="000.000.000-00" value={loginCpf} onChange={(e) => setLoginCpf(formatCPF(e.target.value))} maxLength={14} required />
                </label>
                <button className="button button-primary auth-submit" type="submit">Entrar</button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleSignupSubmit}>
                <label>Nome completo
                  <input type="text" placeholder="Seu nome e sobrenome" value={signupNome} onChange={(e) => setSignupNome(e.target.value)} required />
                </label>
                <label>Celular
                  <input type="text" inputMode="numeric" placeholder="(00) 00000-0000" value={signupCelular} onChange={(e) => setSignupCelular(formatPhone(e.target.value))} maxLength={15} required />
                </label>
                <label>CPF
                  <input type="text" inputMode="numeric" placeholder="000.000.000-00" value={signupCpf} onChange={(e) => setSignupCpf(formatCPF(e.target.value))} maxLength={14} required />
                </label>
                <button className="button button-primary auth-submit" type="submit">Criar conta</button>
              </form>
            )}
          </div>
        </div>
      )}

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">São Paulo · Brasil</p>
            <h1 id="hero-title">Seu corpo em <em data-reveal-word>equilíbrio</em>. Sua vida em movimento.</h1>
            <p className="hero-lead">Aulas de Pilates personalizadas para você se movimentar com mais confiança, consciência e leveza.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#agendamento">Agende sua aula experimental</a>
              <a className="button button-outline" href="#estudio">Conheça o estúdio</a>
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
              {[0, 1, 2, 3, 4, 5, 6, 7].map((group) => (
                <div className="marquee-group" key={group}>
                  <span>Pilates Reformer</span><i><IconSpark className="icon-spark-marquee" /></i><span>Mat Pilates</span><i><IconSpark className="icon-spark-marquee" /></i><span>Aulas individuais</span><i><IconSpark className="icon-spark-marquee" /></i><span>Pilates em grupo</span><i><IconSpark className="icon-spark-marquee" /></i>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="about section" id="estudio">
          <div className="container about-grid">
            <div className="about-visual reveal-shape" data-reveal>
              <img src="/images/studio-interior.png" alt="Ambiente acolhedor do Studio Equilíbrio com aparelhos de Pilates" />
            </div>
            <div className="about-copy" data-reveal>
              <p className="section-kicker">O Studio Equilíbrio</p>
              <h2>Cuidado em cada detalhe. Presença em cada <em data-reveal-word>movimento</em>.</h2>
              <p className="section-lead">Mais do que um espaço para se exercitar, criamos uma experiência acolhedora, atenta e tranquila. Cada aula parte de uma escuta cuidadosa para que a prática faça sentido para você.</p>
              <p>Nossos encontros combinam os princípios do Pilates com acompanhamento próximo, equipamentos completos e turmas realmente reduzidas.</p>
              <div className="about-stats" ref={statsRef}>
                <div><strong ref={(el) => { if (el) statTargets.current[0] = el; }}>00</strong><span>minutos de aula</span></div>
                <div><strong ref={(el) => { if (el) statTargets.current[1] = el; }}>00</strong><span>alunos por turma</span></div>
                <div><strong ref={(el) => { if (el) statTargets.current[2] = el; }}>00</strong><span>Professor por sala/pessoa</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits section" id="beneficios">
          <div className="container">
            <div className="section-heading split-heading" data-reveal>
              <div><p className="section-kicker light">Por que praticar</p><h2>Movimento que se reflete em toda a sua <em data-reveal-word>rotina</em>.</h2></div>
              <p>O Pilates trabalha corpo e atenção de forma integrada. Com consistência e orientação, a prática pode contribuir para uma vida mais ativa e consciente.</p>
            </div>
            <div className="benefits-grid">
              {benefits.map(([,title,text], i) => <article className="benefit-card" key={title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="method section">
          <div className="container method-grid">
            <div className="method-intro" data-reveal><p className="section-kicker">Sua jornada</p><h2>Comece no seu ritmo. Evolua com <em data-reveal-word>consciência</em>.</h2><p>Um processo simples e acompanhado desde o primeiro contato.</p><a className="text-link" href="#agendamento">Quero começar</a></div>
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
            <div className="section-heading centered" data-reveal><p className="section-kicker">Planos de assinatura</p><h2>Um jeito de praticar que combina com <em data-reveal-word>você</em>.</h2><p>Escolha o formato ideal — do mais acessível ao mais exclusivo — e conte com orientação próxima em todos eles.</p></div>
            <div className="plan-pager" data-reveal>
              <div className="plan-row">
                <button type="button" className="plan-arrow" onClick={() => setPlanIndex((i) => Math.max(0, i - 1))} disabled={planIndex === 0} aria-label="Plano anterior"><IconChevronLeft /></button>
                <div className="plan-viewport">
                  <article className={`class-card plan-card ${activePlan.tag === "Exclusivo" ? "featured" : ""}`} key={activePlan.title}>
                    <span className="class-tag">{activePlan.tag}</span>
                    <span className="class-index">0{planIndex + 1}</span>
                    <h3>{activePlan.title}</h3>
                    <p className="plan-price">R$ {activePlan.price}<span>/mês</span></p>
                    <p>{activePlan.text}</p>
                    <ul>{activePlan.details.map((d) => <li key={d}><IconSpark className="icon-spark-li" />{d}</li>)}</ul>
                    <div className="plan-card-actions">
                      <a href={whatsapp(`Olá! Gostaria de saber mais sobre o plano ${activePlan.title}.`)} target="_blank" rel="noreferrer">Tenho interesse</a>
                      <button type="button" className="plan-activate" onClick={() => handleAddPlan(activePlan.title)}>
                        {ownedPlans.includes(activePlan.title) ? <><IconCheck className="icon-check-inline" /> Plano na sua conta</> : "Adicionar à minha conta"}
                      </button>
                    </div>
                  </article>
                </div>
                <button type="button" className="plan-arrow" onClick={() => setPlanIndex((i) => Math.min(plans.length - 1, i + 1))} disabled={planIndex === plans.length - 1} aria-label="Próximo plano"><IconChevronRight /></button>
              </div>
              <div className="plan-dots">
                {plans.map((p, i) => (
                  <button type="button" key={p.title} className={`plan-dot ${i === planIndex ? "active" : ""}`} onClick={() => setPlanIndex(i)} aria-label={`Ver plano ${p.title}`} />
                ))}
              </div>
              {planFeedback && <p className="plan-feedback">{planFeedback}</p>}
            </div>
          </div>
        </section>

        <section className="care section">
          <div className="container care-grid">
            <div className="care-quote" data-reveal><span className="big-spark"><IconSpark /></span><blockquote>&ldquo;Não é sobre fazer mais. É sobre se movimentar <em data-reveal-word>melhor</em>, com presença e intenção.&rdquo;</blockquote></div>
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
              <h2>Resultados que se sentem <em data-reveal-word>por si</em>.</h2>
              <p>Histórias reais de quem transformou a rotina com o Pilates no Studio Equilíbrio. <small className="photo-disclaimer">Fotos ilustrativas.</small></p>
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
                        <img className="avatar-photo" src={t.photo} alt={`Foto ilustrativa de ${t.name}`} loading="lazy" width={44} height={44} />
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
            <div data-reveal><p className="section-kicker">Dúvidas frequentes</p><h2>Tudo o que você precisa saber antes da <em data-reveal-word>primeira aula</em>.</h2><p>Ainda ficou com alguma dúvida? Fale com a gente e teremos prazer em ajudar.</p><a className="text-link" href={whatsapp("Olá! Tenho uma dúvida sobre as aulas de Pilates.")} target="_blank" rel="noreferrer">Falar com o studio</a></div>
            <div className="faq-list">{faqs.map(([q,a],index) => <details key={q} open={index === 0} data-reveal style={{ transitionDelay: `${index * 60}ms` }}><summary><span>{q}</span><i className="faq-icon"><IconPlus /></i></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="contact section" id="agendamento">
          <div className="container contact-shell">
            <div className="contact-copy" data-reveal>
              <p className="section-kicker light">Seu primeiro movimento</p>
              <h2>Agende sua aula <em data-reveal-word>experimental</em>.</h2>
              <p>Escolha o dia e o horário que combinam com sua rotina. Você recebe a confirmação e pode ajustar tudo pelo WhatsApp.</p>
              <p>Para garantir que todo mundo aproveite a experiência, cada CPF tem direito a <strong>uma única aula experimental gratuita</strong>. Depois disso, é só escolher um dos nossos planos.</p>
            </div>

            <form className="booking-card" onSubmit={handleBooking} data-reveal style={{ transitionDelay: "80ms" }}>
              {!currentUser ? (
                <div className="booking-locked">
                  <p className="booking-step">Antes de agendar</p>
                  <p>Crie sua conta ou faça login para agendar sua aula experimental. Assim conseguimos garantir uma aula gratuita por CPF.</p>
                  <button type="button" className="button button-primary" onClick={() => openAuth("cadastro")}>Criar conta e agendar</button>
                  <button type="button" className="text-link" onClick={() => openAuth("login")}>Já tenho conta — Entrar</button>
                </div>
              ) : (
                <>
                  <div className="booking-user">
                    <span>Agendando como <strong>{currentUser.nome}</strong></span>
                    <button type="button" onClick={handleLogout}>Trocar conta</button>
                  </div>

                  {noServiceAvailable && (
                    <p className="booking-notice">Este CPF já utilizou a aula experimental gratuita. <a href="#aulas" className="notice-link">Conheça nossos planos</a> ou fale direto pelo <a href={whatsapp()} target="_blank" rel="noreferrer" className="notice-link">WhatsApp</a>.</p>
                  )}

                  <p className="booking-step">01 · Escolha o serviço</p>
                  <div className="service-picker">
                    {serviceOptions.map((option) => (
                      <button type="button" key={option} className={`service-chip ${serviceType === option ? "active" : ""}`} onClick={() => setServiceType(option)} disabled={noServiceAvailable}>{option}</button>
                    ))}
                    {noServiceAvailable && <span className="service-empty">Nenhum serviço disponível — adicione um plano acima.</span>}
                  </div>

                  <p className="booking-step">02 · Escolha o dia <span>domingo fechado</span></p>
                  <div className="day-picker">
                    {weekdays.map((d) => (
                      <button type="button" key={d.id} className={`day-chip ${day === d.id ? "active" : ""}`} onClick={() => setDay(d.id)} disabled={noServiceAvailable}>{d.label.replace("-feira","")}</button>
                    ))}
                  </div>

                  <p className="booking-step">03 · Escolha o horário</p>
                  <div className="slot-grid">
                    {slots.map((s) => (
                      <button type="button" key={s} className={`slot-chip ${slot === s ? "active" : ""}`} onClick={() => setSlot(s)} disabled={noServiceAvailable}>{s}</button>
                    ))}
                  </div>

                  <div className="booking-summary">
                    <div><span>Serviço</span><strong>{serviceType}</strong></div>
                    <div><span>Dia</span><strong>{weekdays.find((d) => d.id === day)?.label}</strong></div>
                    <div><span>Horário</span><strong>{slot}</strong></div>
                    <div><span>Duração</span><strong>50 minutos</strong></div>
                  </div>

                  <button className="button form-button" type="submit" disabled={noServiceAvailable}>Confirmar agendamento</button>
                  {bookingFeedback && <p className={`booking-feedback ${bookingFeedback.type}`}>{bookingFeedback.text}</p>}
                  <small>Você recebe a confirmação pelo WhatsApp. Cancelamento gratuito até 2h antes.</small>
                </>
              )}
            </form>
          </div>
        </section>

        <section className="location section" id="localizacao">
          <div className="container location-grid">
            <div className="location-info" data-reveal>
              <p className="section-kicker">Onde estamos</p>
              <h2>Venha nos <em data-reveal-word>conhecer</em>.</h2>
              <div className="location-list">
                <div><span>Endereço</span><strong>Rua Exemplo, 123 — Vila Mariana, São Paulo — SP</strong></div>
                <div><span>Atendimento</span><strong>Segunda a sábado, com hora marcada</strong></div>
                <div><span>WhatsApp</span><strong>(11) 99999-0000</strong></div>
              </div>
              <a className="button button-outline" href={whatsapp()} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
            </div>
            <div className="location-map" data-reveal style={{ transitionDelay: "80ms" }}>
              <div className="map-frame">
                <iframe
                  title="Localização do Studio Equilíbrio Pilates"
                  src="https://www.google.com/maps?q=Vila+Mariana,+São+Paulo+-+SP&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-grid"><a className="brand footer-brand" href="#inicio"><span className="brand-name">equilíbrio<span className="brand-spark"><IconSpark /></span></span><span className="brand-caption">Studio de Pilates</span></a><p>Movimento, presença e cuidado<br />em cada encontro.</p><div className="footer-links"><a href="#estudio">O estúdio</a><a href="#aulas">Aulas</a><a href="#depoimentos">Depoimentos</a><a href="#faq">Dúvidas</a><a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp</a></div><div className="footer-bottom"><span>© 2026 Studio Equilíbrio Pilates</span><span>Site demonstrativo — personalize os dados antes de publicar ao público.</span></div></div></footer>
    </>
  );
}