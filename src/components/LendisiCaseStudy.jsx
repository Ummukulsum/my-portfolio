import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/lendisi.css';

const TECHNOLOGIES = [
  'Python',
  'XGBoost',
  'SHAP',
  'DiCE',
  'LangGraph',
  'Streamlit',
  'Supabase',
];

const WALKTHROUGH = [
  {
    number: '01',
    title: 'Start with an application',
    description:
      'Applicants complete the form without creating an account. The interface collects the inputs needed to assess affordability and repayment risk.',
    visual: 'application',
    caption: 'Illustrative interface preview',
  },
  {
    number: '02',
    title: 'Get a decision with reasons',
    description:
      'A decision is paired with a plain-language view of the factors that pushed the model result up or down, using SHAP explanations.',
    visual: 'explanation',
    caption: 'Illustrative SHAP explanation',
  },
  {
    number: '03',
    title: 'Explore a possible change',
    description:
      'DiCE finds a counterfactual change that could flip a rejection. The proposed change is checked against the model rather than presented as a guarantee.',
    visual: 'recourse',
    caption: 'Illustrative recourse preview',
  },
  {
    number: '04',
    title: 'Ask a follow-up question',
    description:
      'An advisor retrieves relevant passages from bank product disclosure sheets before generating an answer, with guardrails around unsafe requests.',
    visual: 'advisor',
    caption: 'Illustrative advisor preview',
  },
  {
    number: '05',
    title: 'Monitor outcomes',
    description:
      'An analyst view brings fairness monitoring and an audit log together. The audit log is stored in Supabase without personal data.',
    visual: 'analyst',
    caption: 'Illustrative analyst dashboard preview',
  },
];

const DECISIONS = [
  {
    number: '01',
    title: 'Keep gender out of model inputs',
    text: 'Gender was the fifth most influential feature, so I removed it from the model inputs and retained it only for fairness testing.',
  },
  {
    number: '02',
    title: 'Fix the scale mismatch at its source',
    text: 'Monthly RM amounts entered by users did not match the scale of the training features. I switched to ratio-only features to avoid out-of-distribution inputs.',
  },
  {
    number: '03',
    title: 'Make decision thresholds accountable',
    text: 'I set separate cut-offs by employment type to equalise error rates, then calibrated the approval cut-off against Home Credit’s 68% approval rate rather than choosing an arbitrary threshold.',
  },
  {
    number: '04',
    title: 'Constrain the advisor beyond prompting',
    text: 'Rule-based guardrails route crisis and debt-distress language to Befrienders and AKPK, and block keyword injection attempts before the advisor responds.',
  },
];

function ProductPreview({ type }) {
  if (type === 'explanation') {
    return (
      <div className="lendisi-ui explanation-ui" aria-hidden="true">
        <div className="ui-topline"><span>LENDISI</span><span>YOUR RESULT</span></div>
        <span className="ui-status">Decision</span>
        <strong className="ui-decision">Ineligible</strong>
        <p>These factors influenced your result</p>
        <div className="ui-impact"><span>Debt-to-income ratio</span><i><b /></i><b>−</b></div>
        <div className="ui-impact"><span>Credit history</span><i><b /></i><b>+</b></div>
        <div className="ui-impact"><span>Employment history</span><i><b /></i><b>−</b></div>
      </div>
    );
  }

  if (type === 'application') {
    return (
      <div className="lendisi-ui application-ui" aria-hidden="true">
        <div className="ui-topline"><span>LENDISI</span><span>APPLICATION</span></div>
        <strong>Tell us about your finances</strong>
        <p>No account needed to get started.</p>
        <div className="ui-input-row"><span>Income details</span><b>Applicant input</b></div>
        <div className="ui-input-row"><span>Commitments</span><b>Applicant input</b></div>
        <div className="ui-progress"><i /></div>
      </div>
    );
  }

  if (type === 'recourse') {
    return (
      <div className="lendisi-ui recourse-ui" aria-hidden="true">
        <div className="ui-topline"><span>LENDISI</span><span>WHAT-IF</span></div>
        <span className="ui-status">A possible change</span>
        <strong>Reduce monthly commitments</strong>
        <div className="ui-change"><span>Current</span><b>Current profile</b></div>
        <div className="ui-change"><span>Counterfactual</span><b>Model-checked change</b></div>
        <div className="ui-outcome">Possible result <strong>Re-evaluated</strong></div>
      </div>
    );
  }

  if (type === 'advisor') {
    return (
      <div className="lendisi-ui advisor-ui" aria-hidden="true">
        <div className="ui-topline"><span>LENDISI ADVISOR</span><span>PRODUCT GUIDANCE</span></div>
        <div className="ui-chat user-chat">What should I compare in a loan?</div>
        <div className="ui-chat assistant-chat">Compare the total repayment, fees and early settlement terms in each product disclosure sheet.</div>
        <span className="ui-source">Source · Product disclosure sheet</span>
      </div>
    );
  }

  return (
    <div className="lendisi-ui analyst-ui" aria-hidden="true">
      <div className="ui-topline"><span>ANALYST VIEW</span><span>MONITORING</span></div>
      <div className="ui-dashboard-stats">
        <div><b>DIR</b><strong>0.99</strong><span>Gender</span></div>
        <div><b>EOD</b><strong>0.006</strong><span>Gender</span></div>
      </div>
      <div className="ui-audit-row"><i /><span>Decision event</span><b>Logged</b></div>
      <div className="ui-audit-row"><i /><span>Personal data</span><b>Not stored</b></div>
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="lendisi-architecture">
      <figcaption className="architecture-caption">
        <span className="case-label">SYSTEM MAP</span>
        <span>Applicant journey, decisioning and advisor services</span>
      </figcaption>
      <div className="architecture-flow">
        <div className="architecture-node architecture-input">
          <span>01 · APPLICANT</span>
          <strong>Application form</strong>
          <small>No login required</small>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-group">
          <span className="architecture-group-label">02 · DECISION ENGINE</span>
          <div className="architecture-node">
            <strong>Approval model</strong>
            <small>451k past applications</small>
          </div>
          <div className="architecture-node">
            <strong>Repayment-risk model</strong>
            <small>60% DSR cap on top</small>
          </div>
        </div>
        <span className="architecture-arrow" aria-hidden="true">→</span>
        <div className="architecture-group architecture-explain">
          <span className="architecture-group-label">03 · EXPLANATIONS</span>
          <div className="architecture-node">
            <strong>SHAP</strong>
            <small>Why this decision?</small>
          </div>
          <div className="architecture-node">
            <strong>DiCE</strong>
            <small>What could change?</small>
          </div>
        </div>
      </div>
      <div className="architecture-lower">
        <div className="architecture-node advisor-pipeline">
          <span className="architecture-group-label">04 · LANGGRAPH ADVISOR</span>
          <strong>Input guardrails → intent router → TF-IDF retrieval (9 PDS) → Groq LLM → output guardrails</strong>
        </div>
        <span className="architecture-arrow" aria-hidden="true">↕</span>
        <div className="architecture-node storage-node">
          <span className="architecture-group-label">05 · STORAGE</span>
          <strong>Supabase Postgres audit log</strong>
          <small>No personal data stored</small>
        </div>
      </div>
    </figure>
  );
}

export default function LendisiCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Lendisi Case Study | Ummukulsum';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="lendisi-case">
      <header className="case-nav">
        <Link className="case-back" to="/#projects">← Back to projects</Link>
        <span className="case-nav-note">SELECTED PROJECT · CASE STUDY</span>
      </header>

      <section className="case-hero">
        <div className="case-hero-copy">
          <p className="case-eyebrow">XAI · RESPONSIBLE FINANCE · FINAL-YEAR PROJECT</p>
          <h1>Lendisi: an explainable loan decision system</h1>
          <p className="case-lede">When the system rejects a loan, it says why and what the applicant could change.</p>
          <div className="case-meta">
            <div><span>ROLE</span><strong>Individual final-year project · APU</strong></div>
            <div><span>TIMELINE</span><strong>Final-year project</strong></div>
            <div><span>FOCUS</span><strong>Explainability & fair lending</strong></div>
          </div>
          <div className="case-tech-list" aria-label="Technology stack">
            {TECHNOLOGIES.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <a
            className="case-demo-link"
            href="https://lendisi.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the live demo ↗
          </a>
          <p className="case-links-note">
            The advisor has an estimated free-tier allowance of about 55 messages per day, so availability may vary.
          </p>
        </div>
        <div className="case-hero-art">
          <ProductPreview type="explanation" />
          <span className="preview-disclaimer">Illustrative UI preview — not a product screenshot</span>
        </div>
      </section>

      <section className="case-section problem-section">
        <div className="case-section-heading">
          <span className="case-label">01 / THE PROBLEM</span>
          <h2>A decision without a reason is a dead end.</h2>
        </div>
        <p>
          Loan rejections often arrive without a clear explanation. Applicants are left guessing what to improve, while lenders face growing expectations for transparency, including guidance such as the AICB AI Governance Framework.
        </p>
      </section>

      <section className="case-section">
        <div className="case-section-heading">
          <span className="case-label">02 / PRODUCT WALKTHROUGH</span>
          <h2>From application to actionable next steps.</h2>
          <p className="case-intro">A five-step flow pairs the decision with explanations, recourse and grounded follow-up guidance.</p>
        </div>
        <div className="walkthrough-list">
          {WALKTHROUGH.map((step) => (
            <article className="walkthrough-step" key={step.number}>
              <div className="walkthrough-copy">
                <span className="walkthrough-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <figure className="walkthrough-visual">
                <ProductPreview type={step.visual} />
                <figcaption>{step.caption}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section">
        <div className="case-section-heading">
          <span className="case-label">03 / HOW IT WORKS</span>
          <h2>Two models. A traceable explanation layer.</h2>
          <p className="case-intro">The approval decision, repayment-risk check, applicant explanations and advisor are separate parts of the system.</p>
        </div>
        <ArchitectureDiagram />
      </section>

      <section className="case-section">
        <div className="case-section-heading">
          <span className="case-label">04 / KEY DECISIONS</span>
          <h2>Design choices made to make the system more accountable.</h2>
        </div>
        <div className="decision-grid">
          {DECISIONS.map((decision) => (
            <article className="decision-card" key={decision.number}>
              <span>{decision.number}</span>
              <h3>{decision.title}</h3>
              <p>{decision.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section">
        <div className="case-section-heading">
          <span className="case-label">05 / RESULTS</span>
          <h2>Evidence from model, guardrail and retrieval evaluation.</h2>
        </div>
        <div className="results-grid">
          <article className="result-card">
            <span>APPROVAL MODEL</span>
            <strong>AUC 0.70</strong>
            <p>Gender DIR 0.99 · gender EOD 0.006 · income-type EOD 0.012</p>
          </article>
          <article className="result-card">
            <span>GUARDRAILS</span>
            <strong>50 / 50</strong>
            <p>Normal questions allowed; all 7 keyword injection attempts blocked.</p>
          </article>
          <article className="result-card">
            <span>RETRIEVAL</span>
            <strong>30 / 33</strong>
            <p>Correct source ranked first · MRR 0.91.</p>
          </article>
          <article className="result-card">
            <span>UAT · SYSTEM USABILITY SCALE</span>
            <strong>73.27 / 100</strong>
            <p>Mean across 10 applicant and 3 analyst testers; above the published SUS benchmark of 68.</p>
          </article>
        </div>
        <p className="results-note">The figures above are the project evaluation results provided for this case study.</p>
        <div className="uat-summary">
          <h3>What the user sessions showed</h3>
          <p>
            All 10 applicants completed the loan-check task and found the advisor helpful. Six explained their result without help; four needed help, and only one found a realistic change.
          </p>
          <p>
            Mean SUS was 72.75 for applicants and 75.0 for analysts. The supplied report’s exit checklist and sign-off are blank; one low-severity issue remains open: an RHB card disclosure-sheet date.
          </p>
          <p className="uat-caveat">
            Small convenience sample; responses are self-reported, and some sessions used made-up personas.
          </p>
        </div>
      </section>

      <section className="case-section limitations-section">
        <div className="case-section-heading">
          <span className="case-label">06 / LIMITATIONS</span>
          <h2>What this project does not solve yet.</h2>
        </div>
        <ul className="limitations-list">
          <li>The training data comes from Home Credit, not Malaysia; there is no public Malaysian individual credit dataset available for this project.</li>
          <li>The repayment model still misses the income-type equal-opportunity check (EOD 0.157).</li>
          <li>Manual review found some LLM answers that were still wrong or misleading.</li>
          <li>The experience is English-only for now.</li>
        </ul>
      </section>

      <section className="case-section learnings-section">
        <div className="case-section-heading">
          <span className="case-label">07 / WHAT I LEARNED</span>
          <h2>Good explanations need more than a model score.</h2>
        </div>
        <div className="learning-grid">
          <p><strong>Fairness is a set of trade-offs.</strong> Removing sensitive features is not enough; outcomes still need to be measured across groups.</p>
          <p><strong>LLMs need evidence and boundaries.</strong> Retrieval and guardrails help, but evaluation and human review remain essential.</p>
          <p><strong>Next:</strong> strengthen answer evaluation and explore Bahasa Malaysia support.</p>
        </div>
      </section>

      <footer className="case-footer">
        <Link className="case-back" to="/#projects">← Back to projects</Link>
        <span>END OF CASE STUDY</span>
      </footer>
    </main>
  );
}
