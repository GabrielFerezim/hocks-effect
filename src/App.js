import './App.css';

const skills = [
  {
    title: 'Front-end (React)',
    items: ['React', 'Vite/CRA', 'CSS Modules', 'UI/UX', 'Acessibilidade'],
  },
  {
    title: 'Back-end (Node.js)',
    items: ['Node.js', 'Express', 'REST APIs', 'Autenticação JWT', 'Testes'],
  },
  {
    title: 'Banco de dados (MongoDB)',
    items: ['Mongoose', 'Modelagem', 'Indexação', 'Agregações', 'Backup'],
  },
];

const projects = [
  {
    name: 'Catálogo de Produtos',
    description:
      'Aplicação completa com React, Node e MongoDB para cadastrar, filtrar e publicar produtos.',
    stack: ['React', 'Node', 'MongoDB'],
  },
  {
    name: 'CRM para Autônomos',
    description:
      'Gestão de contatos e histórico de interações com dashboard em tempo real.',
    stack: ['React', 'Express', 'MongoDB'],
  },
  {
    name: 'Plataforma de Cursos',
    description:
      'Controle de matrículas, aulas e progresso com painel administrativo.',
    stack: ['React', 'Node', 'MongoDB'],
  },
];

const experience = [
  {
    title: 'Desenvolvedor Full Stack',
    company: 'Freelancer',
    period: '2022 - Atual',
    details:
      'Criação de soluções completas, do design à API, com foco em performance e experiência do usuário.',
  },
  {
    title: 'Estudante de Engenharia de Software',
    company: 'Universidade',
    period: '2019 - 2022',
    details:
      'Bases sólidas em algoritmos, estrutura de dados e desenvolvimento web.',
  },
];

const services = [
  {
    title: 'Sites e Landing Pages',
    description: 'Páginas responsivas, rápidas e com SEO para apresentar seu negócio.',
  },
  {
    title: 'Aplicações Web',
    description: 'Soluções sob medida com autenticação, painéis e integrações.',
  },
  {
    title: 'APIs e Integrações',
    description: 'APIs REST robustas com Node e MongoDB para escalar seu produto.',
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <nav className="navbar">
          <span className="logo">Gabriel.dev</span>
          <div className="nav-links">
            <a href="#sobre">Sobre</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato" className="button button-outline">
              Contato
            </a>
          </div>
        </nav>
        <div className="hero-content">
          <div>
            <p className="tag">Disponível para novos projetos</p>
            <h1>
              Portfólio Full Stack com <span>React</span>, <span>Node</span> e{' '}
              <span>MongoDB</span>.
            </h1>
            <p className="subtitle">
              Crio experiências digitais completas: interface moderna, APIs seguras e banco de dados
              escalável.
            </p>
            <div className="hero-actions">
              <a className="button" href="#projetos">
                Ver projetos
              </a>
              <a className="button button-ghost" href="#contato">
                Vamos conversar
              </a>
            </div>
          </div>
          <div className="hero-card">
            <h3>Stack principal</h3>
            <ul>
              <li>React + Design System</li>
              <li>Node.js + Express</li>
              <li>MongoDB + Mongoose</li>
            </ul>
            <div className="stats">
              <div>
                <strong>20+</strong>
                <span>Projetos</span>
              </div>
              <div>
                <strong>5 anos</strong>
                <span>Experiência</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Entrega</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="sobre" className="section about">
          <div>
            <h2>Sobre</h2>
            <p>
              Sou Gabriel, desenvolvedor full stack apaixonado por transformar ideias em produtos
              digitais. Trabalho com React no front-end, Node no back-end e MongoDB para dados.
            </p>
            <p>
              Meu objetivo é entregar soluções rápidas, escaláveis e com foco em resultados de
              negócio.
            </p>
          </div>
          <div className="about-card">
            <h3>Highlights</h3>
            <ul>
              <li>Arquitetura de projetos full stack</li>
              <li>UI moderna com foco em conversão</li>
              <li>APIs escaláveis e documentação completa</li>
            </ul>
          </div>
        </section>

        <section id="habilidades" className="section">
          <div className="section-header">
            <h2>Habilidades</h2>
            <p>Uma visão clara das tecnologias que uso para entregar valor em cada etapa.</p>
          </div>
          <div className="grid">
            {skills.map((skill) => (
              <article key={skill.title} className="card">
                <h3>{skill.title}</h3>
                <ul>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="section">
          <div className="section-header">
            <h2>Projetos em destaque</h2>
            <p>Experiências completas, da interface ao banco de dados.</p>
          </div>
          <div className="grid">
            {projects.map((project) => (
              <article key={project.name} className="card project-card">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h2>Serviços</h2>
            <p>Da estratégia ao deploy com foco em performance.</p>
          </div>
          <div className="grid">
            {services.map((service) => (
              <article key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section timeline">
          <div className="section-header">
            <h2>Experiência</h2>
            <p>Minha trajetória em tecnologia e projetos entregues.</p>
          </div>
          <div className="timeline-list">
            {experience.map((item) => (
              <article key={item.title} className="timeline-item">
                <div>
                  <h3>{item.title}</h3>
                  <span>{item.company}</span>
                </div>
                <div>
                  <strong>{item.period}</strong>
                  <p>{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="section contact">
          <div>
            <h2>Vamos construir seu próximo projeto</h2>
            <p>
              Pronto para transformar sua ideia em um produto real? Me chame e vamos planejar a
              solução ideal.
            </p>
          </div>
          <div className="contact-card">
            <div>
              <h3>Contato</h3>
              <p>gabriel@email.com</p>
              <p>(11) 99999-9999</p>
            </div>
            <a className="button" href="mailto:gabriel@email.com">
              Enviar e-mail
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2024 Gabriel.dev. Todos os direitos reservados.</span>
        <div>
          <a href="https://github.com" rel="noreferrer" target="_blank">
            GitHub
          </a>
          <a href="https://linkedin.com" rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href="https://behance.net" rel="noreferrer" target="_blank">
            Behance
          </a>
        </div>
      </footer>
    </div>
  );
}
