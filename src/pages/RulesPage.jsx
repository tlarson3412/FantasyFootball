import RuleSection from '../components/RuleSection';
import SectionCard from '../components/SectionCard';
import { rulesSections } from '../data/rules';

function RulesPage() {
  return (
    <div className="page-stack">
      <SectionCard
        eyebrow="League Rules"
        title="Clear rules, organized for quick scanning"
        description="Every section is driven by local data so annual tweaks stay simple."
      />
      <div className="rules-grid">
        {rulesSections.map((section) => (
          <RuleSection key={section.id} {...section} />
        ))}
      </div>
    </div>
  );
}

export default RulesPage;
