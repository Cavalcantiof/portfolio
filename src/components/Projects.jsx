const projects = [
  {
    title: 'RadarVaga IA',
    problem: 'Acompanhar manualmente vagas de dados em vários sites todos os dias e perder tempo com oportunidades repetidas.',
    solution: 'Automação em Python que lê o currículo em PDF, usa a API do Gemini para extrair o perfil, busca vagas locais e remotas via JSearch e envia oportunidades inéditas no Telegram com deduplicação em SQLite.',
    techs: ['Python', 'Gemini API', 'JSearch', 'SQLite', 'Telegram', 'Bash'],
    github: 'https://github.com/Cavalcantiof/radarvaga-ia',
  },
  {
    title: 'Organizador de Downloads',
    problem: 'Pasta Downloads desorganizada com diferentes tipos de arquivos misturados no dia a dia.',
    solution: 'Script em Python (sem dependências externas) que classifica arquivos por extensão em subpastas, ignora downloads em andamento e evita sobrescrever nomes repetidos.',
    techs: ['Python', 'pathlib', 'shutil', 'Automação'],
    github: 'https://github.com/Cavalcantiof/organizador-downloads',
  },
  {
    title: 'Assistente com IA via API',
    problem: 'Responder dúvidas frequentes e resumir textos longos rapidamente.',
    solution: 'Integração com API de IA com interface web simples para enviar perguntas e ver respostas.',
    techs: ['Python', 'IA', 'APIs', 'React'],
    github: 'https://github.com/Cavalcantiof',
  },
  {
    title: 'Portfólio Pessoal',
    problem: 'Reunir projetos, tecnologias e contatos em um só lugar para vagas de estágio.',
    solution: 'Aplicação web responsiva componentizada em React com Vite.',
    techs: ['React', 'JavaScript', 'CSS3'],
    github: 'https://github.com/Cavalcantiof',
  },
]

function Projects() {
  return (
    <section id="projetos" className="section">
      <h2 className="section-title">Projetos</h2>
      <p className="section-subtitle">
        Algumas soluções práticas focadas em resolver problemas reais.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3>{project.title}</h3>

            <p className="project-text">
              <strong>Problema:</strong> {project.problem}
            </p>
            <p className="project-text">
              <strong>Solução:</strong> {project.solution}
            </p>

            <div className="project-techs">
              {project.techs.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Ver código no GitHub →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects