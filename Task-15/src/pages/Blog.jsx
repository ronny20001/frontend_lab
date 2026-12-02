const posts = [
  {
    number: "01",
    category: "JAVA & DSA",
    title: "Building strong problem-solving fundamentals",
    date: "Learning notes",
    description:
      "I'm learning Data Structures and Algorithms with Java. My focus is to understand the approach, dry-run examples, and then write a simple solution. Regular practice helps me improve step by step.",
    takeaway: "Understand → Dry run → Code → Practise",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    title: "My journey into frontend development",
    date: "Frontend notes",
    description:
      "I've worked with HTML and CSS and am learning JavaScript and React. I want to understand how web pages work and gradually build interactive, responsive applications.",
    takeaway: "Learn the basics and build small projects",
  },
  {
    number: "03",
    category: "COLLEGE & PROJECTS",
    title: "Learning beyond classroom lectures",
    date: "Project notes",
    description:
      "My B.Tech journey is about improving both technical knowledge and practical skills. College assignments, coding practice and personal projects give me opportunities to learn by doing.",
    takeaway: "Stay consistent and keep building",
  },
];

function Blog() {
  return (
    <section className="inner-page">
      <div className="page-heading">
        <p className="eyebrow">NOTES FROM MY LEARNING JOURNEY</p>
        <h1>My <span>blog</span></h1>
        <p>Thoughts about Java, DSA, frontend development and student life.</p>
      </div>
      <div className="blog-list">
        {posts.map((post) => (
          <article className="surface blog-card" key={post.number}>
            <div className="blog-number">{post.number}</div>
            <div className="blog-content">
              <div className="blog-meta"><span>{post.category}</span><span>{post.date}</span></div>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <div className="takeaway"><span>KEY TAKEAWAY</span>{post.takeaway}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Blog;
