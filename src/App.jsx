import './App.css'

function App() {
  return (
    <div className="app">
      <section className="hero">
        <h1>Belal Alezzi</h1>
        <p className="tagline">ML Researcher & Full-Stack Developer</p>
        <p className="summary">
          M.S. student in Big Data &amp; Cloud Computing, with hands-on deep learning
          research experience and a strong software engineering foundation across
          the stack.
        </p>
      </section>

      <section className="about">
        <h2>About</h2>
        <p>
          I'm a Master's student in Big Data and Cloud Computing at Qingdao University
          of Science and Technology, with a Bachelor's degree in Computer Science and
          Technology from Liaoning Technical University (GPA 3.88, Academic Excellence
          Award). I bring hands-on deep learning research experience — I designed and
          trained a full generative adversarial network (GAN) pipeline for a scientific
          image-translation problem, with an original loss-function design that produced
          a first-author paper currently in preparation for submission.
        </p>
        <p>
          I'm comfortable working across the stack — from cloud deployment basics (AWS,
          Azure) to low-level model training and evaluation — with proven experience
          leading and delivering technical projects from concept to completion. I also
          work as a Data &amp; Business Intelligence Analyst, extracting and processing
          large-scale datasets with SQL and Google BigQuery, and building automated
          reporting pipelines that have cut manual workload by over 40%.
        </p>
      </section>

      <section className="research">
        <h2>Featured Research</h2>
        <div className="project-card">
          <h3>Deep Learning-Driven Solar Photosphere–Chromosphere Magnetic Field Mapping</h3>
          <p className="tech-tags">
            First author · In preparation for submission · Under Prof. Yimin Wang
          </p>
          <p>
            <strong>The problem:</strong> Photospheric and chromospheric solar images are
            never captured simultaneously (20–60 minutes apart), and most target maps are
            near-flat, making the standard correlation metric unstable. I addressed this
            by curating 1,290 paired observations with documented, criteria-based filtering
            down to a clean 250-sample evaluation set.
          </p>
          <p>
            <strong>What I built:</strong> I adapted pix2pixHD (U-Net generator with 9
            ResNet blocks, multi-scale discriminator) to single-channel scientific
            magnetogram translation, then re-engineered its loss function. Standard GAN
            losses reward visually plausible output, not physical correlation — so I added
            a direct Pearson-correlation loss, a gradient loss to protect sharp
            active-region edges, a standard-deviation-matching loss to stop the model
            collapsing to a flat average prediction, and an SSIM loss for structural
            fidelity. I also designed a three-phase training schedule that shifts loss
            emphasis over 200 epochs — stabilize, then maximize correlation, then refine
            structure — and switched model-selection from lowest pixel error to best
            test-set PCC.
          </p>
          <p>
            <strong>The result:</strong> Signal-stratified analysis showed the model
            reaches 0.933 PCC on well-structured regions, and I proved the mediocre-looking
            aggregate score was a known mathematical artifact of the metric on near-flat
            targets, not a model failure. To confirm the loss redesign was the actual cause
            of improvement, I retrained a vanilla pix2pixHD baseline for comparison: PCC
            rose from 0.6969 to 0.8327 — a 19.5% improvement — with the custom losses. The
            ablation also revealed the baseline's "better" pixel error was actually it
            cheating with washed-out, low-detail predictions.
          </p>
        </div>
      </section>

      <section className="projects">
        <h2>Projects & Experience</h2>

        <div className="project-card">
          <h3>Face Recognition System — Bachelor's Thesis</h3>
          <p className="tech-tags">Python · OpenCV · MobileNetV3 · MXNet · scikit-learn</p>
          <p>
            <strong>The problem:</strong> Build a low-cost, low-power face-recognition
            system for a smart-home use case — identify visitors at the door and announce
            their name — that runs in real time on resource-constrained mobile hardware,
            while staying accurate under real-world conditions like motion blur and poor
            lighting.
          </p>
          <p>
            <strong>What I built:</strong> An end-to-end pipeline in Python and OpenCV —
            Haar-Cascade face detection, a deep-learning feature embedding, and an SVM
            classifier trained on those embeddings — paired with an automated media player
            that announces the recognized name aloud with a confidence score. I chose
            MobileNetV3 as a lightweight backbone to fit mobile deployment constraints, and
            deliberately preprocessed training data with Gaussian blur so the model learns
            to tolerate motion blur instead of breaking on it at inference.
          </p>
          <p>
            <strong>Going further:</strong> I built a separate ResNet-based error-analysis
            tool that audits daily recognition logs to trace misidentifications back to
            root causes — bad reference photos, overexposed captures, tracking failures,
            exaggerated expressions — so accuracy could improve from real usage data rather
            than lab testing alone. The database also self-updates by auto-capturing
            unrecognized faces. I delivered formal system design documentation covering
            use-case, architecture, data-flow, component, and timing diagrams, and
            addressed data security, scalability, and CLI usability explicitly.
          </p>
        </div>

        <div className="project-card">
          <h3>Data & Business Intelligence Analyst</h3>
          <p className="tech-tags">SQL · Google BigQuery · Looker Studio · Python</p>
          <p>
            Ongoing applied experience at Qingdao University of Science and Technology,
            extracting, querying, and processing large-scale datasets with SQL and Google
            BigQuery, and designing interactive, automated performance dashboards in Looker
            Studio to support executive decision-making. I gather data requirements across
            functional domains — Sales, Operations, Finance, HR — and unify performance
            metrics into a streamlined KPI framework.
          </p>
          <p>
            I've automated data pipelines and reporting processes using Python scripts and
            Google Workspace tools, reducing manual reporting workload by over 40%, and
            conduct trend, variance, and root-cause analysis on complex datasets to ensure
            100% data accuracy and completeness.
          </p>
        </div>

        <div className="project-card">
          <h3>Data Pipeline & Intelligent Systems Project — Graduation Project</h3>
          <p className="tech-tags">Python · ETL · Relational Databases</p>
          <p>
            Designed and developed an end-to-end Python-based automated data processing
            pipeline covering extraction, cleaning, ETL, transformation, and auditing. I
            engineered the relational database architecture to support automated updates,
            data validation checks, and log-based root-cause analysis, and implemented
            automated confidence-score reporting with interactive visualizations to
            improve business intelligence transparency.
          </p>
        </div>
      </section>

      <section className="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div className="skill-group">
            <h3>Languages</h3>
            <ul>
              <li>Java</li>
              <li>Python</li>
              <li>C / C++</li>
              <li>SQL</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>ML / Deep Learning</h3>
            <ul>
              <li>PyTorch / TensorFlow</li>
              <li>GANs (pix2pix / pix2pixHD)</li>
              <li>scikit-learn</li>
              <li>Model training & evaluation</li>
              <li>Statistical analysis</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>Computer Vision</h3>
            <ul>
              <li>OpenCV</li>
              <li>Digital image processing</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>Data & Cloud</h3>
            <ul>
              <li>Google BigQuery</li>
              <li>Looker Studio</li>
              <li>AWS / Azure</li>
              <li>ETL Pipelines</li>
              <li>Git / Linux</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>Full-Stack Development</h3>
            <ul>
              <li>C# / ASP.NET Core</li>
              <li>JavaScript</li>
              <li>React / Angular</li>
              <li>Database Integration</li>
            </ul>
          </div>

          <div className="skill-group">
            <h3>Core CS</h3>
            <ul>
              <li>Data structures & algorithms</li>
              <li>Software development lifecycle</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="education">
        <h2>Education</h2>

        <div className="timeline-item">
          <div className="timeline-year">2024 – 2027</div>
          <div className="timeline-content">
            <h3>M.S., Big Data & Cloud Computing</h3>
            <p>Qingdao University of Science and Technology</p>
            <p className="timeline-detail">
              Research focus: deep learning for scientific image translation, under
              Prof. Yimin Wang
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-year">2020 – 2024</div>
          <div className="timeline-content">
            <h3>B.S., Computer Science and Technology</h3>
            <p>Liaoning Technical University</p>
            <p className="timeline-detail">
              GPA: 3.88 — Academic Excellence Award. 1st Prize, University Programming
              Competition, for algorithm design and problem-solving.
            </p>
          </div>
        </div>
      </section>

      <section className="languages">
        <h2>Languages</h2>
        <div className="languages-grid">
          <div className="language-item">
            <span className="language-name">Arabic</span>
            <span className="language-level">Native</span>
          </div>
          <div className="language-item">
            <span className="language-name">English</span>
            <span className="language-level">Fluent</span>
          </div>
          <div className="language-item">
            <span className="language-name">Chinese</span>
            <span className="language-level">HSK 6</span>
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