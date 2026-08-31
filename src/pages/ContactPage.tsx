import { Check, LockKeyhole } from "lucide-react";
import type { FormEvent } from "react";
import {
  CornerMarks,
  DotStage,
  Eyebrow,
  PageMotion,
  SourceGate,
  TrackDivider,
} from "../components/TemplateComponents";
import { contactCopy } from "../data/siteContent";

const bookingUrl = "https://calendly.com/shreyasrajsony11/30min";

function openBookingCalendar(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  window.location.assign(bookingUrl);
}

export function ContactPage() {
  return (
    <PageMotion>
      <div className="contact-page dark-page">
        <section className="contact-hero split-hero" aria-labelledby="contact-title">
          <div className="split-hero-copy contact-hero-copy" data-reveal>
            <Eyebrow>AIORA / STRATEGY CALL</Eyebrow>
            <h1 id="contact-title">{contactCopy.suppliedCta[0]}</h1>
            <SourceGate>SUPPLIED CLAIM / SOURCE REQUIRED BEFORE PUBLICATION</SourceGate>
            <p className="contact-lead">{contactCopy.headline}</p>
            <p>{contactCopy.body}</p>
            <ul className="contact-commitments" aria-label="Strategy call scope">
              {[contactCopy.suppliedCta[1], contactCopy.suppliedCta[2], "One workflow", contactCopy.cta].map((item) => <li key={item}><Check size={14} />{item}</li>)}
            </ul>
          </div>

          <DotStage texture="b" className="contact-form-stage">
            <form className="contact-form" onSubmit={openBookingCalendar} aria-labelledby="workflow-brief-title" aria-describedby="contact-form-note">
              <div className="contact-form-head">
                <span id="workflow-brief-title">WORKFLOW BRIEF</span>
                <span>01 / 01</span>
              </div>
              <fieldset>
                <legend>Tell AIORA where the operation is leaking.</legend>
                <label htmlFor="contact-name"><span>Name</span><input id="contact-name" required name="name" autoComplete="name" /></label>
                <label htmlFor="contact-email"><span>Work email</span><input id="contact-email" required type="email" name="email" autoComplete="email" inputMode="email" /></label>
                <label htmlFor="contact-company"><span>Company</span><input id="contact-company" required name="company" autoComplete="organization" /></label>
                <label htmlFor="contact-workflow"><span>What keeps breaking?</span><textarea id="contact-workflow" required name="workflow" rows={5} /></label>
                <label htmlFor="contact-system">
                  <span>Best starting system</span>
                  <select id="contact-system" required name="system" defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option value="talks">AIORA Talks</option>
                    <option value="vision">AIORA Vision</option>
                    <option value="os">AIORA OS</option>
                    <option value="unsure">Not sure yet</option>
                  </select>
                </label>
              </fieldset>
              <button className="button button-light contact-submit" type="submit"><span>BOOK THE MEETING</span><span className="button-arrow" aria-hidden="true">↗</span></button>
              <p className="contact-form-note" id="contact-form-note"><LockKeyhole size={13} />This form does not transmit your answers. Submitting opens the live booking calendar.</p>
            </form>
            <CornerMarks />
          </DotStage>
        </section>

        <TrackDivider />

        <section className="contact-next-step" aria-labelledby="contact-next-title">
          <div data-reveal><Eyebrow>ONE WORKFLOW FIRST</Eyebrow><h2 id="contact-next-title">The first call defines the leak, the owner and the result worth proving.</h2></div>
          <ol>
            <li><span>01</span><strong>Choose the workflow</strong><p>Bring the call flow, camera review or operating handoff creating the most pressure.</p></li>
            <li><span>02</span><strong>Define the proof</strong><p>Agree on the baseline, the responsible owner and the measure before deployment starts.</p></li>
            <li><span>03</span><strong>Run the controlled pilot</strong><p>Expand only after the first workflow produces an approved, reviewable result.</p></li>
          </ol>
        </section>
      </div>
    </PageMotion>
  );
}
