import Link from "next/link";
import FleetGrid from "../components/FleetGrid";
import ApplyForm from "../components/ApplyForm";
import Nav from "../components/Nav";
import SectionScroll from "../components/SectionScroll";

const FAQ = [
  ["Do I need to buy the vehicles?", "No. Zypp brings the EVs, the tech, the ecosystem and operational support. You build the rider network that puts them on the road."],
  ["How much do I need to start?", "Applying is free. If you're selected, you pay a one-time programme fee of ₹1,000 plus taxes, only through the Zypp Fleet App. It is non-refundable except where required by law. Never pay cash to anyone for ZEP."],
  ["What does a Fleetpreneur actually do?", "You find riders in your network, refer them to Zypp and grow to as many as 500 riders. Zypp handles their KYC, vehicle allotment and rent. You work independently and decide when and how you do it."],
  ["How much can I earn?", "You earn ₹15 to ₹25 a day for each active rider, which gives you the chance to earn up to ≈₹3 lakh a month before taxes. It depends on how many of your riders are active each day, and it is not guaranteed income. The full rules are in our Terms & Conditions."],
  ["What happens after I apply?", "We save your application and take you to the Zypp Fleet app on Google Play or the App Store. If you're shortlisted, our team calls you on the number you shared."],
  ["Do I need to live in a metro?", "No. You don't need a metro city, an MBA or crores of capital. You need integrity, ambition and the ability to execute."],
];

const STEPS = [
  ["Apply", "Fill in the short form and get the Zypp Fleet app"],
  ["Onboard", "Screening, KYC, your agreement and the joining fee"],
  ["Training", "Learn to refer riders, use the app and grow your network"],
  ["Launch", "Bring on your first riders and grow towards 500"],
];

export default function Page() {
  return (
    <>
      <Nav />
      <SectionScroll />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="road" aria-hidden />
          <div className="hero-copy">
          <p className="eyebrow">ZEP Season 01 · Fleetpreneur</p>
          <h1>
            Gaadiyaan <em>hum</em> denge.<br />
            Business <em className="hl">aap</em> chalaoge.
          </h1>
          <p className="lede">
            Build your own network of up to 500 riders on Zypp EVs. Join for a one-time fee of ₹1,000 plus taxes and get the chance
            to <b>earn up to ≈₹3 lakh a month</b>.
          </p>
          <div className="hero-cta">
            <a href="#how" className="btn btn-ghost">How it works</a>
          </div>
          <dl className="stats">
            <div><dt>32K → 200K</dt><dd>Zypp EV fleet ambition</dd></div>
            <div><dt>10,000</dt><dd>Entrepreneur mission</dd></div>
            <div><dt>≈₹3L<small>/mo</small></dt><dd>Earning potential</dd></div>
          </dl>
          </div>
          <div className="hero-form" id="apply">
            <ApplyForm />
          </div>
        </section>

        {/* MISSION MARQUEE */}
        <div className="marquee" aria-hidden>
          <div>{Array(2).fill("Don't just find a job. Build a business.  ·  Kaash se Akash  ·  Ab aapki baari  ·  ").join("")}</div>
        </div>

        {/* MISSION */}
        <section className="section mission">
          <p className="kicker">The mission</p>
          <h2>For years, KaashSeAkash inspired entrepreneurs. <span className="dim">Now it creates them.</span></h2>
          <p className="body-lg">
            ZEP, the Zypp Entrepreneur Program, sets out to create 10,000 entrepreneurs across India
            as Zypp grows from 32,000 to 200,000 EVs. Season 01 starts with Fleetpreneur.
          </p>
        </section>

        {/* HOW: split */}
        <section className="section" id="how">
          <p className="kicker">How it works</p>
          <h2>We bring the fleet. You bring the people.</h2>
          <div className="split">
            <div className="card card-zypp">
              <h3>Zypp brings</h3>
              <ul><li>Electric vehicles</li><li>Technology platform</li><li>EV ecosystem</li><li>Operational support</li></ul>
            </div>
            <div className="plus" aria-hidden>+</div>
            <div className="card card-you">
              <h3>You bring</h3>
              <ul><li>Your local network of people</li><li>People skills</li><li>Hustle and daily rigour</li><li>An owner's mindset</li></ul>
            </div>
          </div>
          <p className="split-foot">You refer riders, help your network grow and earn for every active rider, every day.</p>
        </section>

        {/* FLEET VISUALISER */}
        <section className="section">
          <p className="kicker">Start small. Scale big.</p>
          <h2>Pick where you want to be.</h2>
          <FleetGrid />
          <p className="fleet-earn">Grow your network and get the chance to <b>earn up to ≈₹3 lakh a month</b></p>
        </section>

        {/* WHO */}
        <section className="section who">
          <p className="kicker">Who we're looking for</p>
          <div className="who-grid">
            <div>
              <p className="no">You <s>don't</s> need</p>
              <ul className="strike"><li><span>to be from a metro city</span></li><li><span>an MBA</span></li><li><span>crores of capital</span></li></ul>
            </div>
            <div>
              <p className="yes">You <b>do</b> need</p>
              <ul className="check"><li>Integrity</li><li>Ambition</li><li>The ability to execute</li></ul>
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section className="section">
          <p className="kicker">Your road</p>
          <h2>From application to fleet.</h2>
          <ol className="journey">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="km">KM {String(Math.round(i * 100 / 3)).padStart(3, "0")}</span><b>{t}</b><span>{d}</span></li>
            ))}
          </ol>
        </section>

        {/* NEXT */}
        <section className="section">
          <p className="kicker">Next under ZEP</p>
          <div className="next">
            <a href="#apply" className="next-card live" data-n="01"><span className="soon-tag"><i className="pulse" aria-hidden /> Live now</span><b>Fleetpreneur</b><small>Season 01. Gaadiyaan hum denge, business aap chalaoge. <u>Apply →</u></small></a>
            <div className="next-card soon" data-n="02"><span className="soon-tag"><i aria-hidden>🔒</i> Coming soon</span><b>Season 02</b><small>A new way to build with Zypp. Stay tuned.</small></div>
            <div className="next-card soon" data-n="03"><span className="soon-tag"><i aria-hidden>🔒</i> Coming soon</span><b>Season 03</b><small>A new way to build with Zypp. Stay tuned.</small></div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section">
          <p className="kicker">Questions</p>
          <h2>Before you apply.</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="closer">
          <p className="closer-kicker">Kaash se Akash · Ab aapki baari</p>
          <h2 className="big">Let's not just create jobs. <em>Let's create job creators.</em></h2>
          <a href="#apply" className="btn">Apply to Season 01 <span aria-hidden>→</span></a>
        </div>
        <div className="foot-row">
          <span className="brand"><span className="logo">ZEP<span>.</span></span><span className="logo-sub">Zypp<br />Entrepreneur<br />Program</span></span>
          <span>KaashSeAkash × Zypp Electric</span>
          <span>#ZEP #Fleetpreneur #KaashSeAkash · <Link href="/terms/">Terms &amp; Conditions</Link> · <Link href="/privacy/">Privacy Policy</Link></span>
        </div>
      </footer>
    </>
  );
}
