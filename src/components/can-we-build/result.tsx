import type { Analysis } from "./analysis.ts";

export function AnalysisResult({ analysis }: { analysis: Analysis }) {
  return (
    <div className="analysis">
      <h2 id="analysis-heading" tabIndex={-1}>
        Your buildability analysis
      </h2>
      <p>{analysis.summary}</p>
      <h3>Who sets the rules for your property</h3>
      <p>{analysis.authority}</p>
      <p>{analysis.authorityNote}</p>
      <h3>What usually decides what can be built</h3>
      <ul className="brass-list">
        {analysis.usual.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Factors to check for your property</h3>
      <div className="factor-grid">
        {analysis.factors.map((item) => (
          <article key={item.title}>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <h3>Things that commonly affect budget and timeline for this kind of project</h3>
      <ul className="brass-list">
        {analysis.budgetNotes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {analysis.echo ? <p>{analysis.echo}</p> : null}
      <h3>What JC confirms for you</h3>
      <ul className="brass-list">
        {analysis.confirms.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="disclaimer">{analysis.disclaimer}</p>
    </div>
  );
}
