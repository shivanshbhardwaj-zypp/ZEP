import Link from "next/link";
import Nav from "./Nav";

const LINK = /(https:\/\/[^\s,]+[^\s,.]|[\w.]+@zypp\.app)/;
const linked = (text) => text.split(LINK).map((t, i) => (i % 2 ? <a key={i} href={t.includes("@") ? `mailto:${t}` : t}>{t}</a> : t));

// A block is a paragraph (string), a bullet list (array) or a table ({ head, rows }).
function Block({ b }) {
  if (typeof b === "string") return <p>{linked(b)}</p>;
  if (Array.isArray(b)) return <ul>{b.map((t) => <li key={t}>{linked(t)}</li>)}</ul>;
  return (
    <table>
      <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{b.rows.map(([first, ...rest]) => <tr key={first}><th scope="row">{first}</th>{rest.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
    </table>
  );
}

// parts: [part heading or null, [[section heading, ...blocks], ...]]
export default function Legal({ title, updated, intro, parts }) {
  return (
    <>
      <Nav />
      <main className="legal" id="top">
        <h1>{title}</h1>
        <p className="updated">Last updated: {updated}</p>
        {intro.map((b, i) => <Block key={i} b={b} />)}
        {parts.map(([part, sections], i) => (
          <section key={i}>
            {part && <h2 className="part">{part}</h2>}
            {sections.map(([h, ...blocks]) => (
              <div key={h}>{part ? <h3>{h}</h3> : <h2>{h}</h2>}{blocks.map((b, j) => <Block key={j} b={b} />)}</div>
            ))}
          </section>
        ))}
        <p className="legal-nav"><Link href="/" className="btn btn-ghost">← Back to ZEP</Link> <Link href="/terms/">Terms &amp; Conditions</Link> <Link href="/privacy/">Privacy Policy</Link></p>
      </main>
    </>
  );
}
