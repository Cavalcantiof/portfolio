function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contato" className="footer">
      <div className="footer-inner">
        <h2 className="section-title">Vamos conversar?</h2>
        <p className="footer-text">
          Estou aberto a oportunidades de estágio e troca de ideias sobre
          tecnologia, automações e projetos.
        </p>

        <div className="footer-links">
          <a href="mailto:seuemail@exemplo.com" className="btn btn-primary">
            Enviar e-mail
          </a>
          <a
            href="https://github.com/seu-usuario"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/seu-usuario"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            LinkedIn
          </a>
        </div>

        <p className="footer-copy">
          © {currentYear} Samuel Cavalcanti. Feito com React e Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer