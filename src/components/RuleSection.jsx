import SectionCard from './SectionCard';

function RuleSection({ title, summary, items }) {
  return (
    <SectionCard title={title} description={summary} className="rule-section">
      <ul className="rule-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </SectionCard>
  );
}

export default RuleSection;
