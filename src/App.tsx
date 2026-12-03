import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import heroImage from "./assets/meetsport-hero.png";

type AuthMode = "login" | "signup" | null;

const sports = ["Corrida", "Beach tennis", "Futebol", "Musculação", "Ciclismo", "Vôlei"];

const features = [
  {
    number: "01",
    icon: Search,
    title: "Match que faz sentido",
    text: "Encontre pessoas com o mesmo esporte, nível, região e disponibilidade que você.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Seu esporte por perto",
    text: "Descubra quadras, grupos, treinos e partidas acontecendo perto de você.",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Marcou, aconteceu",
    text: "Organize sua rotina esportiva e transforme planos em movimento de verdade.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="MeetSport, início">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span>meet</span>
      <strong>sport</strong>
    </a>
  );
}

function AuthModal({ mode, onClose, onModeChange, onSuccess }: {
  mode: Exclude<AuthMode, null>;
  onClose: () => void;
  onModeChange: (mode: Exclude<AuthMode, null>) => void;
  onSuccess: (name: string) => void;
}) {
  const isSignup = mode === "signup";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">
          <X size={20} />
        </button>
        <span className="eyebrow"><Zap size={14} /> Sua próxima partida começa aqui</span>
        <h2 id="auth-title">{isSignup ? "Entre para o time." : "Bom ter você de volta."}</h2>
        <p>{isSignup ? "Crie seu perfil e encontre a sua comunidade esportiva." : "Acesse sua conta para continuar se movimentando."}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const name = String(form.get("name") || "").trim();
            onSuccess(name || (isSignup ? "Atleta" : "Você"));
          }}
        >
          {isSignup && (
            <label>
              Nome
              <input name="name" type="text" placeholder="Como podemos chamar você?" autoComplete="name" required />
            </label>
          )}
          <label>
            E-mail
            <input name="email" type="email" placeholder="voce@email.com" autoComplete="email" required />
          </label>
          <label>
            Senha
            <input name="password" type="password" minLength={8} placeholder="Mínimo de 8 caracteres" autoComplete={isSignup ? "new-password" : "current-password"} required />
          </label>
          <button className="button button-primary modal-submit" type="submit">
            {isSignup ? "Criar minha conta" : "Entrar"} <ArrowRight size={18} />
          </button>
        </form>
        <div className="modal-switch">
          {isSignup ? "Já faz parte?" : "Ainda não tem conta?"}
          <button type="button" onClick={() => onModeChange(isSignup ? "login" : "signup")}>
            {isSignup ? "Entrar" : "Cadastre-se"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedSport, setSelectedSport] = useState(sports[0]);
  const [sessionName, setSessionName] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);

  const scrollToCommunity = () => {
    document.querySelector("#comunidade")?.scrollIntoView({ behavior: "smooth" });
  };

  const completeAuth = (name: string) => {
    setSessionName(name);
    setAuthMode(null);
    setShowWelcome(true);
    window.setTimeout(() => setShowWelcome(false), 4200);
  };

  return (
    <main>
      <section className="hero-shell" id="inicio">
        <header className="site-header">
          <Brand />
          <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
            <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
            <a href="#comunidade" onClick={() => setMenuOpen(false)}>Comunidade</a>
            {sessionName ? (
              <>
                <span className="account-greeting">Olá, {sessionName}</span>
                <button className="button button-primary nav-cta" type="button" onClick={scrollToCommunity}>
                  Explorar comunidade <ArrowRight size={17} />
                </button>
              </>
            ) : (
              <>
                <button className="login-link" type="button" onClick={() => { setAuthMode("login"); setMenuOpen(false); }}>Entrar</button>
                <button className="button button-primary nav-cta" type="button" onClick={() => { setAuthMode("signup"); setMenuOpen(false); }}>
                  Começar agora <ArrowRight size={17} />
                </button>
              </>
            )}
          </nav>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Abrir menu" aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </header>

        <div className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={14} /> Conexões que colocam você em movimento</span>
            <h1>O esporte fica melhor quando é <em>compartilhado.</em></h1>
            <p>Encontre parceiros, descubra lugares e marque partidas com quem tem o mesmo ritmo que você.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" type="button" onClick={() => setAuthMode("signup")}>
                Encontrar meu time <ArrowRight size={19} />
              </button>
              <button className="button button-secondary button-large" type="button" onClick={scrollToCommunity}>
                Explorar a comunidade
              </button>
            </div>
            <div className="proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>JL</span><span>MA</span><span>RC</span><span>+</span>
              </div>
              <p><strong>12 mil+</strong> pessoas já entraram em quadra</p>
            </div>
          </div>

          <div className="hero-visual">
            <img src={heroImage} alt="Grupo de amigos reunido em uma quadra esportiva" />
            <div className="match-card">
              <div className="match-icon"><Check size={18} /></div>
              <div><span>Novo match</span><strong>Treino amanhã, 18h</strong></div>
              <ChevronDown size={18} />
            </div>
            <div className="location-chip"><MapPin size={15} /> 2,4 km de você</div>
            <div className="hero-index">01 — 04</div>
          </div>
        </div>
      </section>

      <section className="sports-strip" aria-label="Modalidades disponíveis">
        <span>Encontre sua modalidade</span>
        <div className="sport-options">
          {sports.map((sport) => (
            <button
              className={selectedSport === sport ? "is-selected" : ""}
              type="button"
              key={sport}
              onClick={() => setSelectedSport(sport)}
            >
              {sport}
            </button>
          ))}
        </div>
      </section>

      <section className="how-section" id="como-funciona">
        <div className="section-heading">
          <span className="eyebrow dark"><Zap size={14} /> Simples como chamar para jogar</span>
          <h2>Menos planos adiados.<br /><em>Mais histórias em movimento.</em></h2>
          <p>Do primeiro match à próxima partida, o MeetSport aproxima você de pessoas e experiências que combinam com a sua rotina.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ number, icon: Icon, title, text }) => (
            <article className="feature-card" key={number}>
              <div className="feature-top"><span>{number}</span><Icon size={24} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <button type="button" onClick={() => setAuthMode("signup")} aria-label={`Saiba mais sobre ${title}`}>
                Descobrir <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section" id="comunidade">
        <div className="community-copy">
          <span className="eyebrow"><Users size={14} /> Feito para quem quer fazer junto</span>
          <h2>Seu próximo treino não precisa ser sozinho.</h2>
          <p>Entre em comunidades, converse com pessoas reais e encontre motivação para manter o esporte na agenda.</p>
          <div className="community-stats">
            <div><strong>480+</strong><span>comunidades ativas</span></div>
            <div><strong>32</strong><span>modalidades</span></div>
            <div><strong>4,9</strong><span>avaliação média</span></div>
          </div>
          <button className="button button-primary button-large" type="button" onClick={() => setAuthMode("signup")}>
            Fazer parte <ArrowRight size={19} />
          </button>
        </div>
        <div className="conversation-card">
          <div className="conversation-head">
            <div><span className="online-dot" /> Corrida no Parque</div>
            <span>28 membros</span>
          </div>
          <div className="message message-left">
            <span>LP</span><p>Treino leve amanhã às 6h30. Quem vem?</p>
          </div>
          <div className="message message-right">
            <p>Eu vou! Encontro vocês no portão 2.</p><span>VM</span>
          </div>
          <div className="message message-left">
            <span>BR</span><p>Fechado. Já coloquei na agenda!</p>
          </div>
          <div className="message-input"><MessageCircle size={17} /><span>Escreva uma mensagem...</span><ArrowRight size={17} /></div>
        </div>
      </section>

      <footer>
        <Brand />
        <p>Movimento aproxima. Esporte transforma.</p>
        <span>© 2025 MeetSport</span>
      </footer>

      {showWelcome && (
        <div className="success-toast" role="status">
          <span><Check size={17} /></span>
          <div><strong>Cadastro concluído</strong><p>Bem-vindo ao MeetSport, {sessionName}.</p></div>
          <button type="button" onClick={() => setShowWelcome(false)} aria-label="Fechar confirmação"><X size={16} /></button>
        </div>
      )}
      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onModeChange={setAuthMode}
          onSuccess={completeAuth}
        />
      )}
    </main>
  );
}
