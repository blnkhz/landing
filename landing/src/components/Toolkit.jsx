import { hobbies, hobbiesNote, toolkit } from '../content'

export default function Toolkit() {
  return (
    <section className="kit wrap" id="kit">
      <div>
        <h2>Toolkit</h2>
        <div className="kit-groups">
          {toolkit.map(([group, items]) => (
            <div className="kit-group" key={group}>
              <p className="eyebrow">{group}</p>
              <ul className="hobbies">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>
          <i>
            honestly, who knows whether any of this matters anymore. we're just
            prompting everything these days, adding "make no mistakes" at the
            end, and the lucky few who haven't been laid off yet get to rewrite
            it in rust 2 months later.
          </i>
        </p>
      </div>
      <div>
        <h2>Off hours</h2>
        <ul className="hobbies">
          {hobbies.map(({ label, href }) => (
            <li key={label}>
              {href ? (
                <a href={href} target="_blank" rel="noopener">
                  {label}
                </a>
              ) : (
                label
              )}
            </li>
          ))}
        </ul>
        <p className="note">{hobbiesNote}</p>
      </div>
    </section>
  )
}
