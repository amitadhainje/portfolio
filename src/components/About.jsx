export default function About() {
  return (
    <section id="about" className="section">
      <div className="about-grid">
        <div className="about-bio">
          <div className="section-header">
            <div className="section-line" />
            <h2 className="section-title">About Me</h2>
            <p className="section-sub">A little about who I am</p>
          </div>
          <p>
            I'm an AI Developer based in India, passionate about building intelligent systems
            that solve real-world problems. My work spans the full spectrum of AI — from designing
            autonomous agent pipelines with LangChain to training deep learning models with TensorFlow.
          </p>
          <p>
            I also bring strong Big Data expertise, working with Cloudera Hadoop and Databricks to
            process and analyze large-scale datasets. I love combining AI/ML capabilities with robust
            data infrastructure to deliver end-to-end intelligent solutions.
          </p>
          <p>
            When I'm not building AI systems, I'm exploring the latest in LLMs, experimenting with
            new agent architectures, and contributing to projects that make data smarter and more useful.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <div className="stat-number">5+</div>
            <div className="stat-label">AI Projects Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">8+</div>
            <div className="stat-label">Technologies Mastered</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">∞</div>
            <div className="stat-label">Curiosity for AI</div>
          </div>
        </div>
      </div>
    </section>
  );
}
