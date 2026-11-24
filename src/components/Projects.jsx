const FEATURED = {
  emoji: '📈',
  title: 'Stock Screener (NSE India)',
  desc: 'A full-stack stock screening platform for the Indian equity market that tracks the Nifty 500 and F&O universe, powered by live market data from Zerodha Kite Connect.',
  highlights: [
    'Technical signals — Bollinger Bands, SMA crossovers, RSI and relative alpha — across hourly, 4-hour, daily and weekly timeframes via scheduled data pipelines',
    'F&O open-interest screener with buildup detection and alerts, plus chart-pattern detection',
    'Custom 4-way data-accuracy testing framework built on pytest and Playwright',
    'Deployed on Railway (backend) and Vercel (frontend)',
  ],
  tags: ['FastAPI', 'React', 'PostgreSQL', 'APScheduler', 'Kite Connect', 'pytest', 'Playwright', 'Railway', 'Vercel'],
  // TODO: replace with the actual repo / live demo URL
  link: 'https://github.com/amitadhainje',
};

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
    emoji: '🌐',
    title: 'Website Summarizer',
    desc: 'Generative AI tool that scrapes website content and produces concise summaries using large language models.',
    tags: ['Python', 'GenerativeAI', 'Web Scraping', 'LLM'],
    link: 'https://github.com/amitadhainje/GenerativeAI/blob/main/notebooks/ASSIGNMENT-1-Scrape_Website_And_Summarize.ipynb',
  },
  {
    emoji: '🤖',
    title: 'Machine Learning',
    desc: 'Hands-on ML notebooks covering supervised learning, neural networks, and NLP — from fundamentals to end-to-end projects.',
    tags: ['Python', 'Scikit-learn', 'Neural Networks', 'NLP'],
    link: 'https://github.com/amitadhainje/Machine-Learning',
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
        <div className="project-card project-featured">
          <span className="featured-badge">🚀 Featured Project</span>
          <div className="project-emoji">{FEATURED.emoji}</div>
          <h3 className="project-title">{FEATURED.title}</h3>
          <p className="project-desc">{FEATURED.desc}</p>
          <ul className="featured-highlights">
            {FEATURED.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="project-tags">
            {FEATURED.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <a href={FEATURED.link} target="_blank" rel="noopener noreferrer" className="project-link">
            View on GitHub →
          </a>
        </div>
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
