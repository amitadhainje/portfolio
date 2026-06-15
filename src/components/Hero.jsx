export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Amita Dhainje</h1>
          <h2 className="hero-title">AI Developer</h2>
          <p className="hero-desc">
            India-based AI specialist building intelligent systems — from autonomous AI agents
            and chatbots to large-scale Big Data pipelines. I turn complex data into smart solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollTo('projects')}>
              View My Work
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-ring">
            <img
              src="/Amita.jpg"
              alt="Amita Dhainje"
              className="hero-photo"
            />
          </div>
          <div className="hero-photo-glow" />
        </div>
      </div>
    </section>
  );
}
