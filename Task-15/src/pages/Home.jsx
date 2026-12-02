import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home-page">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> B.TECH COMPUTER SCIENCE STUDENT</p>
        <h1>Hi, I'm <span>Rajveer</span>.<br />I learn by building.</h1>
        <p className="hero-description">
          I'm a B.Tech CSE student at GLA University, Mathura. I'm building my
          foundations in Java and Data Structures & Algorithms while learning
          frontend development. My goal is to become a strong software developer
          by practising consistently and creating useful projects.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="primary-button">More about me <span>↗</span></Link>
          <Link to="/blog" className="secondary-button">My learning notes</Link>
        </div>
        <div className="quick-facts">
          <div><strong>Java</strong><span>Programming</span></div>
          <div><strong>DSA</strong><span>Problem solving</span></div>
          <div><strong>Web</strong><span>HTML · CSS · JS</span></div>
        </div>
      </div>
      <aside className="hero-panel">
        <div className="panel-top"><span>01 / MY CURRENT MINDSET</span><span className="panel-icon">⌘</span></div>
        <div className="code-window">
          <div className="window-dots"><i /><i /><i /></div>
          <pre><code><span className="code-purple">class</span> Developer {"{"}
{"\n"}  <span className="code-blue">String</span> name = <span className="code-green">"Rajveer"</span>;
{"\n"}  <span className="code-blue">String</span> focus = <span className="code-green">"Java + DSA"</span>;
{"\n"}
{"\n"}  <span className="code-purple">void</span> improve() {"{"}
{"\n"}    learn();
{"\n"}    practise();
{"\n"}    buildProjects();
{"\n"}  {"}"}
{"\n"}{"}"}</code></pre>
        </div>
        <p className="panel-note">Small progress. Every single day.</p>
      </aside>
    </section>
  );
}
export default Home;
