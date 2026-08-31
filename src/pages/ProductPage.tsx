import { useId, useState } from "react";
import type { ProductPageData } from "../data/siteContent";
import {
  ActionButton,
  CornerMarks,
  DotStage,
  Eyebrow,
  PageMotion,
  ProcessRow,
  ProofPlaceholder,
  RouteSignal,
  SectionHeader,
  SourceGate,
  StatStrip,
  TrackDivider,
  WorkflowCard,
} from "../components/TemplateComponents";

type VisualMode = ProductPageData["visualMode"];

const routeDirection: Record<VisualMode, {
  systemLabel: string;
  liveLabel: string;
  texture: "large" | "a" | "b" | "dash";
  closingTexture: "large" | "a" | "b" | "dash";
}> = {
  voice: {
    systemLabel: "VOICE / LIVE",
    liveLabel: "CALL FLOW / RUNNING",
    texture: "a",
    closingTexture: "large",
  },
  vision: {
    systemLabel: "REVIEW / LIVE",
    liveLabel: "REVIEW QUEUE / RUNNING",
    texture: "b",
    closingTexture: "dash",
  },
  os: {
    systemLabel: "ORCHESTRATION / LIVE",
    liveLabel: "OPERATING LAYER / RUNNING",
    texture: "large",
    closingTexture: "b",
  },
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className={`product-faq-item${open ? " is-open" : ""}`}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{question}</span>
          <i aria-hidden="true">{open ? "−" : "+"}</i>
        </button>
      </h3>
      <div id={panelId} className="product-faq-answer" hidden={!open}>
        <p>{answer}</p>
      </div>
    </article>
  );
}

function RouteStatus({ mode }: { mode: VisualMode }) {
  const direction = routeDirection[mode];
  return (
    <div className={`route-status route-status-${mode}`} aria-hidden="true">
      <span><i />{direction.liveLabel}</span>
      <strong>{direction.systemLabel}</strong>
    </div>
  );
}

function ServiceModule({
  mode,
  index,
  label,
  title,
  body,
}: {
  mode: VisualMode;
  index: number;
  label: string;
  title: string;
  body: string;
}) {
  const texture = index % 2 === 0 ? routeDirection[mode].texture : "dash";
  return (
    <article className={`product-service-card product-service-card-${mode}`} data-reveal>
      <div className="product-service-visual">
        <DotStage texture={texture} className="product-service-stage">
          <RouteSignal mode={mode} />
          <span className="product-service-number">0{index + 1}</span>
        </DotStage>
      </div>
      <div className="product-service-copy">
        <span>{label}</span>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </article>
  );
}

export function ProductPage({ page }: { page: ProductPageData }) {
  const direction = routeDirection[page.visualMode];
  const useCases = page.useCases ?? page.outcomeItems ?? [];
  const secondaryHref = page.visualMode === "os" ? "/talks" : "/contact";

  return (
    <PageMotion>
      <div className={`product-page product-page-${page.visualMode}`}>
        <section className="product-hero">
          <div className="product-hero-copy" data-reveal>
            <div>
              <Eyebrow>{page.eyebrow}{page.descriptor ? ` / ${page.descriptor}` : ""}</Eyebrow>
              <h1>{page.title}</h1>
            </div>
            <div className="product-hero-bottom">
              <p>{page.body}</p>
              <div className="product-actions">
                <ActionButton to="/contact" variant="light">{page.primaryCta}</ActionButton>
                <ActionButton to={secondaryHref} variant="outline">{page.secondaryCta}</ActionButton>
              </div>
              {page.microcopy ? <small>{page.microcopy}</small> : null}
            </div>
          </div>

          <DotStage texture={direction.texture} className={`product-hero-stage product-hero-stage-${page.visualMode}`}>
            <RouteSignal mode={page.visualMode} />
            <WorkflowCard mode={page.visualMode} />
            <RouteStatus mode={page.visualMode} />
          </DotStage>
          <CornerMarks />
        </section>

        <StatStrip stats={page.stats} />
        <TrackDivider />

        <section className="product-problem product-split">
          <div className="product-split-copy">
            <SectionHeader
              eyebrow={`${page.eyebrow} / THE LEAK`}
              title={page.painTitle}
              body={page.painBody}
            />
            {page.claimGate ? <SourceGate>{page.claimGate}</SourceGate> : null}
          </div>
          <DotStage texture="dash" className={`product-problem-stage product-problem-stage-${page.visualMode}`}>
            <RouteSignal mode={page.visualMode} />
            <div className="product-problem-readout" aria-hidden="true">
              <span>INPUT</span>
              <i />
              <span>CONTEXT</span>
              <i />
              <span>REVIEW</span>
            </div>
            <RouteStatus mode={page.visualMode} />
          </DotStage>
        </section>

        <TrackDivider />

        <section className="product-control product-split product-split-reverse">
          <DotStage texture={direction.closingTexture} className={`product-control-stage product-control-stage-${page.visualMode}`}>
            <RouteSignal mode={page.visualMode} />
            <div className="product-control-index" aria-hidden="true">
              <span>01</span><span>02</span><span>03</span>
            </div>
          </DotStage>
          <div className="product-split-copy product-control-copy">
            <SectionHeader
              eyebrow="SOLUTION / CONTROLLED"
              title={page.responsibleUseTitle ?? page.workflowTitle}
              body={page.responsibleUseBody ?? page.painBody}
            />
            <div className="product-control-steps">
              {page.services.slice(0, 3).map((item, index) => (
                <ProcessRow key={item.title} index={index + 1} title={item.title} body={item.body} />
              ))}
            </div>
            <ActionButton to="/contact" variant="light">{page.workflowCta ?? page.primaryCta}</ActionButton>
          </div>
        </section>

        <TrackDivider />

        <section className="product-services">
          <div className="product-services-heading">
            <SectionHeader
              eyebrow={page.servicesEyebrow ?? "WHAT WE BUILD"}
              title={page.servicesTitle}
            />
            <p>{direction.systemLabel} / {page.services.length.toString().padStart(2, "0")} OPERATING MODULES</p>
          </div>
          <div className="product-service-list">
            {page.services.map((item, index) => (
              <ServiceModule
                key={item.title}
                mode={page.visualMode}
                index={index}
                label={item.label}
                title={item.headline ?? item.title}
                body={item.body}
              />
            ))}
          </div>
          {page.servicesCta ? (
            <div className="product-services-cta">
              <ActionButton to="/" variant="outline">{page.servicesCta}</ActionButton>
            </div>
          ) : null}
        </section>

        <TrackDivider />

        <section className="product-workflow product-split">
          <div className="product-split-copy product-workflow-copy">
            <SectionHeader
              eyebrow={page.workflowEyebrow ?? "HOW IT WORKS"}
              title={page.workflowTitle}
            />
            {page.workflowCta ? <ActionButton to="/contact" variant="light">{page.workflowCta}</ActionButton> : null}
          </div>
          <div className="product-workflow-list">
            {page.workflow.map((step, index) => (
              <ProcessRow
                key={step.title}
                index={index + 1}
                title={step.title}
                body={step.body}
                status={index === page.workflow.length - 1 ? "READY TO MEASURE" : "CONTROLLED"}
              />
            ))}
            <DotStage texture="a" className="product-workflow-signal">
              <RouteSignal mode={page.visualMode} />
            </DotStage>
          </div>
        </section>

        {useCases.length > 0 ? (
          <>
            <TrackDivider />
            <section className="product-use-cases">
              <SectionHeader eyebrow="USE CASES" title={page.useCasesTitle ?? "Use cases"} />
              <div className="product-use-case-grid">
                {useCases.map((item, index) => (
                  <article key={item.title} data-reveal>
                    <span>0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : null}

        {page.proofTitle && page.proofBody ? (
          <>
            <TrackDivider />
            <section className="product-proof product-split product-split-reverse" id="proof">
              <div className="product-proof-list">
                {(page.proofEvidence ?? []).map((evidence, index) => (
                  <ProofPlaceholder
                    key={evidence}
                    index={`0${index + 1}`}
                    title={evidence}
                    body="Reserved for client-approved evidence. No public outcome is implied here."
                  />
                ))}
              </div>
              <div className="product-split-copy product-proof-copy">
                <SectionHeader eyebrow="PROOF / OPERATING STANDARD" title={page.proofTitle} body={page.proofBody} />
                <SourceGate />
              </div>
            </section>
          </>
        ) : null}

        {page.faqs && page.faqs.length > 0 ? (
          <>
            <TrackDivider />
            <section className="product-faq">
              <SectionHeader eyebrow="FAQ" title={page.faqTitle ?? "FAQ"} />
              <div className="product-faq-list">
                {page.faqs.map((item) => <FaqItem key={item.question} question={item.question} answer={item.answer} />)}
              </div>
            </section>
          </>
        ) : null}

        <TrackDivider />

        <section className="product-closing product-split">
          <div className="product-split-copy product-closing-copy" data-reveal>
            <Eyebrow>START WITH ONE WORKFLOW</Eyebrow>
            <h2>{page.closingTitle}</h2>
            <p>{page.closingBody}</p>
            <ActionButton to="/contact" variant="light">{page.closingCta}</ActionButton>
          </div>
          <DotStage texture={direction.closingTexture} className={`product-closing-stage product-closing-stage-${page.visualMode}`}>
            <RouteSignal mode={page.visualMode} />
            <WorkflowCard mode={page.visualMode} />
            <RouteStatus mode={page.visualMode} />
          </DotStage>
        </section>
      </div>
    </PageMotion>
  );
}
