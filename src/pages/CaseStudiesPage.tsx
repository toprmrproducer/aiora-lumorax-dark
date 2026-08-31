import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import {
  ActionButton,
  CornerMarks,
  DotStage,
  Eyebrow,
  PageMotion,
  SourceGate,
  TrackDivider,
} from "../components/TemplateComponents";
import { caseStudiesCopy, homeCopy } from "../data/siteContent";

const operatingRecords = homeCopy.sections.success.caseStudies.map((record, index) => ({
  ...record,
  index: `0${index + 1}`,
}));

const suppliedLines = [
  {
    index: "01",
    line: caseStudiesCopy.exactLines[1],
    classification: "NAMED SYSTEM",
    note: "Supplied client and service line. Written approval is required before a quote or outcome is attached.",
  },
  {
    index: "02",
    line: caseStudiesCopy.exactLines[2],
    classification: "OPERATING STORY",
    note: "Supplied operating line. The workflow artifact and measured result remain under client review.",
  },
  {
    index: "03",
    line: caseStudiesCopy.exactLines[3],
    classification: "UNATTRIBUTED RESULT",
    note: homeCopy.sections.success.unattributedClaims[0].note,
  },
  {
    index: "04",
    line: caseStudiesCopy.exactLines[4],
    classification: "INCOMPLETE RESULT",
    note: homeCopy.sections.success.unattributedClaims[1].note,
  },
] as const;

export function CaseStudiesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeRecord = operatingRecords[activeIndex];

  const selectRecord = (index: number, focus = false) => {
    const next = (index + operatingRecords.length) % operatingRecords.length;
    setActiveIndex(next);
    if (focus) window.requestAnimationFrame(() => tabRefs.current[next]?.focus());
  };

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectRecord(index + (event.key === "ArrowRight" ? 1 : -1), true);
    }
  };

  return (
    <PageMotion>
      <div className="case-page dark-page">
        <section className="case-hero split-hero" aria-labelledby="case-title">
          <div className="split-hero-copy" data-reveal>
            <Eyebrow>CASE STUDIES / EVIDENCE ARCHIVE</Eyebrow>
            <h1 id="case-title">{caseStudiesCopy.title}</h1>
            <p>Named work stays separate from measured proof. Every public result needs a starting problem, a launched workflow, scale, a measured outcome and an evidence source.</p>
            <SourceGate>NO UNVERIFIED RESULT IS PUBLISHED AS CLIENT PROOF</SourceGate>
          </div>
          <DotStage texture="large" className="case-hero-stage">
            <div className="archive-status-card" aria-label="Publication status">
              <div className="archive-status-head"><span>PROOF ARCHIVE / CONTROLLED</span><LockKeyhole size={16} /></div>
              <div className="archive-status-count"><strong>00</strong><span>unverified metrics published</span></div>
              <ul>
                {caseStudiesCopy.requiredFields.map((field, index) => <li key={field}><span>0{index + 1}</span>{field}</li>)}
              </ul>
            </div>
          </DotStage>
        </section>

        <TrackDivider />

        <section className="case-record-section" aria-labelledby="case-record-title">
          <header className="case-section-heading" data-reveal>
            <div><Eyebrow>OPERATING RECORDS</Eyebrow><h2 id="case-record-title">The context is named. The proof status is explicit.</h2></div>
            <p>These records describe the supplied operating scope. They do not add testimonials, client-owned visuals or outcome figures that have not been approved.</p>
          </header>

          <div className="case-record-tabs" role="tablist" aria-label="Choose an operating record">
            {operatingRecords.map((record, index) => (
              <button
                key={record.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                type="button"
                role="tab"
                id={`record-tab-${record.id}`}
                aria-controls={`record-panel-${record.id}`}
                aria-selected={activeIndex === index}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => selectRecord(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                <span>{record.index}</span><strong>{record.company}</strong><small>{record.evidenceStatus === "client-review" ? "CLIENT REVIEW" : "SOURCE REQUIRED"}</small>
              </button>
            ))}
          </div>

          <article
            key={activeRecord.id}
            className="case-record-panel"
            id={`record-panel-${activeRecord.id}`}
            aria-labelledby={`record-tab-${activeRecord.id}`}
            role="tabpanel"
            tabIndex={0}
          >
            <div className="case-record-summary">
              <div className="case-record-index" aria-hidden="true">{activeRecord.index}</div>
              <div>
                <span className="case-record-status">CLIENT REVIEW / NAMED CONTEXT</span>
                <h3>{activeRecord.lockedHeadline}</h3>
                <strong>{activeRecord.serviceName}</strong>
                <p>{activeRecord.serviceContext}</p>
                <SourceGate>ARTIFACT AND MEASURED OUTCOME REQUIRE CLIENT APPROVAL</SourceGate>
              </div>
            </div>
            <DotStage texture={activeIndex === 0 ? "a" : "b"} className="case-proof-stage">
              <div className="case-proof-grid">
                {activeRecord.proofCards.map((card) => (
                  <section key={card.label}>
                    <span>{card.label}</span>
                    <h4>{card.value}</h4>
                    <p>{card.body}</p>
                    <small>{card.evidenceStatus === "source-required" ? "SOURCE REQUIRED" : "CLIENT REVIEW"}</small>
                  </section>
                ))}
              </div>
            </DotStage>
          </article>

          <div className="case-record-controls" aria-label="Operating record controls">
            <button type="button" onClick={() => selectRecord(activeIndex - 1, true)} aria-label="Previous operating record"><ArrowLeft size={18} /></button>
            <span>{activeRecord.index} / 0{operatingRecords.length}</span>
            <button type="button" onClick={() => selectRecord(activeIndex + 1, true)} aria-label="Next operating record"><ArrowRight size={18} /></button>
          </div>
        </section>

        <TrackDivider />

        <section className="case-claims-section" aria-labelledby="supplied-lines-title">
          <header className="case-section-heading" data-reveal>
            <div><Eyebrow>SUPPLIED LINES / HOLDING ROOM</Eyebrow><h2 id="supplied-lines-title">Visible for review. Gated until proven.</h2></div>
            <p>A supplied line is not automatically a public result. AIORA keeps incomplete metrics in a controlled record until the missing source and approval exist.</p>
          </header>
          <div className="case-claims-list">
            {suppliedLines.map((item) => (
              <article key={item.index} data-reveal>
                <span>{item.index}</span>
                <div><small>{item.classification}</small><h3>{item.line}</h3></div>
                <strong>SOURCE REQUIRED</strong>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <TrackDivider />

        <section className="case-cta split-cta" aria-labelledby="case-cta-title">
          <CornerMarks />
          <div data-reveal><Eyebrow>YOUR WORKFLOW</Eyebrow><h2 id="case-cta-title">Bring the operational problem. We will define what proof must look like.</h2></div>
          <div><p>Start with one workflow, one owner and one measurable result.</p><ActionButton to="/contact" variant="light">START A CASE</ActionButton></div>
        </section>
      </div>
    </PageMotion>
  );
}
