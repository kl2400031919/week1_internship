function Portfolio() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Hi, I am Deepika</h1>
        <p>Engineering student interested in web development and full-stack projects.</p>
      </section>

      <section className="card">
        <h2>About Me</h2>
        <p>
          I am a passionate student learning HTML, CSS, React, and full-stack development.
          I enjoy building clean and useful web applications.
        </p>
      </section>

      <section className="card">
        <h2>Education</h2>
        <p>B.Tech Engineering Student</p>
        <p>CGPA: 9.1</p>
      </section>

      <section className="card">
        <h2>Projects</h2>
        <ul>
          <li>Gender Responsive Website</li>
          <li>React Blog UI</li>
          <li>Travel Website Project</li>
        </ul>
      </section>

      <section className="card">
        <h2>Contact</h2>
        <p>Email: deepikaathivaram2006@gmail.com</p>
        <p>Location: India</p>
      </section>
    </div>
  );
}

export default Portfolio;