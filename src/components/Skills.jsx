const SKILLS = [
  { icon: '🐍', name: 'Python', desc: 'Primary language for AI & ML development' },
  { icon: '🔗', name: 'LangChain', desc: 'LLM orchestration & agent frameworks' },
  { icon: '🤖', name: 'AI Agents', desc: 'Autonomous multi-step task automation' },
  { icon: '🧠', name: 'TensorFlow', desc: 'Deep learning & neural networks' },
  { icon: '📊', name: 'Machine Learning', desc: 'Predictive modeling & algorithms' },
  { icon: '🐘', name: 'Apache Hadoop', desc: 'Distributed big data processing' },
  { icon: '⚡', name: 'Databricks', desc: 'Unified data & AI platform' },
  { icon: '☁️', name: 'Cloudera', desc: 'Enterprise data cloud platform' },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-header" style={{ textAlign: 'center' }}>
        <div className="section-line" style={{ margin: '0 auto 14px' }} />
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-sub">Tools I use to build intelligent systems</p>
      </div>
      <div className="skills-grid">
        {SKILLS.map(({ icon, name, desc }) => (
          <div key={name} className="skill-card">
            <div className="skill-icon">{icon}</div>
            <div className="skill-name">{name}</div>
            <div className="skill-desc">{desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
