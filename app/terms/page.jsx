import Nav from "../../components/Nav";

export const metadata = { title: "Terms & Conditions — ZEP" };

const TERMS = [
  ["About the program", "ZEP (Zypp Entrepreneur Program) is run by Zypp Electric. Season 01, Fleetpreneur, invites individuals to apply to run and grow a fleet of Zypp electric vehicles in their city."],
  ["Eligibility", "You must be at least 18 years old, an Indian resident, and able to provide valid identity and address documents if shortlisted."],
  ["Applying", "Submitting an application does not guarantee selection. Zypp may shortlist, reject or put any application on hold at its sole discretion, and is not required to give reasons."],
  ["Investment", "Selected applicants may be asked to invest up to ₹10,000. The exact amount, what it covers and any refund terms will be set out in a separate written agreement. No payment is collected through this website."],
  ["Earnings", "Any earnings shown on this website, including the calculator, are approximate illustrations only. Actual earnings depend on fleet size, rider utilisation, city, operating costs and performance, and are not guaranteed. The binding terms are those in your signed agreement."],
  ["Your information", "We use the details and video you submit only to assess your application and contact you about ZEP. We do not sell your data. You can ask us to delete your application at any time."],
  ["Changes", "Zypp may change, pause or end the program, or these terms, at any time. The latest version will always be on this page."],
  ["Governing law", "These terms are governed by the laws of India. Courts in Gurugram, Haryana have exclusive jurisdiction."],
];

export default function Terms() {
  return (
    <>
      <Nav />
      <main className="legal">
        <h1>Terms &amp; Conditions</h1>
        <p className="draft">Draft. These terms are a placeholder pending review by Zypp Legal.</p>
        <ol>
          {TERMS.map(([h, p]) => (
            <li key={h}><h2>{h}</h2><p>{p}</p></li>
          ))}
        </ol>
        <p><a href="../" className="btn btn-ghost">← Back to ZEP</a></p>
      </main>
    </>
  );
}
