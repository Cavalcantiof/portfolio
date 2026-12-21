const techGroups = [
  {
    title: 'Foco Principal',
    accent: 'tech-blue',
    items: ['Python', 'Automação de Tarefas', 'Integração com APIs', 'IA'],
  },
  {
    title: 'Desenvolvimento Web',
    accent: 'tech-purple',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Ferramentas de Apoio',
    accent: 'tech-green',
    items: ['Git', 'GitHub'],
  },
]

function Technologies() {
  return (
    <section id="tecnologias" className="section">
      <h2 className="section-title">Tecnologias</h2>
      <p className="section-subtitle">
        Ferramentas que uso e venho aprofundando nos meus estudos e projetos.
      </p>

      <div className="tech-grid">
        {techGroups.map((group) => (
          <div key={group.title} className={`tech-card ${group.accent}`}>
            <h3>{group.title}</h3>
            <ul className="tech-list">
              {group.items.map((item) => (
                <li key={item} className="tech-badge">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Technologies