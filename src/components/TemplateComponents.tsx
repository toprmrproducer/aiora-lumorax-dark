import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { ProductPageData } from "../data/siteContent";
import { assetUrl } from "../lib/assetUrl";

export function PageMotion({ children }: { children: ReactNode }) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const frame = window.requestAnimationFrame(() => nodes.forEach((node) => node.classList.add("is-visible")));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  return <div className="page-motion">{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span aria-hidden="true">::::</span>{children}</p>;
}

export function ActionButton({ to, children, variant = "light" }: { to: string; children: ReactNode; variant?: "light" | "dark" | "outline" }) {
  return <Link className={`button button-${variant}`} to={to}><span>{children}</span><span className="button-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span></Link>;
}

export function TrackDivider() {
  return <div className="track-divider" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>;
}

export function CornerMarks() {
  return <><i className="corner corner-tl" /><i className="corner corner-tr" /><i className="corner corner-bl" /><i className="corner corner-br" /></>;
}

export function StatStrip({ stats }: { stats: Array<{ value: string; label: string }> }) {
  return <div className="stat-strip">{stats.map((stat) => <div key={`${stat.value}-${stat.label}`}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>;
}

export function WorkflowCard({ mode = "home" }: { mode?: "home" | "voice" | "vision" | "os" }) {
  const [step, setStep] = useState(0);
  const steps = mode === "voice"
    ? ["Trigger: New call", "Understand caller intent", "Collect what matters", "Route to the right step"]
    : mode === "vision"
      ? ["Capture configured event", "Attach relevant context", "Send for human review", "Record approved response"]
      : mode === "os"
        ? ["Receive customer signal", "Apply business context", "Move the workflow", "Measure the outcome"]
        : ["Define the outcome", "Connect the workflow", "Deploy the agent", "Measure the result"];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(steps.length - 1);
      return;
    }
    const timer = window.setInterval(() => setStep((value) => (value + 1) % steps.length), 1350);
    return () => window.clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="workflow-card" aria-label={`${mode} workflow running`}>
      <div className="workflow-head"><span>WORKFLOW / RUNNING</span><i /></div>
      <ol>{steps.map((item, index) => <li key={item} className={index <= step ? "is-complete" : index === step + 1 ? "is-current" : undefined}><span>{index <= step ? <Check size={13} /> : null}</span><strong>{item}</strong></li>)}</ol>
      <div className="workflow-foot"><i /><span>Running inside the operation you already own.</span></div>
    </div>
  );
}

function VoiceVisual() {
  return <div className="route-signal route-signal-voice" aria-hidden="true"><svg viewBox="0 0 900 520" preserveAspectRatio="none"><path d="M0 270 C120 72 240 456 365 250 S620 58 900 260" /><path d="M0 318 C150 120 255 470 405 290 S700 120 900 312" /><path d="M0 220 C115 10 275 402 390 198 S675 20 900 208" /></svg><span className="signal-orb signal-orb-a" /><span className="signal-orb signal-orb-b" /></div>;
}

function VisionVisual() {
  return <div className="route-signal route-signal-vision" aria-hidden="true"><div className="scan-grid" /><span className="scan-box scan-box-a"><b>ZONE 02</b></span><span className="scan-box scan-box-b"><b>REVIEW</b></span><span className="scan-line" /></div>;
}

function OsVisual() {
  return <div className="route-signal route-signal-os" aria-hidden="true"><span className="os-node os-node-a">CALL</span><span className="os-node os-node-b">REVIEW</span><span className="os-node os-node-c">ORDER</span><span className="os-core">AIORA<br />OS</span><svg viewBox="0 0 900 520" preserveAspectRatio="none"><path d="M132 118H430V258H735" /><path d="M132 408H430V258" /></svg></div>;
}

export function RouteSignal({ mode }: { mode: ProductPageData["visualMode"] }) {
  if (mode === "voice") return <VoiceVisual />;
  if (mode === "vision") return <VisionVisual />;
  return <OsVisual />;
}

export function DotStage({ children, texture = "a", className = "" }: { children?: ReactNode; texture?: "large" | "a" | "b" | "dash"; className?: string }) {
  const src = texture === "large" ? "assets/lumorax/dot-wave-large.png" : texture === "b" ? "assets/lumorax/dot-wave-b.png" : texture === "dash" ? "assets/lumorax/dash-field.png" : "assets/lumorax/dot-wave-a.png";
  return <div className={`dot-stage ${className}`}><img src={assetUrl(src)} alt="" aria-hidden="true" /><div className="dot-stage-glow" aria-hidden="true" />{children}<CornerMarks /></div>;
}

export function SectionHeader({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return <header className="section-header" data-reveal><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{body ? <p>{body}</p> : null}</header>;
}

export function ProcessRow({ index, title, body, status }: { index: number; title: string; body: string; status?: string }) {
  return <article className="process-row" data-reveal><span>0{index}</span><div><h3>{title}</h3><p>{body}</p></div>{status ? <small>{status}</small> : <ChevronRight size={17} />}</article>;
}

export function SourceGate({ children = "SUPPLIED CLAIM / SOURCE REQUIRED BEFORE PUBLICATION" }: { children?: ReactNode }) {
  return <p className="source-gate"><span aria-hidden="true">■</span>{children}</p>;
}

export function ProofPlaceholder({ index, title, body }: { index: string; title: string; body: string }) {
  return <article className="proof-placeholder" data-reveal><span>{index}</span><div><small>APPROVED PROOF RESERVED</small><h3>{title}</h3><p>{body}</p></div><i aria-hidden="true" /></article>;
}
