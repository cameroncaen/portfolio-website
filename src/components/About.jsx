import './About.css'

const skills = [
  'Python', 'C++', 'JavaScript', 'React', 'Flask',
  'SQL', 'Git', 'REST APIs', 'Node.js', 'HTML/CSS',
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__inner">

        {/* Text column */}
        <div className="about__text">
          <p className="section-label">About Me</p>
          <h2 className="section-title">
            Building things that <span>matter</span>
          </h2>
          <div className="section-divider" />

          <p className="about__body">
            I'm a software engineering student passionate about full-stack web
            development and systems programming. I love taking on projects that
            challenge me to learn something new — whether that's designing clean
            database schemas, architecting RESTful APIs, or crafting polished UIs.
          </p>
          <p className="about__body">
            When I'm not coding, you'll find me exploring new technologies,
            working through algorithm problems, or collaborating on side projects.
          </p>

          <div className="about__skills">
            <p className="about__skills-label">Technologies I work with</p>
            <ul className="about__skills-list">
              {skills.map(s => (
                <li key={s} className="tag">{s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Visual column */}
        <div className="about__visual">
          <div className="about__avatar-wrap">
            <div className="about__avatar-ring" />
            <div className="about__avatar">
              {/* Replace src with your actual photo */}
              <div className="about__avatar-placeholder">
                <span>CS</span>
              </div>
            </div>
          </div>

          <div className="about__stats">
            {[
              { value: '3+', label: 'Years Coding' },
              { value: '10+', label: 'Projects Built' },
              { value: '∞',  label: 'Things to Learn' },
            ].map(({ value, label }) => (
              <div key={label} className="about__stat card">
                <span className="about__stat-value grad-text">{value}</span>
                <span className="about__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
