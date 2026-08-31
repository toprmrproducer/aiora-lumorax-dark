import { ArrowLeft, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ActionButton,
  DotStage,
  Eyebrow,
  PageMotion,
  ProofPlaceholder,
  SectionHeader,
  SourceGate,
  StatStrip,
  TrackDivider,
  WorkflowCard,
} from "../components/TemplateComponents";
import { homeCopy } from "../data/siteContent";

function HomeCaseModule() {
  const records = [
    {
      company: homeCopy.sections.success.caseStudies[0].company,
      headline: homeCopy.sections.success.caseStudies[0].lockedHeadline,
      service: homeCopy.sections.success.caseStudies[0].serviceName,
      context: homeCopy.sections.success.caseStudies[0].serviceContext,
      proof: homeCopy.sections.success.caseStudies[0].proofCards.map((item) => item.value),
      texture: "large" as const,
    },
    {
      company: homeCopy.sections.success.caseStudies[1].company,
      headline: homeCopy.sections.success.caseStudies[1].lockedHeadline,
      service: homeCopy.sections.success.caseStudies[1].serviceName,
      context: homeCopy.sections.success.caseStudies[1].serviceContext,
      proof: homeCopy.sections.success.caseStudies[1].proofCards.map((item) => item.value),
      texture: "b" as const,
    },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % records.length), 6500);
    return () => window.clearInterval(timer);
  }, [records.length]);

  const record = records[active];
  return (
    <section className="case-module section-grid" aria-labelledby="home-case-title">
      <div className="case-module-copy">
        <Eyebrow>{homeCopy.sections.success.index}</Eyebrow>
        <h2 id="home-case-title">{homeCopy.sections.success.title}</h2>
        <p>Every result stays behind a proof gate until the client approves the name, operating artifact and measured outcome.</p>
        <SourceGate>CLIENT REVIEW / PUBLIC RESULT PENDING</SourceGate>
      </div>
      <div className="case-module-stage" aria-live="polite">
        <DotStage texture={record.texture} className="case-dot-stage">
          <div className="case-stage-copy">
            <span>0{active + 1} / 02</span>
            <small>OPERATING STORY / EVIDENCE GATED</small>
            <h3>{record.headline}</h3>
            <strong>{record.service}</strong>
            <p>{record.context}</p>
          </div>
        </DotStage>
        <div className="case-stage-controls">
          <span>{homeCopy.sections.success.index}</span>
          <div>
            <button type="button" aria-label="Previous operating story" onClick={() => setActive((value) => (value - 1 + records.length) % records.length)}><ArrowLeft size={17} /></button>
            <button type="button" aria-label="Next operating story" onClick={() => setActive((value) => (value + 1) % records.length)}><ArrowRight size={17} /></button>
          </div>
        </div>
        <div className="case-proof-strip">
          {record.proof.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><small>{index === 2 ? "SOURCE REQUIRED" : "CLIENT REVIEW"}</small></div>)}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const problem = homeCopy.sections.problem;
  const difference = homeCopy.sections.difference;
  const adoption = homeCopy.sections.adoption;
  const trial = homeCopy.sections.trial;
  const people = homeCopy.sections.people;
  const offerings = homeCopy.sections.offerings;
  const closing = homeCopy.sections.closing;

  return (
    <PageMotion>
      <section className="lumora-hero" aria-labelledby="home-title">
        <div className="lumora-hero-copy">
          <Eyebrow>{homeCopy.hero.eyebrow}</Eyebrow>
          <h1 id="home-title">{homeCopy.hero.title}</h1>
          <div className="hero-copy-bottom">
            <p>{homeCopy.hero.body}</p>
            <div className="button-row"><ActionButton to="/contact">{homeCopy.hero.primaryCta}</ActionButton><ActionButton to="/os" variant="outline">{homeCopy.hero.secondaryCta}</ActionButton></div>
          </div>
        </div>
        <DotStage texture="large" className="lumora-hero-art">
          <WorkflowCard />
        </DotStage>
      </section>
      <StatStrip stats={homeCopy.stats} />
      <TrackDivider />

      <section className="problem-section section-grid" aria-labelledby="problem-title">
        <div className="problem-copy" data-reveal>
          <Eyebrow>{problem.index}</Eyebrow>
          <h2 id="problem-title">{problem.title}</h2>
          <p>{problem.support}</p>
          <SourceGate />
          <small>{problem.note}</small>
        </div>
        <div className="problem-visual" data-reveal>
          <div className="problem-loop-head"><span>THE TOOL-FIRST LOOP</span><span>NO BASELINE. NO OWNER. NO RETURN.</span></div>
          <div className="problem-metric"><strong>99%</strong><h3>{problem.statement}</h3></div>
          <div className="tool-loop"><span>BUY A TOOL</span><i /><span>FORCE A USE CASE</span><i /><span>CHASE ADOPTION</span><i /><span>NO MEASURED RETURN</span></div>
          <div className="aiora-path"><b>AIORA PATH</b><span>Leak</span><i /><span>Baseline</span><i /><span>Pilot</span><i /><span>Measure</span></div>
        </div>
      </section>
      <TrackDivider />

      <section id="difference" className="difference-section section-grid" aria-labelledby="difference-title">
        <div className="difference-copy" data-reveal>
          <Eyebrow>{difference.index}</Eyebrow>
          <h2 id="difference-title">{difference.title}</h2>
          <ul>{[...difference.points, "Implementation"].map((item) => <li key={item}><span /><strong>{item}</strong></li>)}</ul>
          <ActionButton to="/contact">BOOK A CALL</ActionButton>
          <small>{difference.note}</small>
        </div>
        <div className="pilot-panel" data-reveal>
          <p>CONTROLLED PILOT / THREE OPERATING STATES</p>
          <div className="pilot-steps">
            <article><span>01</span><small>TRIAL PHASE</small><h3>Prove one workflow</h3><p>Small scope, real traffic and an agreed review window.</p></article>
            <article><span>02</span><small>PRIVATE + SECURE</small><h3>Install guardrails</h3><p>Approved actions, visible handoffs and a reversible rollout.</p></article>
            <article><span>03</span><small>IMPLEMENTATION</small><h3>Go live and measure</h3><p>Only expand after the result survives real operations.</p></article>
          </div>
          <div className="best-part"><small>BEST PART</small><strong>{difference.statement}</strong></div>
        </div>
      </section>
      <TrackDivider />

      <HomeCaseModule />
      <TrackDivider />

      <section className="adoption-section" aria-labelledby="adoption-title">
        <SectionHeader eyebrow={adoption.index} title={adoption.title} body={adoption.support} />
        <div className="adoption-grid">
          <article data-reveal><span>01 / DEPLOYMENT</span><h3>{adoption.client}</h3><p>A multi-location operating environment where missed demand and site visibility both matter.</p></article>
          <article data-reveal><span>02 / SYSTEM</span><h3>{adoption.scope}</h3><p>Voice handles the conversation. Vision helps the team find the moment that deserves review.</p></article>
          <article className="adoption-cta" data-reveal><span>03 / BUSINESS CASE</span><h3>{adoption.body}</h3><p>See the reasons an AI workflow earns budget after the demo ends.</p><ActionButton to="/os" variant="dark">{adoption.cta}</ActionButton></article>
        </div>
      </section>
      <TrackDivider />

      <section className="trial-section" aria-labelledby="trial-title">
        <div className="trial-copy" data-reveal><Eyebrow>{trial.index}</Eyebrow><h2 id="trial-title">{trial.title}</h2><p>{trial.body}</p><strong>{trial.closer}</strong><ActionButton to="/contact">TRY ONE WORKFLOW</ActionButton></div>
        <DotStage texture="dash" className="trial-stage">
          <div className="trial-counter"><span>14</span><small>DAYS / CONTROLLED TRIAL</small></div>
          <div className="trial-sequence"><span><Check size={15} />Map the leak</span><span><Check size={15} />Run the workflow</span><span><LockKeyhole size={15} />Measure before scale</span></div>
        </DotStage>
      </section>

      <section className="people-section" aria-labelledby="people-title">
        <div className="people-copy" data-reveal><Eyebrow>{people.index}</Eyebrow><h2 id="people-title">{people.title}</h2><p>{people.support}</p><SourceGate>{people.body}</SourceGate></div>
        <div className="proof-wall">
          <ProofPlaceholder index="01" title="Approved operator portrait + quote" body="Reserved for a real client name, role, portrait and approved words." />
          <ProofPlaceholder index="02" title="Approved operating artifact" body="Reserved for a source-backed recording, screenshot or workflow result." />
          <ProofPlaceholder index="03" title="Approved measured outcome" body="Reserved for the exact baseline, result, evidence source and review window." />
        </div>
      </section>
      <TrackDivider />

      <section className="offerings-section" aria-labelledby="offerings-title">
        <SectionHeader eyebrow={offerings.index} title={offerings.title} />
        <div className="offering-grid">
          {offerings.products.map((product, index) => (
            <article key={product.name} data-reveal>
              <span>0{index + 1}</span><small>AIORA / CORE SUITE</small><h3>{product.name}</h3><p>{product.note}</p><ActionButton to={product.href} variant="outline">EXPLORE {product.name.toUpperCase()}</ActionButton>
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta" aria-labelledby="closing-title">
        <div data-reveal><Eyebrow>{closing.index}</Eyebrow><h2 id="closing-title">{closing.title}</h2><SourceGate /></div>
        <div className="final-cta-actions" data-reveal><ActionButton to="/contact">{closing.primaryCta}</ActionButton><ActionButton to="/contact" variant="outline">{closing.secondaryCta}</ActionButton></div>
      </section>
    </PageMotion>
  );
}
