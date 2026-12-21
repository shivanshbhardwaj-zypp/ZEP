"use client";
import { useRef, useState } from "react";

// Change this each season.
const SEASON = "Fleetpreneur";
const ENDPOINT = process.env.NEXT_PUBLIC_SHEET_URL; // Apps Script web app /exec URL
const STEPS = ["You", "Your business", "Your video"];

export default function ApplyForm() {
  const form = useRef(null);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  // Only the current step's fields must be valid before moving on.
  const stepValid = () => [...form.current.querySelectorAll(`[data-step="${step}"] :is(input,select,textarea)`)].every((el) => {
    el.value = el.value.trim(); // "required" alone accepts a box of only spaces
    return el.reportValidity();
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!stepValid()) return;
    setStatus("sending");
    try {
      if (ENDPOINT) {
        const data = new URLSearchParams(new FormData(form.current));
        data.set("source", new URLSearchParams(location.search).get("utm_source") || "direct");
        // no-cors: Apps Script answers via a redirect, so the response is opaque; a network failure still throws.
        await fetch(ENDPOINT, { method: "POST", mode: "no-cors", body: data });
      } else {
        await new Promise((r) => setTimeout(r, 900)); // demo mode: no endpoint configured
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done")
    return (
      <div className="form done" role="status">
        <div className="done-badge">✓</div>
        <h3>Application received.</h3>
        <p>Our team reviews every video personally. If you're shortlisted, we'll call you on the number you shared.</p>
        <p className="tagline">Kaash se Akash. Ab aapki baari.</p>
      </div>
    );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="season-tab"><b>{SEASON}</b></div>
      <ol className="progress">
        {STEPS.map((s, i) => <li key={s} className={i <= step ? "on" : ""} aria-current={i === step ? "step" : undefined}><span>{i + 1}</span>{s}</li>)}
      </ol>

      <p className="req-note">All fields marked <b>*</b> are required.</p>

      <fieldset data-step="0" hidden={step !== 0}>
        <legend className="sr">About you</legend>
        <label><span className="req">Full name</span><input name="name" required autoComplete="name" /></label>
        <div className="row">
          <label><span className="req">Mobile number</span><input name="phone" type="tel" required pattern="[6-9][0-9]{9}" inputMode="numeric" maxLength={10} placeholder="10-digit mobile" autoComplete="tel-national" /></label>
          <label><span className="req">Email</span><input name="email" type="email" required autoComplete="email" /></label>
        </div>
        <div className="row">
          <label><span className="req">Preferred operating city</span><input name="city" required placeholder="e.g. Gurugram, Bengaluru" /></label>
          <label><span className="req">Age</span><input name="age" type="number" min={18} max={70} required /></label>
        </div>
      </fieldset>

      <fieldset data-step="1" hidden={step !== 1}>
        <legend className="sr">Your business</legend>
        <label><span className="req">How many riders can you mobilise in your first month?</span>
          <select name="riders" required defaultValue="">
            <option value="" disabled>Select</option>
            <option>Under 25</option><option>25–50</option><option>50–100</option><option>100+</option>
          </select>
        </label>
        <label><span className="req">Describe your existing network</span><textarea name="network" required rows={3} placeholder="Delivery riders, drivers, community groups, local businesses…" /></label>
        <label><span className="req">Past work or business experience</span><textarea name="experience" required rows={3} /></label>
        <fieldset className="chips">
          <legend className="req">Are you ready to invest up to ₹10,000 to get started?</legend>
          {["Yes, ready now", "Within 1 month", "Need guidance"].map((o) => (
            <label key={o} className="chip"><input type="radio" name="investment" value={o} required /><span>{o}</span></label>
          ))}
        </fieldset>
      </fieldset>

      <fieldset data-step="2" hidden={step !== 2}>
        <legend className="sr">Your video</legend>
        <p className="hint">Record a <b>60–90 second</b> video: who you are, your network, and why you can build this business. Phone camera is perfect.</p>
        <ol className="how-video">
          <li>Upload it to Google Drive, YouTube (unlisted) or Instagram</li>
          <li>Make sure anyone with the link can view it</li>
          <li>Paste the link below</li>
        </ol>
        <label><span className="req">Video link</span><input name="video" type="url" required placeholder="https://drive.google.com/…" pattern="https://.+" /></label>
        <label className="consent"><input type="checkbox" name="consent" required /> <span className="req">I agree that Zypp may contact me about ZEP and review my video for screening.</span></label>
      </fieldset>

      {status === "error" && <p className="err" role="alert">Something went wrong sending your application. Please try again.</p>}

      <div className="form-nav">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>}
        {step < STEPS.length - 1
          ? <button type="button" className="btn" onClick={() => stepValid() && setStep(step + 1)}>Continue →</button>
          : <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"}</button>}
      </div>
      {!ENDPOINT && <p className="demo">Demo mode — set NEXT_PUBLIC_SHEET_URL to save applications to the Sheet.</p>}
    </form>
  );
}
