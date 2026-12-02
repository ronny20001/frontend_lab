const skills = [
  { name: "Java", detail: "Core Java fundamentals and problem solving" },
  { name: "Data Structures & Algorithms", detail: "Learning DSA and practising coding questions" },
  { name: "HTML & CSS", detail: "Building the structure and design of web pages" },
  { name: "JavaScript", detail: "Learning programming fundamentals for the web" },
  { name: "SQL", detail: "Database queries, joins and DBMS concepts" },
  { name: "React", detail: "Exploring components and client-side routing" },
];

const interests = [
  "Java Development",
  "Full-stack Development",
  "Frontend Projects",
  "Problem Solving",
  "Building Practical Applications",
];

function About() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">A LITTLE INTRODUCTION</p>
        <h1>About <span>me</span></h1>
        <p>Computer Science student focused on learning, consistency and growth.</p>
      </div>
      <div className="about-grid">
        <article className="surface about-intro">
          <div className="initial-avatar">RS</div>
          <div>
            <p className="card-kicker">WHO I AM</p>
            <h2>Rajveer Singh</h2>
            <p>
              I'm pursuing B.Tech in Computer Science and Engineering at GLA
              University, Mathura. I'm strengthening my Java and DSA fundamentals,
              learning frontend technologies, and exploring full-stack development.
              I enjoy solving problems and turning what I learn into practical projects.
            </p>
          </div>
        </article>
        <article className="surface">
          <p className="card-kicker">TECHNICAL SKILLS</p>
          <h2>What I'm learning</h2>
          <div className="skill-list">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>
                <div><strong>{skill.name}</strong><span>{skill.detail}</span></div>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </article>
        <article className="surface interests-card">
          <p className="card-kicker">AREAS OF INTEREST</p>
          <h2>Where I want to grow</h2>
          <div className="tag-list">
            {interests.map((interest) => <span className="tag" key={interest}>{interest}</span>)}
          </div>
        </article>
      </div>
    </section>
  );
}
export default About;
