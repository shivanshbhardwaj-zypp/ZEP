"use client";
import { useState } from "react";

const TIERS = [
  [50, "Starter", "Your first fleet. Build the rider base, learn the operation."],
  [100, "Growth", "Proven utilisation. Add riders, add vehicles."],
  [500, "Operator", "A real team under you. Multiple hubs, one business."],
  [1000, "Fleet leader", "A thousand EVs on the road. You built that."],
];

export default function FleetGrid() {
  const [n, setN] = useState(50);
  const tier = [...TIERS].reverse().find(([min]) => n >= min);
  return (
    <div className="fleet">
      <div className="fleet-panel">
        <output className="fleet-n" htmlFor="fleet-range">{n.toLocaleString("en-IN")}<small> EVs</small></output>
        <p className="fleet-tier">{tier[1]}</p>
        <p className="fleet-desc">{tier[2]}</p>
        <label htmlFor="fleet-range" className="sr">Fleet size</label>
        <input id="fleet-range" type="range" min={50} max={1000} step={10} value={n} onChange={(e) => setN(+e.target.value)} />
        <div className="fleet-ticks">
          {TIERS.map(([v, l]) => (
            <button key={v} type="button" className={n >= v ? "on" : ""} onClick={() => setN(v)}>{l}<br /><b>{v}</b></button>
          ))}
        </div>
      </div>
      <div className="dots" aria-hidden>
        {Array.from({ length: 1000 }, (_, i) => <i key={i} className={i < n ? "on" : ""} />)}
      </div>
    </div>
  );
}
