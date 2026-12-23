import Image from "next/image";
import { portfolio } from "./data/portfolio";
import HojeNoRUWarmup from "./components/HojeNoRUWarmup";

const ArrowUpRight = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  const {
    profile,
    focus,
    projects,
    github,
    experience,
    strengths,
    technologies,
    education,
    learning,
    languages,
    contact,
  } = portfolio;

  return (
    <main>
      <HojeNoRUWarmup />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir para o início">
          <span className="brand-mark">MV</span>
          <span className="brand-name">Marllon Vinícius</span>
        </a>

        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#atuacao">Atuação</a>
          <a href="#projetos">Projetos</a>
          <a href="#github">GitHub</a>
          <a href="#experiencia">Experiência</a>
          <a href="#sobre">Sobre</a>
        </nav>

        <a className="header-cta" href="#contato">
          Vamos conversar <ArrowUpRight />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> {profile.availability}
          </p>
          <h1>
            Construo produtos digitais que <em>resolvem problemas.</em>
          </h1>
          <p className="hero-text">{profile.introduction}</p>

          <div className="hero-actions">
            <a className="primary-button" href="#projetos">
              Ver projetos <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#experiencia">
              Conhecer trajetória <ArrowUpRight />
            </a>
            <a
              className="text-link"
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
            >
              Baixar currículo <ArrowUpRight />
            </a>
          </div>

          <ul className="quick-facts" aria-label="Informações rápidas">
            {profile.quickFacts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual" aria-label="Resumo profissional">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <article className="profile-card">
            <div className="profile-photo-frame">
              <Image
                className="profile-photo"
                src={profile.photo}
                alt="Marllon Vinícius"
                width={786}
                height={785}
                priority
              />
              <span className="card-index">PORTFÓLIO PROFISSIONAL</span>
            </div>
            <div className="profile-card-copy">
              <span>Engenharia de Software</span>
              <h2>Software, dados e experiência do usuário.</h2>
            </div>
            <div className="profile-card-footer">
              <span>UFC • Campus Russas</span>
              <span>RN ↔ CE</span>
            </div>
          </article>

          <div className="floating-note note-tcc">
            <span className="note-icon">01</span>
            <span>
              <small>Pesquisa em destaque</small>
              <strong>TCC • Parkinson + Gamificação · Nota 10</strong>
            </span>
          </div>

          <div className="floating-note note-stack">
            <span className="note-pulse" />
            <span>
              <small>Stack principal</small>
              <strong>Next.js • React • TypeScript</strong>
            </span>
          </div>
        </div>
      </section>

      <section className="focus-section" id="atuacao" aria-labelledby="focus-title">
        <div className="section-heading focus-heading">
          <div>
            <p className="section-kicker">Áreas de atuação</p>
            <h2 id="focus-title">Tecnologia a serviço de problemas reais.</h2>
          </div>
          <p>Minha base em desenvolvimento web se conecta a dados, automação e visão de produto. Busco contribuir em equipes que valorizam a evolução técnica e o impacto para o usuário.</p>
        </div>
        <div className="focus-grid">
          {focus.map((area) => (
            <article className="focus-card" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <ul className="light-tag-list" aria-label={`Competências relacionadas a ${area.title}`}>
                {area.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projetos">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Trabalhos selecionados</p>
            <h2>Projetos que conectam problema, produto e implementação.</h2>
          </div>
          <p>
            Uma seleção de pesquisa acadêmica e desenvolvimento aplicado, com
            decisões, tecnologias e resultados em contexto.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-card project-${index + 1}`} key={project.title}>
              <div className="project-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{project.type}</span>
                <span className="project-status">{project.status}</span>
              </div>
              <div className="project-content">
                <div>
                  <p className="project-overline">{project.overline}</p>
                  <h3>{project.title}</h3>
                </div>
                <div className="project-details">
                  <p>{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  {project.demoUrl && (
                    <a className="project-demo-link" href={project.demoUrl} target="_blank" rel="noreferrer">
                      Visitar site publicado <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
              {"gallery" in project && project.gallery && (
                <section className="project-module-gallery" aria-label="Galeria de módulos do MENNU">
                  <div className="module-gallery-heading">
                    <h4>Explore as telas do MENNU</h4>
                    <p>Abra um módulo para ver as imagens. Protótipos da equipe e capturas do sistema local estão identificados.</p>
                  </div>
                  <div className="module-gallery-list">
                    {project.gallery.map((module) => (
                      <details className="module-gallery-item" name="mennu-modules" key={module.title}>
                        <summary>
                          <span className="module-gallery-title">
                            <strong>{module.title}</strong>
                            <span>{module.description}</span>
                          </span>
                          <span className="module-gallery-count">{module.shots.length} {module.shots.length === 1 ? "imagem" : "imagens"}</span>
                          <span className="module-gallery-chevron" aria-hidden="true"></span>
                        </summary>
                        <div className="project-gallery module-gallery-images">
                          {module.shots.map((shot) => (
                            <figure key={shot.src}>
                              <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`Ampliar: ${shot.alt}`}>
                                <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 980px) 90vw, 1050px" loading="lazy" />
                              </a>
                              <figcaption>
                                <span className="module-shot-source">{shot.source}</span>
                                {shot.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              )}
              <ul className="tag-list" aria-label={`Tecnologias de ${project.title}`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="github-showcase" id="github">
          <div className="github-showcase-heading">
            <div>
              <p className="section-kicker">Demonstrações e código • GitHub</p>
              <h2>Projetos que você pode abrir, testar e explorar.</h2>
            </div>
            <a
              className="github-profile-link"
              href={github.profileUrl}
              target="_blank"
              rel="noreferrer"
            >
              @{github.username} <ArrowUpRight />
            </a>
          </div>

          <div className="github-grid">
            {github.projects.map((project) => (
              <article className={`github-card${project.repository === "kellyanneestetica.com.br" ? " github-card-featured" : ""}`} key={project.repository}>
                <div className="github-card-top">
                  <span className="repo-icon" aria-hidden="true">&lt;/&gt;</span>
                  <span>{project.repository}</span>
                </div>
                <div>
                  <p className="github-card-kicker">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p className="github-description">{project.description}</p>
                </div>
                <ul className="github-tags" aria-label={`Tecnologias de ${project.title}`}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="repo-links">
                  {project.repositoryUrl && (
                    <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                      Ver código <ArrowUpRight />
                    </a>
                  )}
                  {project.demoUrl ? (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      {project.repository === "kellyanneestetica.com.br" ? "Explorar site e agendamento" : project.repository === "hoje-no-ru.vercel.app" ? "Abrir cardápio" : "Abrir projeto"} <ArrowUpRight />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journey-section" id="experiencia">
        <div className="section-heading journey-heading">
          <div>
            <p className="section-kicker">Experiência & formação</p>
            <h2>Uma trajetória construída entre prática, pesquisa e colaboração.</h2>
          </div>
          <p>
            Experiências que fortaleceram minha base técnica e a capacidade de
            trabalhar com pessoas, requisitos e entregas reais.
          </p>
        </div>

        <div className="journey-grid">
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={`${item.organization}-${item.period}`}>
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-content">
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.organization}</p>
                  <p className="timeline-description">{item.description}</p>
                  <ul className="light-tag-list" aria-label={`Competências em ${item.organization}`}>
                    {item.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <aside className="about-card" id="sobre">
          <div className="about-number">MV / SOFTWARE</div>
            <div>
              <p className="about-kicker">Sobre mim</p>
              <h3>Curiosidade para aprender. Disciplina para entregar.</h3>
              <p>
                Minha formação em Engenharia de Software na Universidade Federal
                do Ceará combina prática de desenvolvimento, pesquisa e colaboração.
                Gosto de compreender o problema antes de abrir o editor, organizar processos
                e construir soluções que façam sentido para quem vai usá-las.
              </p>
            </div>

            <div className="strengths-block">
              <span>O que levo para um time</span>
              <ul>
                {strengths.map((strength) => (
                  <li key={strength}>{strength}</li>
                ))}
              </ul>
            </div>

            <div className="strengths-block technology-block">
              <span>Tecnologias e ferramentas</span>
              <ul>
                {technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>

            <div className="strengths-block technology-block">
              <span>Áreas de aprofundamento</span>
              <ul>
                {learning.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </div>

            <div className="education-list">
              {education.map((item, index) => (
                <div className="education-card" key={item.course}>
                  <span className="education-icon">{index === 0 ? "UFC" : "IF"}</span>
                  <span>
                    <small>{item.institution}</small>
                    <strong>{item.course}</strong>
                    <small>{item.period}</small>
                  </span>
                </div>
              ))}
            </div>

            <p className="languages-line">{languages.join(" • ")}</p>
          </aside>
        </div>

        <div className="closing-cta" id="contato">
          <div>
            <p className="section-kicker">Próximo passo</p>
            <h2>Vamos construir algo relevante juntos?</h2>
          </div>
          <div className="contact-side">
            <p>
              Busco oportunidades júnior e trainee em desenvolvimento de software,
              dados e automação. Estou aberto ao trabalho remoto e a oportunidades
              presenciais ou híbridas mediante alinhamento de localização.
            </p>
            <div className="contact-actions">
              <a className="contact-button" href={`mailto:${contact.email}`}>
                Enviar e-mail <ArrowUpRight />
              </a>
              <a
                className="contact-button whatsapp-button"
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp <ArrowUpRight />
              </a>
              <a
                className="contact-button secondary-contact-button"
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight />
              </a>
              <a
                className="contact-button secondary-contact-button"
                href={contact.resume}
                target="_blank"
                rel="noreferrer"
              >
                Currículo <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <a className="brand" href="#inicio" aria-label="Voltar ao início">
            <span className="brand-mark footer-mark">MV</span>
            <span className="brand-name">Marllon Vinícius</span>
          </a>
          <p>Engenharia de Software • Desenvolvimento • Dados • Produto</p>
          <div className="footer-links">
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={github.profileUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="back-to-top" href="#inicio">
              Voltar ao topo <span aria-hidden="true">↑</span>
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
