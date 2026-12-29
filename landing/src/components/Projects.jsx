import { funProjects, projects } from '../content'

function Project({ project }) {
  const {
    name,
    href,
    kind,
    isNew,
    summary,
    image,
    links = [],
    press = [],
  } = project
  return (
    <li className="project">
      <p className="kind">
        {kind}
        {isNew && (
          <>
            <br />
            <span className="now">{isNew}</span>
          </>
        )}
      </p>
      <div className="project-body">
        <h3>
          <a href={href} target="_blank" rel="noopener">
            {name} <small>↗</small>
          </a>
        </h3>
        {image ? (
          <div className="project-media">
            <p>{summary}</p>
            <picture>
              <source
                media="(prefers-reduced-motion: reduce)"
                srcSet={image.still}
              />
              <img
                className={image.height > image.width ? 'tall' : undefined}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        ) : (
          <p>{summary}</p>
        )}
        {links.length > 0 && (
          <p className="project-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener">
                {l.label} ↗
              </a>
            ))}
          </p>
        )}
        {press.length > 0 && (
          <div className="press">
            <p className="eyebrow">
              Ms Worldwide 😎:
            </p>
            <ul>
              {press.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener">
                    <span className="outlet">{p.outlet}</span>
                    <span className="title" lang={p.lang}>
                      {p.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: '10px' }}>
              <i>
                I also found some more articles, tweets, videos, shorts, and
                reels adapting the story, many of them referring to me as a "he"
                because, even at the tail end of 2026, the automatic assumption
                is that people in tech are male, and those who bother making
                secondhand content won't bother clicking on a link to find out
                otherwise ¯\_(ツ)_/¯
              </i>
            </p>
          </div>
        )}
      </div>
    </li>
  )
}

export default function Projects() {
  return (
    <section
      className="projects wrap"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title">Things I made</h2>
      <ul className="project-list">
        {projects.map((p) => (
          <Project key={p.name} project={p} />
        ))}
      </ul>
      <h3 className="fun-title">just for fun</h3>
      <ul className="project-list">
        {funProjects.map((p) => (
          <Project key={p.name} project={p} />
        ))}
      </ul>
    </section>
  )
}
