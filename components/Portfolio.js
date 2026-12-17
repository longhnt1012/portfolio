import Link from "next/link";
import RevealInit from "./RevealInit";

const GITHUB = "https://github.com/longhnt1012";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

// Tách các con số trong một đoạn chữ để RevealInit làm hiệu ứng "số nhảy".
// Chữ ban đầu vẫn là giá trị thật, nên khi tắt JavaScript trang vẫn đúng.
function BigText({ text }) {
  const parts = text.split(/(\d[\d,]*(?:\.\d+)?)/g);
  return parts.map((p, i) => {
    if (i % 2 === 0) return p;
    const dec = (p.split(".")[1] || "").length;
    const val = parseFloat(p.replace(/,/g, ""));
    return (
      <span className="cnt" key={i} data-to={val} data-dec={dec} data-comma={p.includes(",") ? 1 : 0}>
        {p}
      </span>
    );
  });
}

export default function Portfolio({ c }) {
  const { hero, skills, edu, work, projects, stats, footer } = c;
  return (
    <>
      <RevealInit />
      <div className="progress" aria-hidden="true">
        <i />
      </div>

      {/* 1. Giới thiệu chung */}
      <header className="hero">
        <Link className="switch" href={c.switchTo.href} hrefLang={c.switchTo.hreflang} lang={c.switchTo.hreflang}>
          {c.switchTo.label}
        </Link>
        <div className="sun" aria-hidden="true" />
        <div className="wrap">
          <div>
            <p className="role">{hero.role}</p>
            <h1 className="name">
              {hero.name.map((n, i) => (
                <span key={n}>{n}{i < hero.name.length - 1 ? " " : ""}</span>
              ))}
            </h1>
            <p className="lead">{hero.lead}</p>
            <p className="now">{hero.now}</p>
            <a className="btn" href={GITHUB} target="_blank" rel="noopener">
              <GithubIcon />
              {hero.github}
            </a>
          </div>
          <figure className="photo">
            <img src={`${BASE}/anh-dai-dien.jpg`} alt={hero.photoAlt} width="600" height="800" />
          </figure>
        </div>
      </header>

      <main>
        {/* 2. Kỹ thuật, kinh nghiệm, ngôn ngữ */}
        <section className="skills" aria-labelledby="t-skill">
          <div className="wrap">
            <h2 className="sec-title rv" id="t-skill">{skills.title}</h2>

            <h3 className="sub-title rv">{skills.techTitle}</h3>
            <div className="skill-grid">
              {skills.tech.map(([label, value]) => (
                <dl className="rv" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </dl>
              ))}
            </div>

            <div className="two">
              <div className="rv">
                <h3 className="sub-title">{skills.expTitle}</h3>
                <ul className="bullets">
                  {skills.exp.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="strength rv">
                <h3>{skills.strengthTitle}</h3>
                <ul>
                  {skills.strengths.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="sub-title rv">{skills.langTitle}</h3>
            <div className="lang-list">
              {skills.langs.map(([name, text]) => (
                <div className="lang-item rv" key={name}>
                  <h4>{name}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Học vấn */}
        <section className="edu" aria-labelledby="t-edu">
          <div className="wrap">
            <h2 className="sec-title rv" id="t-edu">{edu.title}</h2>
            <ul className="tl">
              {edu.items.map((it) => (
                <li className="rv" key={it.when}>
                  <span className="when">{it.when}</span>
                  <h3>{it.title}</h3>
                  <p className="org">{it.org}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Lịch sử làm việc */}
        <section className="work" aria-labelledby="t-work">
          <div className="wrap">
            <h2 className="sec-title rv" id="t-work">{work.title}</h2>
            <ul className="tl">
              {work.items.map((it) => (
                <li className="rv" key={it.when}>
                  <span className="when">{it.when}</span>
                  <h3>{it.title}</h3>
                  <p className="org">{it.org}</p>
                  <ul className="bullets">
                    {it.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Dự án */}
        <section className="projects" aria-labelledby="t-proj">
          <div className="wrap">
            <h2 className="sec-title rv" id="t-proj">{projects.title}</h2>
            <div className="proj-list">
              {projects.items.map((p) => (
                <article className="card rv" key={p.num}>
                  <span className="num" aria-hidden="true">{p.num}</span>
                  <div className="head">
                    <h3>{p.title}</h3>
                    <p className="sub">{p.sub}</p>
                    {p.meta ? <p className="meta">{p.meta}</p> : null}
                    <dl className="team">
                      <div>
                        <dt>{projects.teamLabel}</dt>
                        <dd>{p.team}</dd>
                      </div>
                      <div>
                        <dt>{projects.roleLabel}</dt>
                        <dd>{p.role}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="body">
                    <ul>
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <p className="tech">
                      <b>{projects.techLabel}</b>
                      {p.tech}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Hiệu năng (cuối trang) */}
        <section className="stats" aria-labelledby="t-stats">
          <div className="wrap">
            <h2 className="sec-title rv" id="t-stats">{stats.title}</h2>
            <ul className="stat-list">
              {stats.items.map((s) => (
                <li className="stat rv" key={s.big.join("")}>
                  <div className="big">
                    {s.big.map((part, i) => (
                      <span key={i}>
                        <BigText text={part} />{" "}
                      </span>
                    ))}
                  </div>
                  <p>{s.text}</p>
                  {s.bars ? (
                    <div className="bars" aria-hidden="true">
                      <div className="bar">
                        <span>{s.bars.before}</span>
                        <i style={{ "--w": "100%" }} />
                      </div>
                      <div className="bar after">
                        <span>{s.bars.after}</span>
                        <i style={{ "--w": "1.2%" }} />
                      </div>
                      <small>{s.bars.note}</small>
                    </div>
                  ) : null}
                  {s.dots ? (
                    <div className="dots" aria-hidden="true">
                      {Array.from({ length: 18 }, (_, i) => (
                        <span key={i} style={{ "--i": i }} />
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <a href={GITHUB} target="_blank" rel="noopener">GitHub: {GITHUB}</a>
          <small>{footer.copy}</small>
        </div>
      </footer>
    </>
  );
}
