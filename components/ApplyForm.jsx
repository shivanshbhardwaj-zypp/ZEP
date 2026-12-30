"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ageFrom } from "../lib/age";

// Change this each season.
const CITIES = ["Delhi", "Gurgaon", "Noida", "Mumbai", "Pune", "Bengaluru", "Hyderabad", "Jaipur"];
const SEASON = "Fleetpreneur";
const ENDPOINT = process.env.NEXT_PUBLIC_SHEET_URL; // Apps Script web app /exec URL
const STEPS = ["You", "Your business"];

const STORES = {
  android: ["Google Play", "https://play.google.com/store/apps/details?id=com.mobycyops"],
  ios: ["App Store", "https://apps.apple.com/in/app/zypp-fleet/id6741420059"],
};
// null on a computer, where the success screen offers both. iPads report themselves as a Mac with a touchscreen.
const phone = () => /android/i.test(navigator.userAgent) ? "android"
  : /iphone|ipad|ipod/i.test(navigator.userAgent) || (/mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ? "ios" : null;

// Same limits as the endpoint: 18 to 70.
const yearsAgo = (n) => { const d = new Date(); return `${d.getFullYear() - n}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const checkDob = (e) => {
  const age = e.target.value && ageFrom(e.target.value);
  e.target.setCustomValidity(age === "" ? "" : age < 18 ? "You must be 18 or older to apply." : age > 70 ? "Please check your date of birth. Applicants must be 70 or younger." : "");
};

// The unsent application is kept on the device until the Sheet confirms it. Storage can be blocked, hence the try.
const KEY = "zep-unsent";
const load = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const keep = (body) => { try { body ? localStorage.setItem(KEY, body) : localStorage.removeItem(KEY); } catch {} };

// Success only when the script itself says the row was saved.
async function send(body) {
  for (const wait of [0, 2000, 5000]) {
    await new Promise((r) => setTimeout(r, wait));
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams(body) });
      const out = await res.json();
      if (out.ok || out.fields) return out;
    } catch {} // offline, or an error page instead of JSON: try again
  }
  return { ok: false };
}

export default function ApplyForm() {
  const form = useRef(null);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | retrying | unsent | invalid | done
  const [bad, setBad] = useState([]);
  const unsent = useRef(null);

  // Only the current step's fields must be valid before moving on.
  const stepValid = () => [...form.current.querySelectorAll(`[data-step="${step}"] :is(input,select,textarea)`)].every((el) => {
    el.value = el.value.trim(); // "required" alone accepts a box of only spaces
    return el.reportValidity();
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!stepValid()) return;
    const data = new URLSearchParams(new FormData(form.current));
    data.set("age", ageFrom(data.get("dob"))); // only the age is sent and saved
    data.delete("dob");
    data.set("source", new URLSearchParams(location.search).get("utm_source") || "direct");
    data.set("id", `z${Date.now()}-${Math.random().toString(36).slice(2)}`); // lets the script ignore repeats
    deliver(data.toString(), "sending");
  };

  const deliver = async (body, during) => {
    setStatus(during);
    unsent.current = body;
    keep(body);
    const out = await send(body);
    if (!out.ok && !out.fields) return setStatus("unsent");
    unsent.current = null;
    keep(null);
    setBad(out.fields || []);
    setStatus(out.ok ? "done" : "invalid");
    // Only after the save is confirmed. Not for one resent on page open, as the visitor pressed nothing.
    const store = during !== "resending" && STORES[phone()];
    if (out.ok && store) location.href = store[1];
  };
  const retry = () => deliver(unsent.current, "retrying");

  // An application left over from an earlier visit is sent as soon as the page opens.
  useEffect(() => {
    unsent.current = load();
    if (unsent.current) deliver(unsent.current, "resending");
  }, []);

  useEffect(() => {
    if (status !== "unsent") return;
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [status]);

  if (status === "done")
    return (
      <div className="form done" role="status">
        <div className="done-badge">✓</div>
        <h3>Application received.</h3>
        <p>Next step: get the Zypp Fleet app. If you're shortlisted, we'll call you on the number you shared.</p>
        <p className="stores">{Object.entries(STORES).map(([k, [name, url]]) => <a key={k} className="btn" href={url}>{name}</a>)}</p>
        <p className="tagline">Kaash se Akash. Ab aapki baari.</p>
      </div>
    );

  const resending = status === "retrying" || status === "resending";
  if (status === "unsent" || resending)
    return (
      <div className="form done" role="status">
        <h3>{resending ? "Sending your application…" : "Not sent yet."}</h3>
        <p>Your answers are saved on this device. {status === "unsent" && "Check your internet and try again. We'll also try again when you're back online or next open this page."}</p>
        <button type="button" className="btn" disabled={resending} onClick={retry}>{resending ? "Sending…" : "Try again"}</button>
      </div>
    );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div className="form-top"><div className="season-tab"><b>{SEASON}</b></div><p className="live"><span className="pulse" /> Applications open</p></div>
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
          <label><span className="req">Preferred operating city</span><select name="city" required defaultValue=""><option value="" disabled>Select a city</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label><span className="req">Date of birth</span><input name="dob" type="date" required autoComplete="bday" onChange={checkDob}
            onFocus={(e) => { e.target.min = yearsAgo(70); e.target.max = yearsAgo(18); }} onClick={(e) => { try { e.target.showPicker(); } catch {} }} /></label>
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
          <legend className="req">If selected, are you ready to pay the one-time ₹1,000 joining fee (plus taxes)?</legend>
          {["Yes, ready now", "Within 1 month", "Need guidance"].map((o) => (
            <label key={o} className="chip"><input type="radio" name="investment" value={o} required /><span>{o}</span></label>
          ))}
        </fieldset>
        {/* Two boxes: consent to use data must be separate from accepting the terms. */}
        <label className="consent"><input type="checkbox" name="terms" required /> <span className="req">I am 18 or older and agree to the <Link href="/terms/" target="_blank">Terms &amp; Conditions</Link>.</span></label>
        <label className="consent"><input type="checkbox" name="consent" required /> <span className="req">I consent to Zypp using my details to review my application and contact me about ZEP, as explained in the <Link href="/privacy/" target="_blank">Privacy Policy</Link>.</span></label>
      </fieldset>

      {status === "invalid" && <p className="err" role="alert">Please check these answers and submit again: {bad.join(", ")}.</p>}
      <input className="trap" name="zep_ref" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-nav">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>← Back</button>}
        {step < STEPS.length - 1
          // Separate keys: sharing one button made a click on Continue also submit the form.
          ? <button key="next" type="button" className="btn" onClick={() => stepValid() && setStep(step + 1)}>Continue →</button>
          : <button key="submit" className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"}</button>}
      </div>
    </form>
  );
}
