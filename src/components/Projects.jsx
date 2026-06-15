const PROJECTS = [
  {
    emoji: '🤖',
    title: 'AI Agent Framework',
    desc: 'Autonomous multi-agent system built with LangChain for automated task orchestration, web research, and intelligent decision-making workflows.',
    tags: ['Python', 'LangChain', 'OpenAI', 'FastAPI'],
    // Update this with your actual GitHub link
    link: 'https://github.com/amitadhainje',
  },
  {
    emoji: '💬',
    title: 'Intelligent Chatbot',
    desc: 'Context-aware conversational AI with Retrieval-Augmented Generation (RAG), powered by custom knowledge bases and large language models.',
    tags: ['Python', 'NLP', 'RAG', 'Vector DB'],
    link: 'https://github.com/amitadhainje',
  },
  {
    emoji: '📈',
    title: 'Stock Market Analyzer',
    desc: 'ML-powered stock price prediction and market analysis tool using historical data, technical indicators, and sentiment analysis.',
    tags: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
    link: 'https://github.com/amitadhainje',
  },
  {
    emoji: '🏗️',
    title: 'Big Data Pipeline',
    desc: 'End-to-end scalable data pipeline built on Hadoop and Databricks for processing large-scale datasets with real-time analytics.',
    tags: ['Hadoop', 'Databricks', 'Spark', 'Cloudera'],
    link: 'https://github.com/amitadhainje',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <div className="section-line" />
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">Things I've built with AI & data</p>
      </div>
      <div className="projects-grid">
        {PROJECTS.map(({ emoji, title, desc, tags, link }) => (
          <div key={title} className="project-card">
            <div className="project-emoji">{emoji}</div>
            <h3 className="project-title">{title}</h3>
            <p className="project-desc">{desc}</p>
            <div className="project-tags">
              {tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
