import minhaFoto from '../assets/MinhaFoto.jpeg'

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          <span className="status-dot" aria-hidden="true" />
          Disponível para estágio
        </span>

        <h1 className="hero-title">
          Estudante de ADS focado em
          <br />
          <span className="hero-gradient">Python, Automações e IA</span>.
        </h1>

        <p className="hero-subtitle">
          Gosto de resolver problemas criando automações e tirando ideias do
          papel, quase sempre com a ajuda dos meus parceiros{' '}
          <strong className="ai-gemini">Gemini</strong> e{' '}
          <strong className="ai-claude">Claude</strong>.
        </p>

        <div className="hero-actions">
          <a href="#projetos" className="btn btn-primary">
            Ver projetos
          </a>
          <a href="#contato" className="btn btn-secondary">
            Entrar em contato
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src={minhaFoto}
          alt="Foto de Samuel Cavalcanti"
          loading="eager"
        />
      </div>
    </section>
  )
}

export default Hero