import './App.css'

function App() {
  return (
    <div className="app">
      <section className="hero">
        <h1>Belal Alezzi</h1>
        <p className="tagline">ML Engineer & Full-Stack Developer</p>
        <p className="summary">
          I build machine learning systems and full-stack web applications —
          from deep learning research to production-ready software.
        </p>
      </section>

      <section className="about">
        <h2>About</h2>
        <p>
          I'm an M.S. student in Big Data & Cloud Computing at Qingdao University
          of Science and Technology, with a background in deep learning research
          and full-stack software engineering. My research work includes building
          a GAN-based pipeline for solar image translation, and I have hands-on
          experience across the stack — from C# and ASP.NET Core on the backend
          to React and Angular on the frontend.
        </p>
        <p>
          I'm passionate about combining machine learning with practical software
          engineering to build things that actually work in the real world.
        </p>
      </section>

      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>GAN-Based Solar Image Translation</h3>
          <p>
            Designed and built a Generative Adversarial Network pipeline to
            translate between different types of solar imagery, supporting
            research into solar activity analysis. Covered the full pipeline —
            data preprocessing, model architecture, training, and evaluation.
          </p>
          <p className="tech-tags">Python · Deep Learning · GANs · PyTorch/TensorFlow</p>
        </div>

        <div className="project-card">
          <h3>Full-Stack Web Application</h3>
          <p>
            Built a full-stack web application using ASP.NET Core on the backend
            with a React/Angular frontend, including database integration,
            version control workflows, and debugging across the entire stack.
          </p>
          <p className="tech-tags">C# · ASP.NET Core · React · SQL</p>
        </div>
      </section>

      <section className="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="skill-group">
            <h3>ML / Deep Learning</h3>
            <ul>
              <li>Python</li>
              <li>Deep Learning</li>
              <li>GANs</li>
              <li>Data Preprocessing & Model Training</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>Full-Stack Development</h3>
            <ul>
              <li>C# / ASP.NET Core</li>
              <li>JavaScript</li>
              <li>React / Angular</li>
              <li>SQL & Database Integration</li>
              <li>Java, C/C++</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="contact">
        <h2>Get In Touch</h2>
        <p>Interested in working together? Feel free to reach out.</p>
        <div className="contact-links">
          <a href="mailto:belal202403@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/belal-alezzi-663a42427/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.freelancer.com/u/BelalAlezzi" target="_blank" rel="noopener noreferrer">Freelancer</a>
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="tel:+19707728661">Phone</a>
          <a href="https://wa.me/8613841844612" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <p className="wechat-id">WeChat: 13841844612</p>
      </section>
    </div>
  )
}

export default App